const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");
const liveBaseline = require("./fixtures/search-routes-live-2026-10-22.json");
const { inventory, canonicalRoutes, buildSitemap, assertSitemapCoverage, publicRedirects, redirectDocument } = require("./sitemap.cjs");
const engineeringAdditions = [
  "/projects/category/ai-engineering",
  "/projects/category/forward-deployed-engineering",
  "/projects/category/data-engineering",
  "/projects/climate-evidence-engine",
  "/projects/quantus-ai-research",
  "/projects/mathimatikos",
  "/projects/betterprompt",
  "/projects/ai-early-warning-systems",
  "/projects/humanitarian-intelligence",
  "/projects/power-bi-ai-assistant",
];

test("public migration aliases target existing pages and never replace the hidden URLs", () => {
  const canonical = new Set(canonicalRoutes().map((route) => route.path));
  const hidden = new Set(["/bnb-companies/", "/btc-companies/", "/sol-companies/", "/us/ai-automation", "/us/power-bi-consulting"]);
  const productWorkspaces = new Set(["/quantus/workspace/", "/bonusaki/demo/"]);
  assert.equal(new Set(publicRedirects.map(({ from }) => from)).size, publicRedirects.length);
  for (const { from, to } of publicRedirects) {
    assert.ok(canonical.has(to) || productWorkspaces.has(to), to);
    assert.ok(!canonical.has(from), from);
    assert.ok(!hidden.has(from), from);
    assert.ok(!hidden.has(to), to);
  }
});

test("static migration pages preserve query strings, fragments and deployment base paths", () => {
  for (const base of ["/", "/BI-Solutions/"]) {
    for (const { to } of publicRedirects) {
      const html = redirectDocument(to, base);
      assert.ok(html.includes(`rel="canonical" href="${inventory.origin}${to}"`));
      assert.match(html, /name="robots" content="noindex,follow"/);
      let destination;
      vm.runInNewContext(html.match(/<script>([\s\S]*?)<\/script>/)[1], {
        window: { location: {
          search: "?source=old%2Blink&tag=one&tag=two", hash: "#details",
          replace(value) { destination = value; },
        } },
      });
      assert.equal(destination, `${base.replace(/\/$/, "")}${to}?source=old%2Blink&tag=one&tag=two#details`);
    }
  }
});

test("the committed sitemap matches the maintained inventory and preserves the live baseline", () => {
  const sitemap = fs.readFileSync(path.join(__dirname, "../apps/client/public/sitemap.xml"), "utf8");
  assert.doesNotThrow(() => assertSitemapCoverage(sitemap));
  assert.equal(sitemap.replace(/\r\n/g, "\n"), buildSitemap());
});

test("the release adds the approved service, restaurant, client case and portfolio pages to the live URL set", () => {
  const baseline = new Set(liveBaseline.paths);
  const additions = canonicalRoutes().map((route) => route.path).filter((route) => !baseline.has(route));
  const projects = require("../shared/portfolio-projects.json");
  const categories = [...new Set(projects.map((project) => project.category))];
  const projectPaths = [
    "/projects",
    ...engineeringAdditions,
    ...categories.map((category) => `/projects/category/${category}`),
    ...projects.map((project) => `/projects/${project.slug}`),
  ];
  const portfolioAdditions = projectPaths.flatMap((projectPath) => [projectPath, `/el${projectPath}`, `/de${projectPath}`]);
  assert.deepEqual(additions.sort(), [
    "/power-bi-solutions/workspace/",
    "/reviews", "/el/reviews", "/de/reviews",
    "/case-studies/risenfire-workforce-reporting",
    "/el/case-studies/risenfire-workforce-reporting",
    "/de/case-studies/risenfire-workforce-reporting",
    ...["accounting-firm-automation", "survey-data-reporting", "multilingual-enquiry-journey", "ai-learning-products", "data-analysis-mentoring"]
      .flatMap(slug => ["", "/el", "/de"].map(prefix => `${prefix}/case-studies/${slug}`)),
    "/el/online-paraggelies",
    "/services/ai-automation",
    "/el/services/ai-automation",
    "/de/services/ai-automation",
    "/services/power-bi-consulting",
    "/el/services/power-bi-consulting",
    "/de/services/power-bi-consulting",
    ...["data-strategy-cloud", "web-development-seo", "content-operations-digital-products", "training-mentorship"]
      .flatMap(slug => ["", "/el", "/de"].map(prefix => `${prefix}/services/${slug}`)),
    "/services/power-bi-performance-audit",
    "/services/dataverse-power-bi-reporting",
    "/services/microsoft-fabric-migration",
    "/services/ai-document-processing",
    "/ca/power-bi-consulting",
    "/tools",
    "/el/tools",
    "/de/tools",
    ...portfolioAdditions,
  ].sort());
});

test("dropping a translated URL from XML fails coverage", () => {
  const sitemap = buildSitemap().replace(/  <url>\n    <loc>https:\/\/www\.bisolutions\.group\/el\/about<\/loc>[\s\S]*?<\/url>\n/, "");
  assert.throws(() => assertSitemapCoverage(sitemap), /Missing: https:\/\/www\.bisolutions\.group\/el\/about/);
});

