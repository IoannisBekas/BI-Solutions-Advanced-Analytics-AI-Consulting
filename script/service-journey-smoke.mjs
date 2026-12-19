// Exercise the real hostname and referral rules without ever delivering a form or sending a tag.
import assert from "node:assert/strict";
import { chromium } from "playwright";

const live = "https://www.bisolutions.group";
const preview = new URL(process.env.SMOKE_BASE_URL || "http://127.0.0.1:5126");
assert.ok(["localhost", "127.0.0.1", "[::1]"].includes(preview.hostname) || preview.origin === live);
const services = {
  "power-bi-consulting": "business-intelligence",
  "ai-automation": "ai-automation",
  "data-strategy-cloud": "data-strategy",
  "web-development-seo": "web-app",
  "content-operations-digital-products": "content-operations",
  "training-mentorship": "team-enablement",
};
const browser = await chromium.launch({ channel: "chrome", headless: true });
const pages = [];
async function check(locale, slug, need, width) {
  const prefix = locale === "en" ? "" : "/" + locale;
  const context = await browser.newContext({
    viewport: { width, height: 900 }, reducedMotion: "reduce", serviceWorkers: "block",
  });
  const errors = [];
  const submissions = [];
  await context.addInitScript(() => {
    localStorage.setItem("bi-measurement-consent-v2", JSON.stringify({ analytics: true, ads: false, savedAt: Date.now() }));
  });
  await context.route("**/*", async route => {
    const req = route.request();
    const url = new URL(req.url());
    if (url.origin !== live) return route.abort();
    if (req.method() === "POST" && url.pathname === "/api/contact") {
      const body = req.postDataJSON();
      submissions.push(body);
      return route.fulfill({ status: 200, json: { success: true, inquiryId: body.inquiryId } });
    }
    if (req.method() !== "GET") return route.abort();
    // Exercise a fast click on a prerendered CTA before its lazy route hydrates.
    if (/\/ServiceDetail-[^/]+\.js$/.test(url.pathname)) {
      await new Promise(resolve => setTimeout(resolve, 600));
    }
    if (preview.origin === live) return route.continue();
    try {
      const response = await route.fetch({ url: preview.origin + url.pathname + url.search, maxRedirects: 0 });
      await route.fulfill({ response });
    } catch (error) {
      if (!context.pages().length) return;
      await route.abort().catch(() => {});
    }
  });
  try {
    const page = await context.newPage();
    page.on("pageerror", e => errors.push(e.message));
    page.setDefaultTimeout(12500);
    const landing = prefix + "/";
    await page.goto(live + landing + "?utm_source=chatgpt.com&utm_medium=referral&utm_campaign=service_check", {waitUntil:"domcontentloaded",timeout:35000});
    await page.waitForFunction(() => window.dataLayer?.some(row => row[1] === "ai_search_referral"));
    const path = prefix + "/services/" + slug;
    await page.locator('section[aria-labelledby="home-services-title"] a[href="' + path + '"]').click();
    await page.waitForURL(live + path);
    await page.locator("main h1").waitFor();
    await page.evaluate(() => document.fonts.ready);
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), "Horizontal overflow on " + path);
    const detail = page.locator('main a[href*="source=service-detail"][href*="need=' + need + '"]').first();
    assert.doesNotMatch(await detail.getAttribute("href"), /utm_|gclid/);
    await detail.click();
    await page.waitForURL(live + prefix + "/start-a-project?**");
    await page.waitForFunction(value => document.querySelector("select[name=need]")?.value === value, need);
    await page.locator('input[name=name]').fill("Isolated browser check");
    await page.locator('input[name=email]').fill("example@example.invalid");
    await page.locator("textarea[name=description]").fill("Isolated test of the project selection. This is never delivered.");
    if (!(await page.locator("select[name=timing]").isVisible())) {
      await page.locator("main details summary").click();
    }
    await page.locator("select[name=timing]").selectOption({index:1});
    await page.locator("input[name=consent]").check();
    await page.locator("main button[type=submit]").click();
    await page.waitForFunction(() => window.dataLayer?.some(row => row[1] === "generate_lead"));
    const leads = await page.evaluate(() => window.dataLayer.filter(row => row[1] === "generate_lead").map(row => row[2]));
    assert.equal(submissions.length, 1);
    assert.ok(submissions[0].message.includes("utm_campaign: service_check"));
    assert.equal(leads.length, 1);
    assert.equal(leads[0].locale, locale);
    assert.equal(leads[0].entry_point, "service-detail");
    assert.equal(leads[0].service_family, need);
    assert.equal(leads[0].landing_path, landing);
    assert.equal(leads[0].referral_source, "ChatGPT");
    assert.equal(leads[0].referral_channel, "ai_search");
    assert.doesNotMatch(JSON.stringify(leads), /example.invalid|Isolated|service_check|"source"|"medium"/);
    assert.deepEqual(errors, []);
    console.log("PASS", path, width, need);
  } finally {
    await context.close();
  }
}
try {
  for (const locale of ["en", "el", "de"]) {
    for (const [slug, need] of Object.entries(services)) pages.push([locale, slug, need, [360, 390, 1280][pages.length % 3]]);
  }
  async function worker() {
    while (pages.length) {
      const args = pages.shift();
      try { await check(...args); }
      catch (error) { console.error("FAIL", args, error.message.slice(0, 360)); process.exitCode = 1; }
    }
  }
  await Promise.all([worker(), worker()]);
} finally {
  await browser.close();
}
