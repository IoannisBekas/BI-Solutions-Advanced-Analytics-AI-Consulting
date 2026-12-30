import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import Database from "better-sqlite3";
import { articleGuides } from "../apps/client/src/components/blog/articleGuides";
import { caseLinks } from "../apps/client/src/data/caseLinks";
import { decisionSheets } from "../apps/client/src/data/decisionSheets";
import { fieldCases } from "../apps/client/src/data/fieldCases";
import { serviceProof } from "../apps/client/src/data/serviceProof";
import { servicesForLocale } from "../apps/client/src/data/serviceNavigation";
import { LOCALES, pathForLocale } from "../apps/client/src/i18n/config";
import { serviceFamilyFor } from "../apps/client/src/lib/leadAttribution";
import { resolveProjectNeed } from "../apps/client/src/lib/projectIntent";

const read = (file: string) => readFileSync("dist/public/" + file, "utf8");
const base = read("index.html").match(/<script\b[^>]*type="module"[^>]*src="([^"]*)\/assets\//)?.[1] ?? "";
const page = (path: string) => read(path.slice(1) + "/index.html");
const readme = readFileSync("README.md", "utf8");

test("each service has a distinct, sourced reference and the same three independent review options", () => {
  assert.deepEqual(servicesForLocale("en").slice(1).map(item => item.name), [
    "Business Intelligence & Analytics", "AI Consulting & Automation", "Data Strategy & Cloud",
    "Web & Search Visibility", "Content Operations & Digital Products", "Training & Mentorship",
  ]);
  assert.deepEqual(Object.keys(serviceProof).sort(), caseLinks.map(item => item.service).sort());
  for (const locale of LOCALES) {
    const local = (path: string) => base + pathForLocale(path, locale);
    const html = page(pathForLocale("/reviews", locale));
    const verification = html.match(/<a\b[^>]*data-techbehemoths-verification[^>]*>/g) ?? [];
    assert.equal(verification.length, 1);
    assert.ok(verification[0].includes('href="https://techbehemoths.com/company/bi-solutions-group"'));
    assert.doesNotMatch(verification[0], /nofollow/i);
    const cards = [...html.matchAll(/<article\b[^>]* id="([^"]+)"[^>]*>([\s\S]*?)<\/article>/g)];
    assert.deepEqual(cards.map(match => match[1]), caseLinks.map(item => item.service));
    assert.doesNotMatch(html, /"@type":"(?:Review|AggregateRating)"/i);
    const prompts = new Set<string>();
    for (const [, service, body] of cards) {
      const proof = serviceProof[service];
      const prompt = proof.copy[locale].reviewPrompt;
      prompts.add(prompt);
      assert.ok(body.includes(prompt.replaceAll("&", "&amp;").replaceAll("'", "&#x27;")));
      assert.ok(body.includes(`href="${local("/services/" + service)}"`));
      const detail = page(pathForLocale("/services/" + service, locale));
      assert.ok(detail.includes(`href="${local("/reviews")}#${service}"`));
      const links = [...body.matchAll(/data-review-directory="([^"]+)"/g)];
      assert.deepEqual(links.map(match => match[1]), ["Clutch", "Sortlist", "TechBehemoths"]);
      for (const target of [
        "https://review.clutch.co/review/?provider_id=2757779",
        "https://www.sortlist.com/agency/bi-solutions-group/review",
        "https://techbehemoths.com/company/review/submit/bi-solutions-group",
      ]) assert.ok(body.includes(`href="${target}"`));
      if (proof.evidenceHref.startsWith("https://")) assert.ok(body.includes(`href="${proof.evidenceHref}"`));
    }
    assert.equal(prompts.size, 6);
    assert.ok(html.includes(`href="${local("/projects/e-synergo")}"`));
    const synergo = page(pathForLocale("/projects/e-synergo", locale));
    for (const path of ["services/", "contact/"]) assert.ok(synergo.includes(`href="https://e-synergo.gr/${path}"`));
    assert.ok(synergo.includes(`href="${local("/reviews")}#web-development-seo"`));
  }
});

test("the public SQLite example reproduces the survey worksheet and the alternative answer", () => {
  const db = new Database(":memory:");
  try {
    const example = readFileSync("docs/survey-reconciliation/reconcile.sql", "utf8");
    const counts = (query: string) => db.prepare(query).raw().get();
    assert.deepEqual(counts(example), [10, 9, 1, 9, 1, 8, 6, 75]);
    assert.deepEqual(counts(example.replace("'Z', 'yes'", "'Z', 'no'")), [10, 9, 1, 9, 1, 8, 5, 62.5]);
    assert.deepEqual(counts(example.replace(/, '(?:yes|no)'\)/g, ", NULL)")), [10, 9, 1, 9, 1, 0, 0, null]);
  } finally {
    db.close();
  }
});

