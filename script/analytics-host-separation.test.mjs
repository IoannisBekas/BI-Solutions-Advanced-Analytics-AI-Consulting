import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import vm from "node:vm";
import ts from "typescript";

const analyticsSource = readFileSync(new URL("../apps/client/src/lib/analytics.ts", import.meta.url), "utf8");
const referralSource = readFileSync(new URL("../apps/client/src/lib/referralTracking.ts", import.meta.url), "utf8");
const leadAttribution = readFileSync(new URL("../apps/client/src/lib/leadAttribution.ts", import.meta.url), "utf8");
const caseLinks = readFileSync(new URL("../apps/client/src/data/caseLinks.ts", import.meta.url), "utf8");
const localeConfig = readFileSync(new URL("../apps/client/src/i18n/config.ts", import.meta.url), "utf8");
const quantusHtml = readFileSync(new URL("../apps/quantus/index.html", import.meta.url), "utf8");
const quantusBootstrap = [...quantusHtml.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/g)]
  .map((match) => match[1]).find((source) => source.includes("G-M1276CBX6M"));
const quantusTrackingSource = readFileSync(new URL("../apps/quantus/src/hooks/useWorkspacePageTracking.ts", import.meta.url), "utf8");
const productionHosts = ["bisolutions.group", "www.bisolutions.group"];
const otherHosts = ["localhost", "127.0.0.1", "[::1]", "preview.up.railway.app", "mathimatikos.xyz", "www.mathimatikos.xyz", "www.bisolutions.group.example.com"];
const normalize = (value) => JSON.parse(JSON.stringify(value));

function environment(hostname, consent = { analytics: true, ads: true }, existingTag = false) {
  const scripts = [];
  const calls = [];
  const stored = new Map(consent ? [["bi-measurement-consent-v2", JSON.stringify({ ...consent, savedAt: Date.now() })]] : []);
  const session = new Map();
  const storage = (map) => ({
    getItem: (key) => map.get(key) ?? null,
    setItem: (key, value) => map.set(key, value),
    removeItem: (key) => map.delete(key),
  });
  const window = {
    location: { hostname, origin: "https://" + hostname, href: "https://" + hostname + "/", get pathname() { return new URL(this.href).pathname; }, reload() { calls.push(["reload"]); } },
    localStorage: storage(stored),
    sessionStorage: storage(session),
    ...(existingTag ? { gtag: (...args) => calls.push(args) } : {}),
  };
  const document = { cookie: "", title: "", createElement: () => ({}), head: { appendChild: (script) => scripts.push(script) } };
  return { window, document, scripts, calls, session };
}

function loadModule(source, env, buildEnv = {}) {
  const compiled = ts.transpileModule(source.replaceAll("import.meta.env", JSON.stringify(buildEnv)), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  }).outputText;
  const exports = {};
  vm.runInNewContext(compiled, {
    exports, window: env.window, document: env.document, URL, URLSearchParams,
    require: (name) => {
      if (name === "./referralTracking") return loadModule(referralSource, env, buildEnv);
      if (name === "../i18n/config") return loadModule(localeConfig, env, buildEnv);
      if (name === "./leadAttribution") return loadModule(leadAttribution, env, buildEnv);
      if (name === "../data/caseLinks") return loadModule(caseLinks, env, buildEnv);
      assert.equal(name, "react");
      return { useEffect: (effect) => effect() };
    },
  });
  return exports;
}

test("main-site measurement cannot send from another website, preview or localhost", () => {
  for (const hostname of otherHosts) {
    for (const existingTag of [false, true]) {
      const env = environment(hostname, undefined, existingTag);
      env.document.referrer = "https://chatgpt.com/";
      const analytics = loadModule(analyticsSource, env);
      analytics.initializeMeasurement();
      analytics.applyMeasurementConsent({ analytics: true, ads: true });
      analytics.syncSearchAttribution();
      assert.equal(env.session.size, 0);
      analytics.trackEvent("nav_click", { destination: "/services" });
      analytics.trackLeadConversion("test-inquiry");
      assert.deepEqual(env.scripts, [], hostname);
      assert.deepEqual(env.calls, [], hostname);
      assert.equal(env.window.dataLayer, undefined, hostname);
    }
  }
});

