// Exercise the real hostname and referral rules without ever delivering a form or sending a tag.
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { chromium } from "playwright";
import { tsImport } from "tsx/esm/api";

const { getServiceDetailBySlug } = await tsImport("../apps/client/src/data/serviceDetails.ts", import.meta.url);
const { serviceExamples, exampleLabels } = await tsImport("../apps/client/src/data/serviceExamples.ts", import.meta.url);
const { projectBriefFor } = await tsImport("../apps/client/src/lib/projectBrief.ts", import.meta.url);
const { caseLinks } = await tsImport("../apps/client/src/data/caseLinks.ts", import.meta.url);
const checkCases = process.argv.includes("--cases");
const checkReferences = process.argv.includes("--references");
assert.ok(!(checkCases && checkReferences), "Choose one landing page per run");
const directories = {
  en: ["Clutch", "https://clutch.co/"],
  el: ["Sortlist", "https://www.sortlist.com/"],
  de: ["TechBehemoths", "https://techbehemoths.com/"],
};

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

async function checkWorksheet(page, entry, locale, family, path) {
  const section = page.locator("main #worksheet");
  await section.waitFor();
  await page.waitForFunction(() => document.querySelector("#seo-structured-data:not([data-smoke-prerender])"));
  await page.evaluate(() => document.fonts.ready);
  assert.equal(await section.locator("li").count(), 5);
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), "Case page overflows");
  if (process.env.SERVICE_SCREENSHOTS === "1") {
    await page.screenshot({ path: "output/playwright/" + locale + "-" + entry.slug + ".png" });
    await section.screenshot({ path: "output/playwright/" + locale + "-" + entry.slug + "-sheet.png" });
  }
  const filename = entry.service + "-" + locale + ".csv";
  const link = section.locator("[data-worksheet-download]");
  assert.equal(await link.getAttribute("href"), "/worksheets/" + filename);
  // Chrome bypasses request interception for native downloads. In a preview,
  // check the event on the simulated domain and the file on the real local host.
  let downloadPage = page;
  if (preview.origin !== live) {
    await link.evaluate(a => a.addEventListener("click", event => event.preventDefault(), { once: true }));
    await link.click();
    downloadPage = await page.context().newPage();
    await downloadPage.route("**/*", route => {
      const request = route.request();
      return new URL(request.url()).origin === preview.origin && request.method() === "GET"
        ? route.continue() : route.abort();
    });
    await downloadPage.goto(preview.origin + path + "#worksheet", { waitUntil: "domcontentloaded" });
  }
  const [download] = await Promise.all([
    downloadPage.waitForEvent("download"), downloadPage.locator("[data-worksheet-download]").click(),
  ]);
  assert.equal(download.suggestedFilename(), filename);
  const clean = text => text.replaceAll("\r\n", "\n");
  const file = await readFile(await download.path(), "utf8");
  assert.equal(clean(file), clean(await readFile("apps/client/public/worksheets/" + filename, "utf8")));
  if (downloadPage !== page) await downloadPage.close();
  const event = await checkEvents(page, "case_worksheet_download", locale, family);
  assert.equal(event.case_study, entry.slug);
  await section.locator("[data-worksheet-copy]").click();
  if (locale === "el") {
    const citation = await section.locator("textarea[readonly]").inputValue();
    assert.ok(citation.endsWith(live + path + "#worksheet"));
    await checkEvents(page, "case_reference_copy", locale, family, 0);
  } else {
    await page.waitForFunction(() => window.testCitation);
    assert.ok((await page.evaluate(() => window.testCitation)).endsWith(live + path + "#worksheet"));
    await checkEvents(page, "case_reference_copy", locale, family);
  }
  await checkEvents(page, "generate_lead", locale, family, 0);
}

