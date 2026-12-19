import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { LOCALES, pathForLocale } from "@/i18n/config";
import { resolveProjectNeed } from "@/lib/projectIntent";
import { portfolioProjects } from "./portfolio";
import { caseStudyGuides, projectEnquiry, projectTopic, relatedProjects } from "./projectTopics";
import { servicesForLocale } from "./serviceNavigation";

const xml = readFileSync(new URL("../../public/sitemap.xml", import.meta.url), "utf8");
const listed = new Set([...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(([, url]) => new URL(url).pathname));

test("every project can be reached from a related detail in its own category", () => {
  const incoming = new Set<string>();
  for (const project of portfolioProjects) {
    const related = relatedProjects(project);
    assert.equal(new Set(related.map(({ slug }) => slug)).size, related.length);
    for (const item of related) {
      assert.notEqual(item.slug, project.slug);
      assert.equal(item.category, project.category);
      incoming.add(item.slug);
    }
  }
  assert.deepEqual(incoming, new Set(portfolioProjects.map(({ slug }) => slug)));
});

test("portfolio examples lead to valid enquiries, localized services and published guides", () => {
  for (const locale of LOCALES) {
    const services = servicesForLocale(locale);
    for (const project of portfolioProjects) {
      const { href, need, service, guide } = projectEnquiry(project);
      const query = new URL(href, "https://www.bisolutions.group").searchParams;
      assert.equal(resolveProjectNeed(query.get("need"))?.value, need);
      assert.equal(query.get("context"), project.slug);
      assert(projectTopic(project, locale), project.slug);
      assert(services.find(({ href }) => href === service)?.name, service);
      assert(listed.has(pathForLocale(service, locale)), service);
      assert(guide[locale] && listed.has(pathForLocale(guide.href, locale)), guide.href);
    }
    for (const [slug, guide] of Object.entries(caseStudyGuides)) {
      assert(listed.has(pathForLocale(`/case-studies/${slug}`, locale)), slug);
      assert(guide[locale] && listed.has(pathForLocale(guide.href, locale)), guide.href);
    }
  }
});