test("first opt-in records one AI arrival and attributes only analytics contact events to its original page", () => {
  const env = environment("www.bisolutions.group", null, true);
  env.window.performance = { getEntriesByType: () => [{
    name: "https://www.bisolutions.group/el/services?utm_source=chatgpt.com&ref=private",
    type: "navigate",
  }] };
  env.window.location.href = "https://www.bisolutions.group/el/start-a-project";
  const analytics = loadModule(analyticsSource, env);
  analytics.syncSearchAttribution();
  assert.equal(env.session.size, 0);
  assert.deepEqual(env.calls, []);
  analytics.saveMeasurementConsent({ analytics: true, ads: false });
  analytics.syncSearchAttribution();
  analytics.syncSearchAttribution();
  analytics.trackEvent("contact_form_submit", { source: "service-detail" });
  analytics.trackLeadConversion("inquiry-test");
  assert.deepEqual(normalize(env.calls.map((call) => call[1])), ["ai_search_referral", "contact_form_submit"]);
  const fields = {
    referral_channel: "ai_search", referral_source: "ChatGPT", ai_source: "ChatGPT",
    landing_path: "/el/services", locale: "el", send_to: "G-M1276CBX6M",
  };
  assert.deepEqual(normalize(env.calls[0][2]), fields);
  assert.deepEqual(normalize(env.calls[1][2]), { ...fields, service_family: "unspecified" });
  assert.equal(env.session.size, 1);
  assert.doesNotMatch([...env.session.values()].join(), /private/);

  // A new document in the same tab, including one carrying the original UTM.
  delete env.window.performance;
  env.window.location.href += "?utm_source=chatgpt.com";
  env.document.referrer = "https://www.bisolutions.group/el/services";
  const next = loadModule(analyticsSource, env);
  next.syncSearchAttribution();
  next.trackEvent("contact_click");
  assert.equal(env.calls.length, 3);
  assert.deepEqual(normalize(env.calls[2][2]), fields);
  next.saveMeasurementConsent({ analytics: false, ads: true });
  next.syncSearchAttribution();
  next.trackEvent("contact_form_submit");
  assert.equal(env.session.size, 0);
  assert.equal(env.calls.length, 3);
});

test("one consented landing view and referral use the original service and locale even after SPA navigation", () => {
  for (const [slug, family] of [
    ["power-bi-consulting", "business-intelligence"], ["ai-automation", "ai-automation"],
    ["data-strategy-cloud", "data-strategy"], ["web-development-seo", "web-app"],
    ["content-operations-digital-products", "content-operations"], ["training-mentorship", "team-enablement"],
  ]) {
    const env = environment("www.bisolutions.group", null);
    const origin = env.window.location.origin;
    const path = "/de/services/" + slug;
    env.window.performance = { getEntriesByType: () => [{
      name: origin + path + "?utm_source=perplexity.ai&email=private@example.com", type: "navigate",
    }] };
    env.window.location.href = origin + "/el/start-a-project";
    const analytics = loadModule(analyticsSource, env);
    analytics.syncSearchAttribution();
    assert.equal(env.window.dataLayer, undefined);
    analytics.saveMeasurementConsent({ analytics: true, ads: false });
    analytics.initializeMeasurement();
    analytics.syncSearchAttribution();
    analytics.syncSearchAttribution();
    analytics.trackEvent("contact_click", { method: "intro_request", selected_need: "career-mentorship" });
    analytics.trackConfirmedEnquiry("reference", {
      form_name: "project", locale: "el", selected_need: "not-sure", next_step: "project_brief", entry_point: "service-detail",
    });
    const events = env.window.dataLayer.filter(args => args[0] === "event");
    for (const name of ["page_view", "ai_search_referral"]) {
      const matches = events.filter(([, event]) => name === event);
      assert.equal(matches.length, 1);
      assert.equal(matches[0][2].service_family, family);
      assert.equal(matches[0][2].locale, "de");
    }
    const contact = events.find(([, event]) => event === "contact_click")[2];
    assert.equal(contact.locale, "el");
    assert.equal(contact.landing_path, path);
    assert.equal(contact.referral_source, "Perplexity");
    assert.equal(contact.service_family, "team-enablement");
    assert.equal(events.find(([, event]) => event === "generate_lead")[2].service_family, "unspecified");
    assert.doesNotMatch(JSON.stringify(events), /private|example.com/);
  }
});