async function checkReference(page, locale, slug, family, landing) {
  const url = live + landing + "#" + slug;
  const [provider, referer] = directories[locale];
  // The profile button uses a hyphenated campaign source. Shared links must
  // remain canonical and must never carry a visitor's acquisition parameters.
  const entry = new URL(url);
  if (provider === "TechBehemoths") {
    entry.search = "utm_source=Tech-Behemoths&utm_medium=Profile&utm_campaign=viewprofile";
  }
  await page.goto(entry.href, { referer, waitUntil: "domcontentloaded", timeout: 35000 });
  await page.waitForFunction(() => window.dataLayer && document.querySelector("#seo-structured-data:not([data-smoke-prerender])"));
  const card = page.locator("article#" + slug);
  assert.equal(await page.locator("main article").count(), 6);
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
  await card.locator("summary").click();
  for (const [name] of Object.values(directories)) {
    const link = card.locator('[data-review-directory="' + name + '"]');
    await link.evaluate(a => a.addEventListener("click", event => event.preventDefault(), { once: true }));
    await link.click();
  }
  await checkEvents(page, "review_directory_click", locale, family, 3);
  const clicks = await page.evaluate(() => window.dataLayer.filter(row => row[1] === "review_directory_click")
    .map(row => [row[2].directory, row[2].referral_source]));
  assert.deepEqual(clicks, Object.values(directories).map(([name]) => [name, provider]));
  await card.locator("[data-copy-reference]").click();
  if (locale === "el") {
    assert.equal(await card.locator("input[readonly]").inputValue(), url);
    await checkEvents(page, "reference_link_copy", locale, family, 0);
  } else {
    await page.waitForFunction(() => window.testCitation);
    assert.equal(await page.evaluate(() => window.testCitation), url);
    await checkEvents(page, "reference_link_copy", locale, family);
  }
  await checkEvents(page, "generate_lead", locale, family, 0);
}

const browser = await chromium.launch({ channel: "chrome", headless: true });
const pages = [];
async function check(locale, slug, family, width) {
  const prefix = locale === "en" ? "" : "/" + locale;
  const study = checkCases && caseLinks.find(item => item.service === slug);
  const need = study ? study.need : family;
  const context = await browser.newContext({
    viewport: { width, height: 900 }, reducedMotion: "reduce", serviceWorkers: "block",
  });
  const errors = [];
  const submissions = [];
  const retry = locale === "en" && slug === "content-operations-digital-products";
  // Follow the static enquiry link before any application code runs on this service.
  const staticHop = !checkCases && !checkReferences && slug === "training-mentorship";
  let firstServiceVisit = true;
  if (checkCases || checkReferences) {
    // Never overwrite the system clipboard. Test the manual path when permission is denied.
    await context.addInitScript(block => {
      Object.defineProperty(navigator, "clipboard", { value: { async writeText(text) {
        if (block) throw new Error("Permission denied");
        window.testCitation = text;
      } } });
    }, locale === "el");
  }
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
    const path = study ? prefix + "/case-studies/" + study.slug : prefix + "/services/" + slug;
    const landing = study ? path : checkReferences ? prefix + "/reviews" : prefix + "/";
    const github = Boolean(study && locale === "en");
    const referral = checkReferences ? directories[locale][0] : github ? "GitHub" : null;
    if (checkReferences) {
      await checkReference(page, locale, slug, family, landing);
    } else if (github) {
      await page.goto(live + landing + "#worksheet", {
        referer: "https://github.com/", waitUntil: "domcontentloaded", timeout: 35000,
      });
      await page.waitForFunction(() => {
        const top = document.getElementById("worksheet")?.getBoundingClientRect().top;
        return top > 0 && top < innerHeight / 2 && window.dataLayer;
      });
    } else {
      await page.goto(live + landing + "?utm_source=chatgpt.com&utm_medium=referral&utm_campaign=service_check", {waitUntil:"domcontentloaded",timeout:35000});
      await page.waitForFunction(() => window.dataLayer?.some(row => row[1] === "ai_search_referral"));
    }
    if (study) {
      await checkWorksheet(page, study, locale, family, path);
    } else {
      const section = checkReferences ? "article#" + slug : 'section[aria-labelledby="home-services-title"]';
      await page.locator(section + ' a[href="' + path + '"]').click();
      await page.waitForURL(live + path);
    }
    await page.locator("main h1").waitFor();
    await page.evaluate(() => document.fonts.ready);
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), "Horizontal overflow on " + path);
    const source = study ? "case-study" : "service-detail";
    const links = page.locator('main a[href*="source=' + source + '"][href*="need=' + need + '"]');
    const detail = study ? links.last() : links.first();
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
      const failure = await checkEvents(page, "contact_form_error", locale, family);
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
    assert.ok(submissions.at(-1).message.includes(referral ? "referral_source: " + referral : "utm_campaign: service_check"));
    assert.ok(submissions.at(-1).message.includes(message));
    await checkEvents(page, "contact_form_start", locale, family);
    await checkEvents(page, "contact_form_attempt", locale, family, submissions.length);
    await checkEvents(page, "contact_form_submit", locale, family);
    const lead = await checkEvents(page, "generate_lead", locale, family);
    assert.equal(lead.entry_point, source);
    assert.equal(lead.landing_path, landing);
    assert.equal(lead.referral_source, referral ?? "ChatGPT");
    assert.equal(lead.referral_channel, referral ? "referral" : "ai_search");
    if (study) {
      assert.deepEqual(errors, []);
      console.log("PASS", path, width, need);
      return;
    }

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
