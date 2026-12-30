import assert from "node:assert/strict";
import { test } from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Router } from "wouter";
import { disciplines, studies } from "@/data/engineering";
import { LOCALES, localePrefix, pathForLocale } from "@/i18n/config";
import { EngineeringComparison, engineeringChecks } from "./EngineeringComparison";

test("each engineering guide links to distinct worked examples in its own discipline and language", () => {
  const headings = new Set<string>();
  const links = new Set<string>();
  for (const locale of LOCALES) {
    for (const group of disciplines) {
      const ssrPath = pathForLocale("/projects/category/" + group.slug, locale);
      const members = studies.filter(study => study.group === group);
      const html = renderToStaticMarkup(createElement(
        Router, { base: localePrefix(locale), ssrPath },
        createElement(EngineeringComparison, { studies: members, locale }),
      ));
      const heading = html.match(/<h2[^>]+id="engineering-comparison">([^<]+)<\/h2>/)?.[1];
      assert.ok(heading);
      headings.add(heading);
      assert.doesNotMatch(html, /<article\b/);
      const anchors = [...html.matchAll(/href="([^"]+)"/g)].map(match => match[1]);
      const examples = members.filter(study => engineeringChecks[study.slug]);
      assert.ok(examples.length >= 2);
      assert.deepEqual(anchors, examples.map(study => pathForLocale(study.path, locale) + "#example"));
      for (const study of examples) {
        assert.ok(html.includes(study.copy[locale].example[0]));
        assert.ok(html.includes(engineeringChecks[study.slug]![locale]));
      }
      for (const href of anchors) links.add(href);
    }
  }
  assert.equal(headings.size, LOCALES.length * disciplines.length);
  assert.equal(links.size, LOCALES.length * Object.keys(engineeringChecks).length);
});