test("consented campaign attribution agrees with the first view without relabeling paid campaigns", () => {
  for (const [query, expectedMedium, expectedProvider] of [
    ["utm_source=chatgpt.com", "referral", "ChatGPT"],
    ["utm_source=clutch", "referral", "Clutch"],
    ["utm_source=sortlist", "referral", "Sortlist"],
    ["utm_source=TechBehemoths", "referral", "TechBehemoths"],
    ["utm_source=Tech-Behemoths&utm_medium=Profile&utm_campaign=viewprofile&utm_content=%2Fcompany%2Fbi-solutions-group", "Profile", "TechBehemoths"],
    ["utm_source=Tech-Behemoths&utm_medium=paid_listing", "paid_listing", undefined],
    ["utm_source=www.sortlist.com", "referral", "Sortlist"],
    ["utm_source=clutch&utm_medium=paid_listing", "paid_listing", undefined],
    ["utm_source=sortlist&gclid=private", undefined, undefined],
    ["utm_source=techbehemoths.com.example.org", undefined, undefined],
    ["utm_source=google", "organic", "Google Search"],
    ["utm_source=google&utm_medium=+cpc+", "cpc", undefined],
    ["utm_source=google&gclid=private", undefined, undefined],
    ["utm_source=unrecognized", undefined, undefined],
  ]) {
    const env = environment("www.bisolutions.group", { analytics: true, ads: false });
    env.window.location.href = env.window.location.origin + "/services/ai-automation?" + query;
    const analytics = loadModule(analyticsSource, env);
    analytics.initializeMeasurement();
    analytics.syncSearchAttribution();
    const landing = env.window.dataLayer.find(([, event]) => event === "page_view")[2].page_location;
    assert.equal(new URL(landing).searchParams.get("utm_medium"), expectedMedium ?? null);
    const attribution = analytics.inquiryAttribution();
    assert.equal(attribution.utm_medium, expectedMedium);
    assert.equal(attribution.referral_source, expectedProvider);
    assert.doesNotMatch(JSON.stringify([landing, attribution, ...env.session.values()]), /private/);
  }
});

test("a directory or client referral survives the form handoff without exposing the referrer or firing a search event", () => {
  for (const [domain, provider, slug, need, family = need] of [
    ["clutch.co", "Clutch", "power-bi-consulting", "business-intelligence"],
    ["r.clutch.co", "Clutch", "ai-automation", "ai-automation"],
    ["www.clutch.co", "Clutch", "data-strategy-cloud", "data-strategy"],
    ["sortlist.com", "Sortlist", "web-development-seo", "web-app"],
    ["www.sortlist.com", "Sortlist", "content-operations-digital-products", "content-operations"],
    ["app.sortlist.com", "Sortlist", "training-mentorship", "career-mentorship", "team-enablement"],
    ["techbehemoths.com", "TechBehemoths", "web-development-seo", "web-app"],
    ["www.techbehemoths.com", "TechBehemoths", "ai-automation", "ai-automation"],
    ["e-synergo.gr", "e-synergo", "web-development-seo", "web-app"],
    ["www.e-synergo.gr", "e-synergo", "web-development-seo", "web-app"],
  ]) {
    const env = environment("www.bisolutions.group", { analytics: true, ads: false }, true);
    const path = "/el/services/" + slug;
    env.document.referrer = "https://" + domain + "/private?email=user@example.com";
    env.window.location.href = env.window.location.origin + path + "?email=user@example.com";
    const landing = loadModule(analyticsSource, env);
    landing.syncSearchAttribution();
    const form = "/el/start-a-project?source=service-detail&service=" + slug + "&need=" + need;
    landing.rememberContactNavigation(form);
    env.document.referrer = "";
    env.window.location.href = env.window.location.origin + form;
    const enquiry = loadModule(analyticsSource, env);
    enquiry.syncSearchAttribution();
    const attributes = enquiry.inquiryAttribution();
    assert.deepEqual(normalize(attributes), { landing_path: path, referral_source: provider }, domain);
    enquiry.trackConfirmedEnquiry("private-reference", {
      locale: "el", form_name: "project", selected_need: need, entry_point: "service-detail", next_step: "project_brief",
    });
    assert.deepEqual(env.calls.map(([, event]) => event), ["contact_form_submit", "generate_lead"], domain);
    for (const [, , fields] of env.calls) {
      assert.equal(fields.service_family, family);
      assert.equal(fields.referral_source, provider);
      assert.equal(fields.referral_channel, "referral");
      assert.equal(fields.landing_path, path);
      assert.equal(fields.ai_source, undefined);
    }
    assert.doesNotMatch(JSON.stringify([env.calls, attributes, ...env.session.values()]), /https?:|@|private|example\.com/);
  }
});

