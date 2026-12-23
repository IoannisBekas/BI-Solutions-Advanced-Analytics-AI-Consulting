// Exercise the real hostname and referral rules without ever delivering a form or sending a tag.
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { chromium } from "playwright";
import { tsImport } from "tsx/esm/api";

const { getServiceDetailBySlug } = await tsImport("../apps/client/src/data/serviceDetails.ts", import.meta.url);
const { serviceExamples, exampleLabels } = await tsImport("../apps/client/src/data/serviceExamples.ts", import.meta.url);
const { projectBriefFor } = await tsImport("../apps/client/src/lib/projectBrief.ts", import.meta.url);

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

async function checkEvents(page, name, locale, need, count = 1) {
  const events = await page.evaluate(key =>
    window.dataLayer.filter(row => row[1] === key).map(row => row[2]), name);
  assert.equal(events.length, count, name + " count");
  for (const event of events) {
    assert.equal(event.locale, locale, name + " locale");
    assert.equal(event.service_family, need, name + " service");
  }
  assert.doesNotMatch(JSON.stringify(events), /example.invalid|Isolated|service_check|"source"|"medium"/);
  return events[0];
}

async function checkService(page, locale, slug, need, prefix, url, projectHref) {
  const service = getServiceDetailBySlug(slug, locale);
  const featured = service.questions[0];
  const example = serviceExamples[slug];
  const brief = projectBriefFor(need, locale);
  const copy = exampleLabels[locale];
  const main = page.locator("main");
  const card = main.locator("#buyer-question");
  await card.getByRole("heading", { name: featured.question, exact: true }).waitFor();
  await card.getByText(featured.answer, { exact: true }).waitFor();
  for (const text of [featured.question, featured.answer]) {
    assert.equal(await main.getByText(text, { exact: true }).count(), 1, "Repeated featured text");
  }
  const schema = await page.waitForFunction(canonical => {
    const script = document.querySelector("#seo-structured-data:not([data-smoke-prerender])");
    if (!window.dataLayer || !script) return;
    return JSON.parse(script.textContent).find(node => node["@type"] === "Service" && node.url === canonical);
  }, url);
  const { subjectOf } = await schema.jsonValue();
  assert.equal(subjectOf.url, url + "#buyer-question");
  assert.equal(subjectOf.inLanguage, await page.locator("html").getAttribute("lang"));
  assert.equal(subjectOf.name, featured.question);
  assert.equal(subjectOf.text, featured.answer);
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), "Service page overflows");
  if (process.env.SERVICE_SCREENSHOTS === "1") {
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: "output/playwright/" + locale + "-" + slug + ".png" });
    await card.screenshot({ path: "output/playwright/" + locale + "-" + slug + "-example.png" });
  }

  const leadCount = () => page.evaluate(() => window.dataLayer.filter(row => row[1] === "generate_lead").length);
  const before = await leadCount();
  const proof = card.getByRole("link", { name: example[locale], exact: true });
  assert.equal(await proof.getAttribute("href"), example.href.startsWith("/") ? prefix + example.href : example.href);
  // Exercise the real click handler without following reviews to a third party.
  await proof.evaluate(link => link.addEventListener("click", e => e.preventDefault(), { once: true }));
  await proof.click();
  const click = await checkEvents(page, "service_example_click", locale, need);
  assert.equal(click.target, example.href);

  const cta = main.locator("#questions").getByRole("link", { name: service.enquiry.action, exact: true });
  await cta.waitFor();
  assert.equal(await cta.getAttribute("href"), projectHref);
  const button = main.locator("#scope").getByRole("button", { name: copy.download, exact: true });
  const [download] = await Promise.all([page.waitForEvent("download"), button.click()]);
  assert.equal(download.suggestedFilename(), "bi-solutions-" + slug + "-" + locale + ".txt");
  const worksheet = await readFile(await download.path(), "utf8");
  for (const text of [service.title, copy.privacy, brief.prompt, brief.example, copy.result, copy.timing, service.enquiry.action]) {
    assert.ok(worksheet.includes(text), "Missing worksheet text " + text);
  }
  assert.ok(worksheet.trimEnd().endsWith(url + "#scope"), "Wrong worksheet return link");
  assert.doesNotMatch(worksheet, /utm_|gclid|example.invalid|Isolated|service_check/);
  await checkEvents(page, "service_brief_download", locale, need);
  assert.equal(await leadCount(), before, "Proof and worksheet clicks must not count as leads");
}

