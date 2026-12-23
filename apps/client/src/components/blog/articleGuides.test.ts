import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { LOCALES } from "@/i18n/config";
import { servicesForLocale } from "@/data/serviceNavigation";
import { aiCapabilityPages, servicePillarPages } from "@/lib/servicePages";
import { articleGuides, articleServices } from "./articleGuides";
import { searchableArticle } from "./articleSearch";
import { matchesSearch, searchTerms } from "@/lib/search";

test("each published article has localized answers, two relevant onward links and a valid service", () => {
  const { routes }: { routes: { path: string; locales: string[] }[] } = JSON.parse(
    readFileSync(new URL("../../../../../shared/search-routes.json", import.meta.url), "utf8"),
  );
  const pages = new Map(routes.map(({ path, locales }) => [path, locales]));
  const published = routes.filter(({ path }) => path.startsWith("/blog/")).map(({ path }) => path.slice(6));
  assert.deepEqual(Object.keys(articleGuides).sort(), published.sort());
  const anchors = new Set([...servicePillarPages, ...aiCapabilityPages].map(({ slug }) => slug));
  const linked = new Set<string>();
  const examples = new Set<string>();
  for (const [slug, guide] of Object.entries(articleGuides)) {
    assert.equal(new Set([slug, ...guide.related]).size, 3, slug);
    const [page, anchor] = articleServices[guide.service].href.split("#");
    if (anchor) assert(anchors.has(anchor), anchor);
    if (guide.specialist) assert(pages.get(guide.specialist.href)?.includes("en"), guide.specialist.href);
    for (const locale of LOCALES) {
      assert(guide[locale].length >= 50, slug);
      assert(pages.get(page)?.includes(locale), page);
      if (guide.example) assert(pages.get(guide.example.href)?.includes(locale), guide.example.href);
      if (guide.application) {
        const [service, fragment] = guide.application.href.split("#");
        assert(pages.get(service)?.includes(locale), guide.application.href);
        assert.equal(fragment, "buyer-question");
        assert(guide.application[locale].trim().length > 10);
        examples.add(service);
      }
      if (guide.practice) {
        assert(guide.practice.question[locale].length > 15, slug);
        assert(guide.practice.answer[locale].length > 100, slug);
      }
      for (const target of guide.related) {
        assert(pages.get("/blog/" + target)?.includes(locale), target);
        linked.add(target);
      }
    }
  }
  assert.deepEqual([...linked].sort(), published, "Every guide should have an incoming related-article link");
  assert.deepEqual(examples, new Set(servicesForLocale("en").slice(1).map(link => link.href)));
});

test("article search combines fields, headings and FAQ answers and handles localized terms", () => {
  const words = searchableArticle({
    title: "Power BI", category: "Reporting", tags: ["KPI"], excerpt: "Explain totals",
    content: "## Filters\n\n**How do I test?** Compare source records.",
  }, "en");
  assert(matchesSearch(words, searchTerms("PowerBI filters KPI")));
  assert(matchesSearch(words, searchTerms("test records")));
  assert(!matchesSearch(words, searchTerms("AI")));
  assert(matchesSearch(searchTerms("Δείκτες Πωλήσεων"), searchTerms("δεικτεσ")));
  assert(matchesSearch(searchTerms("Maßnahmen"), searchTerms("Massnahmen")));
});