test("untrusted hosts, paid visits and declined consent cannot produce directory referrals", () => {
  for (const [domain, query = "", allowed = true] of [
    ["r.clutch.co.example.org"], ["fakeclutch.co"], ["app.sortlist.com.example.org"],
    ["fake.techbehemoths.com"], ["e-synergo.gr.example.org"],
    ["clutch.co", "?utm_medium=cpc"], ["sortlist.com", "?msclkid=private"],
    ["techbehemoths.com", "?utm_source=techbehemoths", false],
  ]) {
    const env = environment("www.bisolutions.group", { analytics: allowed, ads: false }, true);
    env.document.referrer = "https://" + domain + "/";
    env.window.location.href = env.window.location.origin + "/services" + query;
    const analytics = loadModule(analyticsSource, env);
    analytics.syncSearchAttribution();
    analytics.trackEvent("contact_form_submit");
    assert.equal(analytics.inquiryAttribution().referral_source, undefined, domain);
    assert.equal(env.calls.length, Number(allowed), domain);
    assert.equal(env.calls[0]?.[2].referral_channel, undefined, domain);
    if (!allowed) assert.equal(env.session.size, 0);
  }
});

test("navigation and service examples retain referral context while tracking the current service", () => {
  const env = environment("www.bisolutions.group", undefined, true);
  const analytics = loadModule(analyticsSource, env);
  env.document.referrer = "https://www.google.gr/";
  env.window.location.href = env.window.location.origin + "/el/services/power-bi-consulting";
  analytics.syncSearchAttribution();
  analytics.trackNavClick("Data", "/el/services/data-strategy-cloud#questions", "header");
  env.window.location.href = env.window.location.origin + "/el/services/data-strategy-cloud";
  for (const event of ["service_example_click", "service_brief_download"]) {
    analytics.trackEvent(event, {
      service: "data-strategy-cloud", selected_need: "data-strategy", locale: "el", target: "/projects#private",
    });
    assert.equal(env.calls.at(-1)[2].selected_need, "data-strategy");
    assert.equal(env.calls.at(-1)[2].service, "data-strategy-cloud");
  }
  analytics.trackNavClick("Brief", "/el/start-a-project", "header");
  assert.equal(env.calls[0][1], "search_referral");
  assert.equal(env.calls[0][2].service_family, "business-intelligence");
  for (const [, , fields] of env.calls.slice(1)) {
    assert.equal(fields.service_family, "data-strategy");
    assert.equal(fields.landing_path, "/el/services/power-bi-consulting");
    assert.equal(fields.locale, "el");
    assert.equal(fields.referral_source, "Google Search");
  }
  assert.doesNotMatch(JSON.stringify(env.calls), /private|generate_lead/);
});

test("web search is separate from AI referrals, paid or unrelated arrivals clear stale attribution", () => {
  const env = environment("www.bisolutions.group", undefined, true);
  for (const [domain, query, expected] of [
    ["gemini.google.com", "", "Gemini"],
    ["www.google.gr", "", "Google Search"],
    ["www.google.co.uk", "", "Google Search"],
    ["www.bing.com", "", "Bing"],
    ["www.google.com", "?gclid=private", null],
    ["copilot.microsoft.com", "", "Microsoft Copilot"],
    ["chatgpt.com.example.org", "?utm_campaign=copilot", null],
    ["", "?utm_source=perplexity.ai", "Perplexity"],
    ["mail.google.com", "", null],
    ["", "?utm_source=google&utm_medium=cpc", null],
    ["claude.ai", "", "Claude"],
    ["", "", null],
  ]) {
    env.document.referrer = domain ? "https://" + domain + "/" : "";
    env.window.location.href = "https://www.bisolutions.group/about" + query;
    env.calls.length = 0;
    const analytics = loadModule(analyticsSource, env);
    analytics.syncSearchAttribution();
    analytics.trackEvent("contact_form_submit");
    const lead = env.calls.at(-1)[2];
    assert.equal(lead.referral_source ?? null, expected, domain);
    if (!expected) {
      assert.equal(env.calls.length, 1);
      assert.equal(lead.landing_path, "/about");
    } else {
      const regular = expected === "Google Search" || expected === "Bing";
      assert.equal(env.calls[0][1], regular ? "search_referral" : "ai_search_referral");
      assert.equal(lead.referral_channel, regular ? "web_search" : "ai_search");
      assert.equal(lead.ai_source, regular ? undefined : expected);
    }
  }
});

