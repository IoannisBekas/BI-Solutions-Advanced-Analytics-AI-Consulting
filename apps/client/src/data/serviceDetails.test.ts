import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { LOCALES, pathForLocale } from "../i18n/config";
import { resolveProjectNeed } from "../lib/projectIntent";
import { aiCapabilityPages, servicePillarPages } from "../lib/servicePages";
import { getServiceDetailBySlug, serviceDetails } from "./serviceDetails";
import { serviceGuides } from "./serviceGuides";
import { servicesForLocale } from "./serviceNavigation";

const xml = readFileSync(new URL("../../public/sitemap.xml", import.meta.url), "utf8");
const indexed = new Set([...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(([, url]) => new URL(url).pathname));

test("each service detail uses a valid enquiry category and links to indexed pages in its own language", () => {
  for (const service of serviceDetails) {
    assert.ok(resolveProjectNeed(service.need), service.slug);
    for (const locale of service.translatedLocales ?? LOCALES) {
      const detail = getServiceDetailBySlug(service.slug, locale);
      assert.ok(detail);
      assert.ok(indexed.has(pathForLocale(detail.path, locale)), detail.path);
      const links = [...detail.resources, detail.relatedService, detail.caseStudy, detail.demonstration, detail.decision];
      for (const link of links) {
        if (!link) continue;
        const path = pathForLocale(link.href.split("#")[0], locale);
        assert.ok(indexed.has(path), `${service.slug} links to an unlisted page: ${path}`);
      }
      if (locale !== "en") {
        assert.notEqual(detail.fees.question, service.fees.question);
        assert.notEqual(detail.enquiry.action, service.enquiry.action);
        assert.notEqual(detail.fitHeading, service.fitHeading);
      }
    }
  }
});

test("six main service links lead to distinct, localized project guidance and enquiry choices", () => {
  const catalogue = new Set([...servicePillarPages, ...aiCapabilityPages].map(({ path }) => path));
  for (const locale of LOCALES) {
    const links = servicesForLocale(locale).slice(1);
    assert.equal(new Set(links.map(({ href }) => href)).size, 6);
    const titles = new Set<string>();
    for (const { href } of links) {
      assert.ok(catalogue.has(href), href);
      const english = serviceDetails.find((item) => item.path === href);
      assert.ok(english?.decision, href);
      const detail = getServiceDetailBySlug(english.slug, locale);
      assert.ok(detail?.decision, href);
      assert.ok(!detail.translatedLocales || detail.translatedLocales.includes(locale), href);
      assert.ok(detail.decision.answer.trim() && detail.decision.label.trim(), href);
      assert.ok(detail.questions.length > 0 && detail.deliverables.length > 0, href);
      titles.add(detail.seoTitle);
      if (locale !== "en") {
        assert.notEqual(detail.decision.question, english.decision.question);
        assert.notEqual(detail.decision.answer, english.decision.answer);
        assert.notEqual(detail.description, english.description);
      }
      if (detail.need === "team-enablement") {
        assert.ok(detail.mentorshipAction && detail.mentorshipAction !== detail.enquiry.action);
        assert.equal(detail.decision.href, "/services#mentorship-reviews");
      }
    }
    assert.equal(titles.size, 6);
  }
});

test("catalogue guides belong to a real section and use indexed destinations in every locale", () => {
  const sections = new Set([...servicePillarPages, ...aiCapabilityPages].map((page) => page.slug));
  for (const [slug, guide] of Object.entries(serviceGuides)) {
    assert.ok(sections.has(slug), slug);
    for (const locale of LOCALES) {
      const path = pathForLocale(guide.href, locale);
      assert.ok(guide.label[locale].trim());
      assert.ok(indexed.has(path), path);
    }
  }
});