test("the public resource collection covers all six services once", () => {
  assert.deepEqual(caseLinks.map(item => "/services/" + item.service), servicesForLocale("en").slice(1).map(item => item.href));
  assert.deepEqual(Object.keys(decisionSheets).sort(), caseLinks.map(item => item.service).sort());
  assert.deepEqual(fieldCases.map(item => item.slug), caseLinks.slice(1).map(item => item.slug));
  assert.equal(new Set(caseLinks.map(item => item.slug)).size, 6);
  assert.equal(fieldCases.filter(item => item.kind === "review").length, 3);
  assert.equal(fieldCases.filter(item => item.kind === "internal").length, 2);
});

for (const { service, slug, need } of caseLinks) {
  test(slug + " is discoverable before JavaScript, with a cited source, working file and correct enquiry", () => {
    const study = fieldCases.find(item => item.slug === slug);
    const guide = Object.entries(articleGuides).find(([, item]) => item.application?.href === "/services/" + service + "#buyer-question");
    assert.ok(guide);
    assert.ok(resolveProjectNeed(need));
    assert.ok(readme.includes("](https://www.bisolutions.group/services/" + service + ")"));
    assert.ok(readme.includes("https://www.bisolutions.group/case-studies/" + slug + "#worksheet"));
    for (const locale of LOCALES) {
      const local = (path: string) => pathForLocale(path, locale);
      const route = local("/case-studies/" + slug);
      const html = page(route);
      const family = serviceFamilyFor(service);
      assert.ok(family);
      assert.equal(serviceFamilyFor(route + "#worksheet"), family);
      assert.equal(serviceFamilyFor(need), family);
      for (const entry of [local("/blog/" + guide[0]), local("/services/" + service)]) {
        const source = page(entry);
        assert.ok(source.includes(`href="${base}${route}"`), entry);
        assert.ok(source.includes(`href="${base}${route}#worksheet"`), entry);
      }
      assert.ok(html.includes('id="worksheet"'));
      assert.ok(html.includes(`href="${base}/worksheets/${service}-${locale}.csv"`));
      assert.ok(html.includes(`need=${need}&amp;source=case-study&amp;service=${service}&amp;context=${slug}`));
      assert.ok(html.includes(`href="${base}${local("/services/" + service)}"`));
      if (study) {
        assert.equal(study.service, service);
        const url = study.source.startsWith("/") ? base + (locale === "el" ? local(study.source) : study.source) : study.source;
        assert.ok(html.includes(`href="${url}"`), url);
        assert.ok(html.includes(`href="${base}${local(study.guide)}"`));
        assert.ok(html.includes(study.copy[locale].limit.replaceAll("&", "&amp;").replaceAll("'", "&#x27;")));
      }
    }
  });
}

test("each homepage presents a tool-agnostic BI and AI agency and links to the full portfolio", () => {
  for (const locale of LOCALES) {
    const local = (path: string) => base + pathForLocale(path, locale);
    const home = read(pathForLocale("/", locale).slice(1) + "index.html");
    const hero = home.match(/<section class="cinematic-hero"[^>]*>([\s\S]*?)<\/section>/)?.[1];
    assert.ok(hero, locale);
    assert.doesNotMatch(hero, /Power BI|Excel|Dataverse/i);
    assert.match(hero, /intelligence|ευφυΐα/i);
    assert.match(hero, /\b(AI|KI)\b/);
    assert.ok(hero.includes('href="' + local("/projects") + '"'), locale);
    assert.ok(home.includes('href="' + local("/services") + '#business-intelligence-semantic-modeling"'), locale);
    const catalogue = page(pathForLocale("/services", locale));
    assert.ok(catalogue.includes('id="business-intelligence-semantic-modeling"'));
    const intro = catalogue.match(/<div class="services-hero [^>]+>([\s\S]*?)<\/section>/)?.[1];
    assert.ok(intro, locale);
    assert.doesNotMatch(intro, /power[- ]bi|dataverse/i);
    for (const href of ["/services#business-intelligence-semantic-modeling", "/services/data-strategy-cloud", "/services/ai-automation"]) {
      assert.ok(intro.includes('href="' + local(href) + '"'), locale + " " + href);
    }
    const head = home.split("</head>")[0];
    assert.match(head, /<title>[^<]*(?:AI|KI)[^<]*\| BI Solutions Group<\/title>/);
    assert.doesNotMatch(head, /<(?:title>|meta [^>]*(?:description|title)[^>]*content=")[^<">]*Power BI/i);
  }
});