test("reload and blocked session storage cannot replay a referral or interrupt contact measurement", () => {
  const env = environment("www.bisolutions.group", undefined, true);
  env.document.referrer = "https://chatgpt.com/";
  loadModule(analyticsSource, env).syncSearchAttribution();
  env.window.performance = { getEntriesByType: () => [{ type: "reload" }] };
  const reloaded = loadModule(analyticsSource, env);
  reloaded.syncSearchAttribution();
  reloaded.trackEvent("contact_form_submit");
  assert.equal(env.calls.length, 2);
  assert.equal(env.calls[1][2].referral_source, "ChatGPT");
  delete env.window.performance;
  Object.defineProperty(env.window, "sessionStorage", { get() { throw new Error("blocked"); } });
  const restricted = loadModule(analyticsSource, env);
  restricted.syncSearchAttribution();
  restricted.trackEvent("contact_form_submit");
  assert.equal(env.calls.at(-1)[1], "contact_form_submit");
  assert.equal(env.calls.at(-1)[2].referral_source, undefined);
});

test("both production domains retain independent analytics and advertising consent", () => {
  for (const hostname of productionHosts) {
    for (const consent of [null, { analytics: false, ads: false }, { analytics: true, ads: false }, { analytics: false, ads: true }, { analytics: true, ads: true }]) {
      const env = environment(hostname, consent);
      const analytics = loadModule(analyticsSource, env);
      analytics.initializeMeasurement();
      analytics.trackEvent("nav_click", { destination: "/services" });
      analytics.trackLeadConversion("test-inquiry");
      const queue = normalize((env.window.dataLayer ?? []).map((entry) => Array.from(entry)));
      const configs = queue.filter((entry) => entry[0] === "config").map((entry) => entry[1]);
      assert.equal(configs.includes("G-M1276CBX6M"), consent?.analytics === true);
      assert.equal(configs.includes("AW-18432612818"), consent?.ads === true);
      assert.equal(queue.some((entry) => entry[1] === "nav_click"), consent?.analytics === true);
      const conversions = queue.filter((entry) => entry[1] === "conversion");
      assert.equal(conversions.length, consent?.ads === true ? 1 : 0);
      if (conversions.length) assert.equal(conversions[0][2].send_to, "AW-18432612818/QZdDCIrolO8cENKzrdVE");
      if (consent?.analytics) assert.equal(queue.find((entry) => entry[1] === "nav_click")[2].send_to, "G-M1276CBX6M");
      assert.equal(env.scripts.length, consent && (consent.analytics || consent.ads) ? 1 : 0);
      if (env.scripts.length) assert.deepEqual(queue[0], ["consent", "default", {
        analytics_storage: "denied", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied",
      }]);
    }
  }
});

test("confirmed enquiries keep search attribution and send the reference only to consented Ads", () => {
  for (const analyticsConsent of [false, true]) {
    for (const ads of [false, true]) {
      for (const details of [
        { form_name: "project", locale: "de", selected_need: "business-intelligence", next_step: "intro_call", entry_point: "hero" },
        { form_name: "restaurant", locale: "el", landing_page: "online-paraggelies" },
      ]) {
        const env = environment("www.bisolutions.group", { analytics: analyticsConsent, ads }, true);
        env.document.referrer = "https://perplexity.ai/";
        const analytics = loadModule(analyticsSource, env);
        analytics.syncSearchAttribution();
        analytics.trackEvent("contact_form_attempt");
        analytics.trackEvent("contact_form_error", { reason: "submission" });
        assert.ok(!env.calls.some(([, name]) => name === "generate_lead" || name === "conversion"));

        analytics.trackConfirmedEnquiry("internal-reference", details);
        analytics.trackConfirmedEnquiry("internal-reference", details);
        const leads = env.calls.filter(([, name]) => name === "generate_lead");
        const conversions = env.calls.filter(([, name]) => name === "conversion");
        assert.equal(leads.length, Number(analyticsConsent));
        assert.equal(conversions.length, Number(ads));
        if (ads) {
          assert.equal(conversions[0][2].transaction_id, "internal-reference");
          assert.doesNotMatch(JSON.stringify(conversions), /Perplexity|form_name|intro_call/);
        }
        const ga = env.calls.filter(([, name]) => name !== "conversion");
        assert.doesNotMatch(JSON.stringify(ga), /internal-reference/);
        if (analyticsConsent) {
          assert.equal(ga.length, 5);
          assert.equal(ga[3][1], details.form_name === "project" ? "contact_form_submit" : "restaurant_form_submit");
          assert.equal(ga.every(([, , fields]) => fields.referral_source === "Perplexity"), true);
          assert.equal(leads[0][2].form_name, details.form_name);
          assert.equal(leads[0][2].service_family, details.form_name === "project" ? "business-intelligence" : "web-app");
          assert.equal(leads[0][2].send_to, "G-M1276CBX6M");
        } else {
          assert.equal(ga.length, 0);
        }
      }
    }
  }
});

