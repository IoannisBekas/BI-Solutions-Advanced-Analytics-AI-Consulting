import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { LOCALES, pathForLocale } from "../i18n/config";
import { resolveProjectNeed } from "../lib/projectIntent";
import { aiCapabilityPages, servicePillarPages } from "../lib/servicePages";
import { getServiceDetailBySlug, serviceDetails } from "./serviceDetails";
import { serviceGuides } from "./serviceGuides";

const xml = readFileSync(new URL("../../public/sitemap.xml", import.meta.url), "utf8");
const indexed = new Set([...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(([, url]) => new URL(url).pathname));

test("each service detail uses a valid enquiry category and links to indexed pages in its own language", () => {
  for (const service of serviceDetails) {
    assert.ok(resolveProjectNeed(service.need), service.slug);
    for (const locale of service.translatedLocales ?? LOCALES) {
      const detail = getServiceDetailBySlug(service.slug, locale);
      assert.ok(detail);
      assert.ok(indexed.has(pathForLocale(detail.path, locale)), detail.path);
      const links = [...detail.resources, detail.relatedService, detail.caseStudy, detail.demonstration];
      for (const link of links) {
        if (!link) continue;
        const path = pathForLocale(link.href, locale);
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