const browser = await chromium.launch({ channel: "chrome", headless: true });
const pages = [];
async function check(locale, slug, need, width) {
  const prefix = locale === "en" ? "" : "/" + locale;
  const context = await browser.newContext({
    viewport: { width, height: 900 }, reducedMotion: "reduce", serviceWorkers: "block",
  });
  const errors = [];
  const submissions = [];
  const retry = locale === "en" && slug === "content-operations-digital-products";
  // Follow the static enquiry link before any application code runs on this service.
  const staticHop = slug === "training-mentorship";
  let firstServiceVisit = true;
  await context.addInitScript(() => {
    // The SEO component replaces the static script when the lazy route becomes interactive.
    document.addEventListener("bi:hydrate", () => {
      document.getElementById("seo-structured-data")?.setAttribute("data-smoke-prerender", "");
    }, { once: true });
    localStorage.setItem("bi-measurement-consent-v2", JSON.stringify({ analytics: true, ads: false, savedAt: Date.now() }));
  });
  await context.route("**/*", async route => {
    const req = route.request();
    const url = new URL(req.url());
    if (url.origin !== live) return route.abort();
    if (req.method() === "POST" && url.pathname === "/api/contact") {
      const body = req.postDataJSON();
      submissions.push(body);
      if (retry && submissions.length === 1) return route.fulfill({ status: 503, json: { success: false } });
      return route.fulfill({ status: 200, json: { success: true, inquiryId: body.inquiryId } });
    }
    if (req.method() !== "GET") return route.abort();
    if (staticHop && firstServiceVisit && req.resourceType() === "script" &&
        req.frame().url().startsWith(live + prefix + "/services/" + slug)) return route.abort();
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
    const projectHref = await detail.getAttribute("href");
    assert.doesNotMatch(projectHref, /utm_|gclid/);
    assert.equal(new URL(projectHref, live).searchParams.get("service"), slug);
    await detail.click();
    await page.waitForURL(live + prefix + "/start-a-project?**");
    firstServiceVisit = false;
    await page.waitForFunction(value => document.querySelector("select[name=need]")?.value === value, need);
    assert.ok(await page.locator("select[name=need]").isVisible());
    const brief = projectBriefFor(need, locale);
    const description = page.locator("textarea[name=description]");
    const prompt = page.locator("#project-prompt");
    await prompt.waitFor();
    assert.equal((await prompt.textContent()).trim(), brief.prompt);
    assert.ok((await description.getAttribute("aria-describedby")).split(/\s+/).includes("project-prompt"));
    assert.ok((await description.getAttribute("placeholder")).includes(brief.example));
    assert.equal(await description.inputValue(), "");
    await page.locator('input[name=name]').fill("Isolated browser check");
    await page.locator('input[name=email]').fill("example@example.invalid");
    const message = "Isolated test of the project selection. This is never delivered.";
    await description.fill(message);
    if (!(await page.locator("select[name=timing]").isVisible())) {
      await page.locator("main details summary").click();
    }
    await page.locator("select[name=timing]").selectOption({index:1});
    await page.locator("input[name=consent]").check();
    const submit = page.locator("main button[type=submit]");
    await submit.click();
    if (retry) {
      await page.getByRole("alert").waitFor();
      assert.equal(submissions.length, 1);
      const failure = await checkEvents(page, "contact_form_error", locale, need);
      assert.equal(failure.reason, "submission");
      for (const event of ["contact_form_submit", "generate_lead", "conversion"]) {
        await checkEvents(page, event, locale, need, 0);
      }
      assert.equal(await description.inputValue(), message);
      await submit.click();
    }
    await page.waitForFunction(() => window.dataLayer?.some(row => row[1] === "generate_lead"));
    assert.equal(submissions.length, retry ? 2 : 1);
    assert.ok(submissions[0].inquiryId);
    assert.equal(submissions.at(-1).inquiryId, submissions[0].inquiryId);
    assert.ok(submissions.at(-1).message.includes("utm_campaign: service_check"));
    assert.ok(submissions.at(-1).message.includes(message));
    await checkEvents(page, "contact_form_start", locale, need);
    await checkEvents(page, "contact_form_attempt", locale, need, submissions.length);
    await checkEvents(page, "contact_form_submit", locale, need);
    const lead = await checkEvents(page, "generate_lead", locale, need);
    assert.equal(lead.entry_point, "service-detail");
    assert.equal(lead.landing_path, landing);
    assert.equal(lead.referral_source, "ChatGPT");
    assert.equal(lead.referral_channel, "ai_search");

    // Keep the original fast CTA journey above, then exercise the interactive service page.
    if (staticHop) await page.goto(live + path, { waitUntil: "domcontentloaded" });
    else await page.goBack({ waitUntil: "domcontentloaded" });
    await page.waitForURL(live + path);
    await checkService(page, locale, slug, need, prefix, live + path, projectHref);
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
