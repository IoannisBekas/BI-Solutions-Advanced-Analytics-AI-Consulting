// Two local builds, an intercepted browser origin and a fake contact service.
// Run with node --import tsx script/enquiry-preview-smoke.mjs
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { build } from "vite";
import { chromium } from "playwright";
import { previousAssets, retainAssets } from "./previous-assets.ts";

const origin = "https://www.bisolutions.group";
const base = path.resolve("output/playwright/enquiry");
async function fixture(version) {
  const outDir = path.join(base, version);
  await build({
    logLevel: "error",
    build: { outDir, emptyOutDir: true, copyPublicDir: false },
    plugins: [{
      name: "mark-test-release", enforce: "pre",
      transform(source, id) {
        if (id.endsWith("/pages/StartProject.tsx")) {
          return source.replace("<main ", `<main data-release="${version}" `);
        }
      },
    }],
  });
  return outDir;
}

const a = await fixture("a");
const b = await fixture("b");
const first = await previousAssets(a, true);
const second = await previousAssets(b, true);
assert.ok([...first.keys()].some(file => file.includes("StartProject-") && !second.has(file)));
const browser = await chromium.launch({ headless: true });

async function exercise({ retain, consent }) {
  const context = await browser.newContext({
    viewport: { width: 390, height: 664 }, serviceWorkers: "block",
  });
  try {
    const page = await context.newPage();
    page.setDefaultTimeout(10_000);
    const documents = [], missing = [], posts = [];
    let active = a;
    await context.addInitScript(analytics => {
      localStorage.setItem("bi-measurement-consent-v2", JSON.stringify({ analytics, ads: false, savedAt: Date.now() }));
      window.dataLayer = [];
      window.gtag = (...args) => window.dataLayer.push(args);
    }, consent);
    // All requests terminate here. Only read fixture documents and hashed assets.
    await context.route("**/*", async route => {
      const request = route.request();
      const url = new URL(request.url());
      if (url.origin !== origin) return route.abort();
      if (request.method() === "POST" && url.pathname === "/api/contact") {
        posts.push(request.postDataJSON());
        const inquiryId = posts.length === 1 ? "unrelated" : posts.at(-1).inquiryId;
        return route.fulfill({ status: 202, json: { success: true, inquiryId } });
      }
      if (request.method() !== "GET") return route.abort();
      if (request.isNavigationRequest()) {
        documents.push(url.pathname);
        return route.fulfill({ path: path.join(active, "index.html"), headers: { "Referrer-Policy": "no-referrer" } });
      }
      if (!/^\/assets\/[\w.-]+\.(?:js|css|woff2)$/.test(url.pathname)) return route.abort();
      const file = path.join(active, url.pathname);
      try {
        const body = await readFile(file);
        const contentType = { ".js": "text/javascript", ".css": "text/css", ".woff2": "font/woff2" }[path.extname(file)];
        return route.fulfill({ body, contentType });
      } catch {
        missing.push(url.pathname);
        return route.fulfill({ status: 404, body: "Retired chunk" });
      }
    });

    await page.goto(origin + "/?utm_source=google&utm_medium=organic");
    await page.selectOption("#hero-need", "business-intelligence");
    await page.selectOption("#hero-timing", "asap");
    active = b;
    await page.click("form.cinematic-hero__intent button[type=submit]");
    await page.locator(`main[data-release="${retain ? "a" : "b"}"]`).waitFor();
    await page.waitForFunction(() => document.querySelector("[name=need]")?.value === "business-intelligence");
    assert.equal(await page.inputValue("[name=timing]"), "As soon as practical");
    assert.equal(new URL(page.url()).searchParams.get("source"), "homepage");
    assert.equal(documents.length, retain ? 1 : 2);
    assert.equal(missing.some(file => file.includes("StartProject-")), !retain);
    assert.equal(posts.length, 0);
    await page.goBack();
    await page.locator("#hero-need").waitFor();
    assert.equal(new URL(page.url()).pathname, "/");

    const query = "?need=business-intelligence&timing=asap&source=us-landing-page&context=power-bi&market=US&currency=USD&meeting=intro";
    await page.goto(origin + "/start-a-project" + query + "&email=hidden%40example.invalid&gclid=discard");
    await page.waitForFunction(() => document.querySelector("[name=currency]")?.value === "USD");
    await page.fill("[name=name]", "Fixture Name");
    await page.fill("textarea[name=description]", "Do not copy this message");
    await page.click("main details summary");
    await page.selectOption("[name=timing]", { index: 2 });
    const toggle = page.locator("[data-direct-contact] button").first();
    await toggle.click();
    assert.equal(new URL(page.url()).searchParams.has("meeting"), false);
    assert.equal(await page.inputValue("textarea[name=description]"), "Do not copy this message");
    await toggle.click();
    assert.doesNotMatch(page.url(), /Fixture|hidden|discard|message|email|gclid/);
    for (const locale of ["de", "el", "en"]) {
      if (locale === "de") await page.click('[aria-controls="mobile-site-menu"]');
      else await page.setViewportSize({ width: 1440, height: 900 });
      const anchor = page.locator(`a[hreflang="${locale}"]:visible`).first();
      const href = await anchor.getAttribute("href");
      assert.equal(href, (locale === "en" ? "" : "/" + locale) + "/start-a-project" + query.replace("asap", "1-3-months"));
      await anchor.click();
      await page.waitForFunction(() => document.querySelector("[name=timing]")?.value === "Within 1–3 months");
      assert.equal(await page.inputValue("[name=need]"), "business-intelligence");
      assert.equal(await page.inputValue("[name=currency]"), "USD");
      assert.equal(await page.inputValue("[name=name]"), "");
      assert.equal(await page.inputValue("textarea[name=description]"), "");
    }

    await page.fill("[name=name]", "Fixture Name");
    await page.fill("[name=email]", "fixture@example.invalid");
    await page.fill("textarea[name=description]", "This message stays in the test fixture.");
    await page.check("[name=consent]");
    const leads = () => page.evaluate(() => window.dataLayer.filter(([, name]) => name === "generate_lead").map(row => row[2]));
    await page.click("main button[type=submit]");
    await page.getByRole("alert").waitFor();
    assert.deepEqual(await leads(), []);
    await page.click("main button[type=submit]");
    await page.locator("#project-form-title[role=status]").waitFor();
    assert.equal(posts.length, 2);
    assert.equal(posts[0].inquiryId, posts[1].inquiryId);
    const confirmed = await leads();
    assert.equal(confirmed.length, Number(consent));
    if (consent) {
      assert.equal(confirmed[0].entry_point, "us-landing-page");
      assert.equal(confirmed[0].next_step, "intro_call");
      assert.equal(confirmed[0].offer, "power-bi");
      assert.equal(confirmed[0].market, "US");
      assert.equal(confirmed[0].service_family, "business-intelligence");
      assert.doesNotMatch(JSON.stringify(confirmed), /fixture|example.invalid|discard/i);
    }
    console.log("PASS", { retain, consent, missing: missing.length, interceptedPosts: posts.length, leads: confirmed.length });
  } finally {
    await context.close();
  }
}

try {
  await exercise({ retain: false, consent: true });
  assert.ok(await retainAssets(b, first));
  assert.deepEqual(await previousAssets(b, true), second);
  await exercise({ retain: true, consent: false });
} finally {
  await browser.close();
}
