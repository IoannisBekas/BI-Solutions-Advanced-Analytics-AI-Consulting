import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { LOCALES, pathForLocale, type Locale } from "../i18n/config";
import { resolveProjectNeed } from "../lib/projectIntent";
import { aiCapabilityPages, servicePillarPages } from "../lib/servicePages";
import { getServiceDetailBySlug, serviceDetails } from "./serviceDetails";
import { fieldCases } from "./fieldCases";
import { serviceExamples, serviceShortcuts } from "./serviceExamples";
import { serviceGuides } from "./serviceGuides";
import { servicesForLocale } from "./serviceNavigation";

const xml = readFileSync(new URL("../../public/sitemap.xml", import.meta.url), "utf8");
const indexed = new Set([...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(([, url]) => new URL(url).pathname));

test("each service detail uses a valid enquiry category and links to listed pages in the intended language", () => {
  for (const service of serviceDetails) {
    assert.ok(resolveProjectNeed(service.need), service.slug);
    for (const locale of service.translatedLocales ?? LOCALES) {
      const detail = getServiceDetailBySlug(service.slug, locale);
      assert.ok(detail);
      assert.ok(indexed.has(pathForLocale(detail.path, locale)), detail.path);
      const links: ({ href: string; language?: Locale } | undefined)[] = [
        ...detail.resources, detail.relatedService, detail.caseStudy, detail.demonstration, detail.decision,
        ...detail.deliverables.map((item) => item.example),
      ];
      for (const link of links) {
        if (!link) continue;
        const path = pathForLocale(link.href.split("#")[0], link.language ?? locale);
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

test("buyer headings and shortcuts are localized and lead to published services or examples", () => {
  const headings = new Set<string>();
  const specialists = serviceDetails.filter(item => item.translatedLocales?.length === 1);
  for (const service of serviceDetails) {
    for (const locale of service.translatedLocales ?? LOCALES) {
      const detail = getServiceDetailBySlug(service.slug, locale);
      assert.ok(detail?.heading.trim(), service.slug);
      assert.ok(!headings.has(detail.heading), detail.heading);
      headings.add(detail.heading);
      const shortcuts = serviceShortcuts(locale)[service.slug];
      assert.ok(shortcuts?.length, service.slug);
      for (const { href, label } of shortcuts) {
        assert.ok(label.trim(), href);
        if (href.startsWith("#")) continue;
        const path = pathForLocale(href.split("#")[0], locale);
        assert.ok(indexed.has(path), path);
      }
      if (locale === "en") {
        for (const item of specialists.filter(item => item.relatedService.href === service.path)) {
          assert.ok(shortcuts.some(link => link.href === item.path), item.path);
        }
      }
    }
  }
  assert.equal(serviceExamples["web-development-seo"].href, "/projects/e-synergo");
});

test("each service points to relevant live examples without adding locale prefixes to standalone tools", () => {
  for (const locale of LOCALES) {
    const local = (path: string) => pathForLocale(path, locale);
    const expected = {
      "power-bi-consulting": ["/power-bi-solutions/workspace/"],
      "ai-automation": ["/power-bi-solutions/workspace/"],
      "data-strategy-cloud": ["/bnb-companies/", local("/projects/opendoor-telemetry")],
      "web-development-seo": [local("/projects/stavros-flamouridis"), local("/case-studies/multilingual-enquiry-journey")],
      "content-operations-digital-products": [locale === "de" ? "/resources/ai-prompt-packs" : local("/resources/ai-prompt-packs")],
      "training-mentorship": [local("/case-studies/data-analysis-mentoring")],
    };
    for (const [slug, targets] of Object.entries(expected)) {
      const detail = getServiceDetailBySlug(slug, locale);
      assert.ok(detail);
      const paths = new Set<string>();
      for (const example of [detail.decision, ...detail.deliverables.map((item) => item.example)]) {
        if (!example) continue;
        assert.ok(example.label.trim());
        paths.add(pathForLocale(example.href, example.language ?? locale));
      }
      const study = fieldCases.find((item) => item.service === slug);
      if (study) paths.add(local("/case-studies/" + study.slug));
      for (const target of targets) assert.ok(paths.has(target), `${locale}/${slug} needs ${target}`);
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

test("all six services have distinct, localized buyer questions and compact search previews", () => {
  const featuredQuestions = new Set<string>();
  const previews = new Set<string>();

  for (const { href } of servicesForLocale("en").slice(1)) {
    const english = serviceDetails.find((item) => item.path === href);
    assert.ok(english, href);
    for (const locale of LOCALES) {
      const detail = getServiceDetailBySlug(english.slug, locale);
      assert.ok(detail);
      const path = pathForLocale(href, locale);
      assert.ok(detail.seoTitle.trim() && detail.seoTitle.length <= 60, path);
      assert.ok(detail.description.length >= 50 && detail.description.length <= 160, path);
      assert.ok(!previews.has(detail.description), path);
      previews.add(detail.description);

      const [featured] = detail.questions;
      assert.ok(featured?.answer.trim(), path);
      assert.ok(featured.question.endsWith(locale === "el" ? ";" : "?"), path);
      assert.ok(!featuredQuestions.has(featured.question), path);
      featuredQuestions.add(featured.question);

      const questions = [detail.fees, ...detail.questions];
      if (detail.decision) questions.push(detail.decision);
      assert.equal(new Set(questions.map((item) => item.question)).size, questions.length, path);
      for (const item of questions) {
        assert.ok(item.question.trim() && item.answer.trim(), path);
      }
      if (locale !== "en") {
        assert.notEqual(featured.answer, english.questions[0].answer, path);
        assert.notEqual(detail.introduction, english.introduction, path);
        assert.notEqual(detail.fees.answer, english.fees.answer, path);
      }
    }
  }
  assert.equal(featuredQuestions.size, 6 * LOCALES.length);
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
