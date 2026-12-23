import assert from "node:assert/strict";
import { test } from "node:test";
import { servicesForLocale } from "../data/serviceNavigation";
import { LOCALES, pathForLocale } from "../i18n/config";
import { projectBriefFor, projectNeedFromLink } from "./projectBrief";
import { heroNeedValues } from "./projectIntent";

test("the six service routes prefill distinct, localized guidance and examples", () => {
  const prompts = new Set<string>();
  const examples = new Set<string>();
  const families = new Set<string>();
  for (const locale of LOCALES) {
    for (const service of servicesForLocale(locale).slice(1)) {
      const path = pathForLocale(service.href, locale);
      const option = projectNeedFromLink(null, path, "");
      assert.ok(option, path);
      families.add(option.value);
      assert.equal(projectNeedFromLink(service.href.split("/").pop()!, "", "")?.value, option.value);
      const brief = projectBriefFor(option.value, locale);
      assert.ok(brief?.prompt.trim() && brief.example.trim(), path);
      prompts.add(brief.prompt);
      examples.add(brief.example);
    }
  }
  assert.deepEqual(families, new Set(heroNeedValues.filter((value) => !["career-mentorship", "not-sure"].includes(value))));
  assert.equal(prompts.size, 6 * LOCALES.length);
  assert.equal(examples.size, 6 * LOCALES.length);
});

test("explicit choices win and unknown query strings never become form guidance", () => {
  assert.equal(projectNeedFromLink("career-mentorship", "training-mentorship", "")?.value, "career-mentorship");
  assert.equal(projectNeedFromLink("not-sure", "ai-automation", "")?.value, "not-sure");
  assert.equal(projectNeedFromLink("unknown", "web-development-seo", "")?.value, "web-app");
  assert.equal(projectNeedFromLink(null, "", "demo")?.value, "product-walkthrough");
  assert.equal(projectNeedFromLink("private@example.com", "", ""), undefined);
  for (const locale of LOCALES) {
    assert.ok(projectBriefFor("career-mentorship", locale)?.prompt);
    assert.notEqual(projectBriefFor("career-mentorship", locale)?.prompt, projectBriefFor("team-enablement", locale)?.prompt);
    for (const fallback of ["", "not-sure", "product-walkthrough", "constructor", "__proto__"]) {
      assert.equal(projectBriefFor(fallback, locale), undefined);
    }
  }
});
