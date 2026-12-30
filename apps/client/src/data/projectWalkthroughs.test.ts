import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { LOCALES, pathForLocale } from "@/i18n/config";
import { findStudy } from "./engineering";
import { portfolioProjects, projectCategory } from "./portfolio";
import { projectEnquiry } from "./projectTopics";
import { projectWalkthrough } from "./projectWalkthroughs";

const xml = readFileSync(new URL("../../public/sitemap.xml", import.meta.url), "utf8");
const listed = new Set([...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(([, url]) => new URL(url).pathname));
const examples = [
  "accounting-website-template",
  "bark-n-groom",
  "boutique-pilates-wellness",
  "everywatch-market-dashboard",
  "return-lab",
];

test("each project walkthrough has distinct native copy and a relevant additional link for every locale", () => {
  const headings = new Set<string>();
  const explanations = new Set<string>();
  for (const slug of examples) {
    const project = portfolioProjects.find((item) => item.slug === slug);
    assert.ok(project, slug);
    assert.equal(findStudy(slug), undefined);
    const { service, guide } = projectEnquiry(project);
    for (const locale of LOCALES) {
      const copy = projectWalkthrough(slug, locale);
      assert.ok(copy, slug + " " + locale);
      for (const text of Object.values(copy)) assert.ok(text.trim());
      assert.notEqual(copy.example, projectCategory(project).description[locale]);
      assert.notEqual(copy.example, project.summary[locale]);
      headings.add(copy.heading);
      explanations.add(copy.example);
      assert.ok(![service, guide.href, "/projects/" + slug].includes(copy.href));
      assert.ok(listed.has(pathForLocale(copy.href, locale)), locale + " " + copy.href);
    }
  }
  assert.equal(headings.size, examples.length * LOCALES.length);
  assert.equal(explanations.size, headings.size);
});

test("dedicated case studies keep their own layout and copy", () => {
  assert.equal(findStudy("opendoor-telemetry")?.path, "/projects/opendoor-telemetry");
  for (const locale of LOCALES) {
    assert.equal(projectWalkthrough("opendoor-telemetry", locale), undefined);
    assert.equal(projectWalkthrough("e-synergo", locale), undefined);
  }
});