test("internal navigation, proof and direct labels cannot become GA4 acquisition parameters", () => {
  const env = environment("www.bisolutions.group", undefined, true);
  const analytics = loadModule(analyticsSource, env);
  for (const source of ["homepage", "direct", "github"]) {
    analytics.trackEvent("contact_click", {
      source, campaign: "internal", medium: "link", campaign_source: source,
      utm_source: source, gclid: "private", placement: "header",
      target: "/start-a-project?source=homepage&context=hero",
    });
    assert.deepEqual(normalize(env.calls.at(-1)[2]), {
      placement: "header", target: "/start-a-project", locale: "en", send_to: "G-M1276CBX6M",
    });
  }
  analytics.trackEvent("proof_source_click", { proof_source: "github" });
  assert.equal(env.calls.at(-1)[2].proof_source, "github");
  analytics.trackEvent("homepage_service_click", { target: "/de/services/web-development-seo" });
  assert.equal(env.calls.at(-1)[2].service_family, "web-app");
  analytics.trackEvent("hero_intent_submit", { need: "career-mentorship" });
  assert.equal(env.calls.at(-1)[2].service_family, "team-enablement");
});

test("late opt-in uses one original page view with real campaign data and separates click consent", () => {
  for (const [analyticsAllowed, ads] of [[true, true], [true, false], [false, true], [false, false]]) {
    const env = environment("www.bisolutions.group", null);
    env.window.performance = { getEntriesByType: () => [{
      type: "navigate",
      name: env.window.location.origin + "/el/services/data-strategy-cloud?utm_source=google&utm_medium=cpc&utm_campaign=cloud&gclid=click123&email=private@example.com",
    }] };
    env.window.location.href = env.window.location.origin + "/el/start-a-project?source=homepage&context=final";
    const analytics = loadModule(analyticsSource, env);
    analytics.initializeMeasurement();
    analytics.syncSearchAttribution();
    assert.equal(env.window.dataLayer, undefined);
    assert.equal(env.session.size, 0);
    analytics.saveMeasurementConsent({ analytics: analyticsAllowed, ads });
    analytics.initializeMeasurement();
    analytics.syncSearchAttribution();
    analytics.initializeMeasurement();
    const queue = (env.window.dataLayer ?? []).map((args) => Array.from(args));
    const views = queue.filter(([, name]) => name === "page_view");
    assert.equal(views.length, Number(analyticsAllowed));
    assert.equal(JSON.stringify(queue).includes("click123"), ads);
    assert.doesNotMatch(JSON.stringify(queue), /private|source=homepage|context=final/);
    if (analyticsAllowed) {
      assert.equal(queue.find(([, name]) => name === "G-M1276CBX6M")[2].send_page_view, false);
      const landing = new URL(views[0][2].page_location);
      assert.equal(landing.pathname, "/el/services/data-strategy-cloud");
      assert.equal(landing.searchParams.get("utm_campaign"), "cloud");
      assert.equal(landing.searchParams.get("gclid"), ads ? "click123" : null);
    }
    const details = analytics.inquiryAttribution();
    assert.equal(details.utm_campaign, analyticsAllowed ? "cloud" : undefined);
    assert.equal(details.click_type, analyticsAllowed && ads ? "gclid" : undefined);
    assert.doesNotMatch(JSON.stringify([...env.session.values(), details]), /click123|private/);
    if (analyticsAllowed && ads) {
      analytics.saveMeasurementConsent({ analytics: true, ads: false });
      analytics.syncSearchAttribution();
      assert.equal(analytics.inquiryAttribution().utm_campaign, "cloud");
      assert.equal(analytics.inquiryAttribution().click_type, undefined);
      assert.doesNotMatch(JSON.stringify([...env.session.values()]), /gclid/);
    }
    analytics.saveMeasurementConsent({ analytics: false, ads: false });
    analytics.syncSearchAttribution();
    assert.equal(env.session.size, 0);
    assert.deepEqual(normalize(analytics.inquiryAttribution()), {});
  }
});

