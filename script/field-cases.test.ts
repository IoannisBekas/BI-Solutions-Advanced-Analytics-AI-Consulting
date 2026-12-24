import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import Database from "better-sqlite3";
import { articleGuides } from "../apps/client/src/components/blog/articleGuides";
import { caseLinks } from "../apps/client/src/data/caseLinks";
import { decisionSheets } from "../apps/client/src/data/decisionSheets";
import { fieldCases } from "../apps/client/src/data/fieldCases";
import { servicesForLocale } from "../apps/client/src/data/serviceNavigation";
import { LOCALES, pathForLocale } from "../apps/client/src/i18n/config";
import { serviceFamilyFor } from "../apps/client/src/lib/leadAttribution";
import { resolveProjectNeed } from "../apps/client/src/lib/projectIntent";

const read = (file: string) => readFileSync("dist/public/" + file, "utf8");
const base = read("index.html").match(/<script\b[^>]*type="module"[^>]*src="([^"]*)\/assets\//)?.[1] ?? "";
const page = (path: string) => read(path.slice(1) + "/index.html");
const readme = readFileSync("README.md", "utf8");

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