test("removing live routes from both inventory and regenerated XML still fails", () => {
  for (const path of ["/about", "/us/power-bi-consulting", "/btc-companies/"]) {
    const changed = structuredClone(inventory);
    changed.routes = changed.routes.filter((route) => route.path !== path);
    assert.throws(() => assertSitemapCoverage(buildSitemap(changed), changed), /Previously live route .* disappeared/);
  }
});

test("duplicate sitemap URLs and duplicate inventory routes fail", () => {
  const duplicateXml = buildSitemap().replace("</urlset>", `<url><loc>${inventory.origin}/about</loc></url></urlset>`);
  assert.throws(() => assertSitemapCoverage(duplicateXml), /Duplicate URLs/);
  const changed = structuredClone(inventory);
  changed.routes.push(changed.routes[0]);
  assert.throws(() => assertSitemapCoverage(buildSitemap(changed), changed), /Duplicate routes/);
});

test("engineering studies, categories and related services have reciprocal, prerendered translations", () => {
  const routes = canonicalRoutes();
  for (const path of [
    ...engineeringAdditions,
    "/projects",
    "/projects/category/web-apps-dashboards",
    "/projects/opendoor-telemetry",
    "/projects/subscription-bizops-dashboard",
    "/case-studies/risenfire-workforce-reporting",
    "/services/power-bi-consulting",
    "/services/ai-automation",
    "/services/data-strategy-cloud",
  ]) {
    const focused = routes.filter((route) => route.path.endsWith(path));
    assert.deepEqual(focused.map((route) => route.path), [path, `/el${path}`, `/de${path}`]);
    for (const route of focused) {
      assert.equal(route.render, "react", route.path);
      assert.ok(route.lastmod >= "2026-12-29", route.path);
      assert.deepEqual(route.alternates, [
        { hreflang: "en", href: `${inventory.origin}${path}` },
        { hreflang: "el-GR", href: `${inventory.origin}/el${path}` },
        { hreflang: "de-DE", href: `${inventory.origin}/de${path}` },
        { hreflang: "x-default", href: `${inventory.origin}${path}` },
      ]);
    }
  }
});

test("US and specialist service pages retain their own English canonical URLs", () => {
  const routes = canonicalRoutes();
  for (const path of [
    "/us/power-bi-consulting", "/us/ai-automation",
    "/services/power-bi-performance-audit", "/services/dataverse-power-bi-reporting",
    "/services/microsoft-fabric-migration", "/services/ai-document-processing",
  ]) {
    const versions = routes.filter((route) => route.path.endsWith(path));
    assert.deepEqual(versions.map((route) => route.path), [path]);
    assert.equal(versions[0].locale, "en");
  }
});

test("the unified restaurant page has one Greek canonical URL and no indexed legacy alias", () => {
  const routes = canonicalRoutes();
  const entries = routes.filter((route) => route.path.endsWith("/online-paraggelies"));
  assert.deepEqual(entries.map((route) => route.path), ["/el/online-paraggelies"]);
  assert.deepEqual(entries[0].alternates, []);
  assert.equal(entries[0].render, "react");
  assert.equal(routes.some((route) => route.path.endsWith("/meiosi-kostous-delivery")), false);
});

test("translated pages have reciprocal alternates and prompt packs retain only their real languages", () => {
  const routes = canonicalRoutes();
  for (const route of routes.filter((entry) => entry.path.endsWith("/about"))) {
    assert.deepEqual(route.alternates, [
      { hreflang: "en", href: `${inventory.origin}/about` },
      { hreflang: "el-GR", href: `${inventory.origin}/el/about` },
      { hreflang: "de-DE", href: `${inventory.origin}/de/about` },
      { hreflang: "x-default", href: `${inventory.origin}/about` },
    ]);
  }
  const packs = routes.filter((route) => route.path.endsWith("/resources/ai-prompt-packs"));
  assert.deepEqual(packs.map((route) => route.locale), ["en", "el"]);
});

test("Windows line endings are accepted but missing language alternates are rejected", () => {
  assert.doesNotThrow(() => assertSitemapCoverage(buildSitemap().replace(/\n/g, "\r\n")));
  const changed = buildSitemap().replace(/    <xhtml:link rel="alternate" hreflang="el-GR"[^>]+\/>\n/, "");
  assert.throws(() => assertSitemapCoverage(changed), /Sitemap alternates or metadata differ/);
});

test("all production treasury trackers remain standalone pages without invented locales", () => {
  const routes = canonicalRoutes();
  for (const ticker of ["bnb", "sol", "btc"]) {
    const tracker = routes.filter((route) => route.path.endsWith(`/${ticker}-companies/`));
    assert.equal(tracker.length, 1);
    assert.equal(tracker[0].render, "static");
    assert.equal(tracker[0].locale, "en");
    assert.deepEqual(tracker[0].alternates, []);
  }
});