test("no-referrer same-tab navigation preserves consented attribution until expiry or a new arrival", () => {
  const env = environment("www.bisolutions.group", undefined, true);
  const origin = env.window.location.origin;
  env.window.location.href = origin + "/el/about?utm_source=chatgpt.com";
  const first = loadModule(analyticsSource, env);
  first.syncSearchAttribution();
  first.rememberContactNavigation("https://external.test/contact");
  assert.equal(env.session.size, 1);
  first.rememberContactNavigation(origin + "/el/services/training-mentorship?secret=ignored");
  assert.doesNotMatch(JSON.stringify([...env.session.values()]), /ignored/);
  env.window.location.href = origin + "/el/services/training-mentorship";
  const second = loadModule(analyticsSource, env);
  second.syncSearchAttribution();
  second.trackEvent("contact_click");
  assert.equal(env.calls.at(-1)[2].referral_source, "ChatGPT");
  assert.equal(env.calls.at(-1)[2].landing_path, "/el/about");
  assert.equal(env.calls.at(-1)[2].service_family, "team-enablement");
  assert.equal(env.calls.filter(([, name]) => name === "ai_search_referral").length, 1);

  second.rememberContactNavigation("/start-a-project");
  env.window.location.href = origin + "/start-a-project?utm_source=newsletter&utm_medium=email";
  const campaign = loadModule(analyticsSource, env);
  campaign.syncSearchAttribution();
  assert.equal(campaign.inquiryAttribution().utm_source, "newsletter");
  assert.equal(campaign.inquiryAttribution().referral_source, undefined);
  env.document.referrer = "https://github.com/company/repo";
  env.window.location.href = origin + "/about";
  const github = loadModule(analyticsSource, env);
  github.syncSearchAttribution();
  github.trackEvent("contact_click");
  assert.equal(env.calls.at(-1)[2].referral_source, "GitHub");
  assert.equal(env.calls.at(-1)[2].referral_channel, "referral");
  assert.equal(env.calls.at(-1)[2].source, undefined);
  for (const [key, value] of env.session) env.session.set(key, JSON.stringify({ ...JSON.parse(value), expiresAt: 1 }));
  assert.deepEqual(normalize(github.inquiryAttribution()), {});
});

test("a static service CTA can carry a fresh matching click across a page that never hydrated", () => {
  const form = "/de/start-a-project?source=service-detail&service=training-mentorship&need=team-enablement";
  for (const [markerPath, destination, expected, expired] of [
    ["/de/services/training-mentorship", form, "chatgpt.com"],
    ["/de/services/ai-automation", form, undefined],
    ["/services/training-mentorship", form, undefined],
    ["/de/services/training-mentorship", form.replace("service-detail", "homepage"), undefined],
    ["/de/services/training-mentorship", form + "&utm_source=other", "other"],
    ["/de/services/training-mentorship", form, undefined, true],
    [null, form, undefined],
  ]) {
    const env = environment("www.bisolutions.group", undefined, true);
    const origin = env.window.location.origin;
    env.window.location.href = origin + "/de/?utm_source=chatgpt.com";
    const home = loadModule(analyticsSource, env);
    home.syncSearchAttribution();
    if (markerPath) home.rememberContactNavigation(origin + markerPath);
    if (expired) env.session.set("bi-lead-navigation", JSON.stringify({ path: markerPath, expiresAt: 1 }));
    env.window.location.href = origin + destination;
    const project = loadModule(analyticsSource, env);
    project.syncSearchAttribution();
    assert.equal(project.inquiryAttribution().utm_source, expected, markerPath + " -> " + destination);
    assert.equal(env.session.has("bi-lead-navigation"), false);
  }
});

