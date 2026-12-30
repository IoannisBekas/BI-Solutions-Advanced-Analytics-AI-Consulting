import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Router } from "wouter";
import { portfolioProjects } from "@/data/portfolio";
import { LOCALES, localePrefix, pathForLocale } from "@/i18n/config";
import { matchesSearch, searchTerms } from "@/lib/search";
import { WebAppComparison, webAppExamples } from "./WebAppComparison";

const xml = readFileSync(new URL("../../../public/sitemap.xml", import.meta.url), "utf8");
const listed = new Set([...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(([, url]) => new URL(url).pathname));
const category = "web-apps-dashboards";
const slugs = portfolioProjects.filter(p => p.category === category).map(p => p.slug);

test("the web app comparison renders localized direct links for all four projects and their engineering category", () => {
  assert.deepEqual(Object.keys(webAppExamples), slugs);
  const headings = new Set<string>();
  for (const locale of LOCALES) {
    const ssrPath = pathForLocale("/projects/category/" + category, locale);
    const html = renderToStaticMarkup(createElement(
      Router, { base: localePrefix(locale), ssrPath },
      createElement(WebAppComparison, { locale, headingId: "category-" + category }),
    ));
    const heading = html.match(/<h2[^>]+id="category-web-apps-dashboards">([^<]+)<\/h2>/)?.[1];
    assert.ok(heading);
    headings.add(heading);
    const anchors = [...html.matchAll(/href="([^"]+)"/g)].map(match => match[1]);
    const paths = [...slugs, "category/data-engineering"].map(slug => pathForLocale("/projects/" + slug, locale));
    assert.deepEqual(anchors, paths);
    for (const href of paths) assert.ok(listed.has(href), href);
    for (const example of Object.values(webAppExamples)) assert.ok(html.includes(example[locale]));
  }
  assert.equal(headings.size, LOCALES.length);
});

test("comparison copy connects the data sources and assumptions to the right examples", () => {
  for (const locale of LOCALES) {
    for (const [slug, query] of [
      ["everywatch-market-dashboard", "300"],
      ["opendoor-telemetry", "SEC Redfin"],
      ["subscription-bizops-dashboard", "GPU"],
    ]) {
      const matches = slugs.filter(s => matchesSearch(searchTerms(webAppExamples[s][locale]), searchTerms(query)));
      assert.deepEqual(matches, [slug]);
    }
  }
});