test("advanced mode starts with denied storage and sends no inquiry reference before ad consent", () => {
  const buildEnv = { VITE_GOOGLE_CONSENT_MODE_ADVANCED: "true" };
  for (const hostname of [...productionHosts, ...otherHosts]) {
    const env = environment(hostname, null);
    env.window.location.href = env.window.location.origin + "/el/services/data-strategy-cloud";
    const analytics = loadModule(analyticsSource, env, buildEnv);
    analytics.initializeMeasurement();
    analytics.trackLeadConversion("internal-reference");
    if (!productionHosts.includes(hostname)) {
      assert.deepEqual(env.scripts, [], hostname);
      assert.equal(env.window.dataLayer, undefined, hostname);
      continue;
    }
    const queue = normalize(env.window.dataLayer.map((entry) => Array.from(entry)));
    assert.equal(env.scripts.length, 1);
    assert.deepEqual(queue[0], ["consent", "default", {
      analytics_storage: "denied", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied", wait_for_update: 500,
    }]);
    const pageView = queue.find((entry) => entry[1] === "page_view");
    assert.equal("service_family" in pageView[2], false);
    assert.equal("locale" in pageView[2], false);
    const conversion = queue.find((entry) => entry[1] === "conversion");
    assert.ok(conversion);
    assert.equal("transaction_id" in conversion[2], false);
  }
});

test("a broken tag cannot prevent cookie and referral removal on withdrawal", () => {
  const env = environment("www.bisolutions.group", undefined, true);
  env.document.referrer = "https://chatgpt.com/";
  env.document.cookie = "_ga=mock";
  const analytics = loadModule(analyticsSource, env);
  analytics.syncSearchAttribution();
  assert.equal(analytics.inquiryAttribution().referral_source, "ChatGPT");
  env.window.gtag = () => { throw new Error("Tag blocked"); };
  const denied = { analytics: false, ads: false };
  analytics.saveMeasurementConsent(denied);
  analytics.applyMeasurementConsent(denied);
  analytics.syncSearchAttribution();
  assert.deepEqual(normalize(analytics.inquiryAttribution()), {});
  assert.equal(env.session.size, 0);
  assert.match(env.document.cookie, /Max-Age=0/);
  assert.deepEqual(env.calls.at(-1), ["reload"]);
});

test("production withdrawal still sends denied consent, removes cookies and reloads", () => {
  const env = environment("www.bisolutions.group", undefined, true);
  env.document.cookie = "_ga=test; _gcl_aw=test";
  loadModule(analyticsSource, env).applyMeasurementConsent({ analytics: false, ads: false });
  assert.deepEqual(normalize(env.calls[0]), ["consent", "update", {
    analytics_storage: "denied", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied",
  }]);
  assert.match(env.document.cookie, /Max-Age=0/);
  assert.deepEqual(env.calls.at(-1), ["reload"]);
});

test("Quantus loads its BI tag only on the production BI domains", () => {
  assert.ok(quantusBootstrap);
  assert.equal(/<script[^>]+src=["']https:\/\/www\.googletagmanager\.com/.test(quantusHtml), false);
  for (const hostname of [...productionHosts, ...otherHosts]) {
    const env = environment(hostname);
    vm.runInNewContext(quantusBootstrap, { window: env.window, document: env.document });
    assert.equal(env.scripts.length, productionHosts.includes(hostname) ? 1 : 0, hostname);
    if (env.scripts.length) {
      assert.equal(env.scripts[0].src, "https://www.googletagmanager.com/gtag/js?id=G-M1276CBX6M");
      assert.equal(env.window.dataLayer[1][1], "G-M1276CBX6M");
    } else assert.equal(env.window.dataLayer, undefined, hostname);
  }
});

test("Quantus preserves local page titles but emits route views only on BI production", () => {
  for (const hostname of [...productionHosts, ...otherHosts]) {
    const env = environment(hostname, undefined, true);
    loadModule(quantusTrackingSource, env).useWorkspacePageTracking({ view: "watchlist", path: "/quantus/workspace/watchlist" });
    assert.equal(env.document.title, "Quantus Watchlist | BI Solutions Group");
    assert.equal(env.calls.length, productionHosts.includes(hostname) ? 1 : 0, hostname);
    if (env.calls.length) assert.deepEqual(normalize(env.calls[0]), ["config", "G-M1276CBX6M", {
      page_path: "/quantus/workspace/watchlist", page_title: "Quantus Watchlist | BI Solutions Group",
    }]);
  }
});
