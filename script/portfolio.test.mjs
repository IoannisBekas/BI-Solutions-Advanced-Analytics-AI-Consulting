import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";

const root = process.cwd();
const read = (file) => fs.readFileSync(path.join(root, file), "utf8");
const projects = JSON.parse(read("shared/portfolio-projects.json"));
const manifest = JSON.parse(
  read("apps/client/public/assets/projects/manifest.json"),
);
const inventory = JSON.parse(read("shared/search-routes.json"));
const caseStudySlugs = [
  "risenfire-workforce-reporting",
  "accounting-firm-automation",
  "survey-data-reporting",
  "multilingual-enquiry-journey",
  "ai-learning-products",
  "data-analysis-mentoring",
  "unicef-audit-compliance",
  "iaea-scientific-analysis",
  "ifc-talent-strategy",
];
const engineeringCategories = {
  "ai-engineering": [
    "/projects/climate-evidence-engine",
    "/projects/quantus-ai-research",
    "/projects/mathimatikos",
    "/projects/betterprompt",
    "/projects/ai-early-warning-systems",
  ],
  "forward-deployed-engineering": [
    "/projects/humanitarian-intelligence",
    "/projects/power-bi-ai-assistant",
    "/case-studies/risenfire-workforce-reporting",
  ],
  "data-engineering": [
    "/projects/opendoor-telemetry",
    "/projects/subscription-bizops-dashboard",
  ],
};
const engineeringStudies = Object.values(engineeringCategories).flat();
const engineeringProjects = engineeringStudies.filter((route) => route.startsWith("/projects/"));
const canonicalOrigin = "https://www.bisolutions.group";
const moduleScript = read("dist/public/index.html").match(
  /<script\b[^>]*\btype="module"[^>]*\bsrc="([^"]+)"/,
)?.[1];
assert.ok(moduleScript, "the production entrypoint must be present");
const buildBase = moduleScript.slice(0, moduleScript.indexOf("/assets/"));
const requestedUrls = [
  "https://e-synergo.gr/",
  "https://stavrosflamouridis.gr/",
  "https://boutique-pilates-wellness-studio.vercel.app/",
  ...[
    "Dental-Clinic-Website",
    "patty-gang",
    "kids-from-the-block",
    "meat-the-block",
    "kalamaki-club",
    "bubbletale",
    "bark-n-groom",
    "Barber",
    "Real-estate-Dubai",
    "Kalokairi-Boutique-Residence",
    "StudioKalliopiKoufonisia",
    "summer-sail",
    "gnv-hellas",
    "accounting-website-template",
    "margin-apparel",
    "Car",
    "niki-gigourtaki-coaching",
    "return-lab",
    "everywatch-market-dashboard",
    "opendoor-telemetry",
    "subscription-bizops-dashboard",
  ].map((slug) => `https://ioannisbekas.github.io/${slug}/`),
];
const localPath = (locale, route) =>
  `${locale === "en" ? "" : `/${locale}`}${route}`;
const caseStudyPath = (locale, slug) => {
  const route = `/case-studies/${slug}`;
  const available = inventory.routes.find(
    (item) => item.path === route,
  )?.locales;
  assert.ok(available?.includes(locale), `missing case-study route: ${locale}/${slug}`);
  return localPath(locale, route);
};
const htmlFor = (locale, route) =>
  read(`dist/public${localPath(locale, route)}/index.html`);
function mainContent(html, route) {
  const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1];
  assert.ok(main, route);
  return main;
}
const schemas = (html) =>
  [
    ...html.matchAll(
      /<script[^>]+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g,
    ),
  ].flatMap((match) => JSON.parse(match[1]));

test("all 24 requested URLs are represented once, with the existing PAROLI retained", () => {
  assert.equal(requestedUrls.length, 24);
  assert.equal(projects.length, 25);
  assert.equal(
    new Set(projects.map((project) => project.slug)).size,
    projects.length,
  );
  assert.equal(
    new Set(projects.map((project) => project.url)).size,
    projects.length,
  );
  for (const url of requestedUrls)
    assert.equal(
      projects.filter((project) => project.url === url).length,
      1,
      url,
    );
  assert.ok(
    projects.some(
      (project) => project.url === "https://ioannisbekas.github.io/paroli/",
    ),
  );
  assert.deepEqual(
    [...new Set(projects.map((project) => project.category))].sort(),
    [
      "corporate-commerce",
      "food-local-business",
      "health-wellness",
      "hospitality-real-estate",
      "web-apps-dashboards",
    ],
  );
});

test("all eight websites formerly featured on the homepage remain in the project directory", () => {
  const featuredUrls = [
    ...read("apps/client/src/data/websiteProjects.ts").matchAll(
      /href:\s*"([^"]+)"/g,
    ),
  ].map((match) => match[1]);
  assert.equal(featuredUrls.length, 8);
  const normalise = (href) => {
    const url = new URL(href);
    return `${url.origin}${url.pathname.replace(/\/$/, "")}`;
  };
  const urls = new Set(projects.map((project) => normalise(project.url)));
  for (const href of featuredUrls) assert.ok(urls.has(normalise(href)), href);
});

test("Projects leads with engineering work, then Risenfire and all existing case studies", () => {
  const routes = inventory.routes.filter((item) => item.path.startsWith("/case-studies/"));
  assert.deepEqual(routes.map((item) => item.path).sort(), caseStudySlugs.map((slug) => `/case-studies/${slug}`).sort());
  for (const locale of ["en", "el", "de"]) {
    const home = htmlFor(locale, "");
    assert.ok(!home.includes('id="case-studies"'));
    assert.ok(!home.includes('id="analytics-case-studies"'));
    const directory = htmlFor(locale, "/projects");
    const list = schemas(directory).find(
      (item) => item["@type"] === "ItemList",
    );
    const section = directory.match(/<section id="case-studies"[\s\S]*?<\/section>/)?.[0];
    assert.ok(section?.includes(`href="${buildBase}${localPath(locale, "/services")}"`), locale);
    const expected = caseStudySlugs.map((slug) => caseStudyPath(locale, slug));
    assert.deepEqual(
      [...section.matchAll(/<article\b[^>]*>\s*<a href="([^"]+)"/g)].map((match) => match[1]),
      expected.map((route) => buildBase + route),
    );
    const covers = [...section.matchAll(/<img\b[^>]*>/g)].map(([image]) => image);
    assert.equal(covers.length, caseStudySlugs.length, locale);
    caseStudySlugs.forEach((slug, index) => {
      const file = "/assets/case-studies/" + slug + ".svg";
      assert.ok(covers[index].includes('src="' + buildBase + file + '"'), file);
      assert.match(covers[index], /loading="lazy"/);
      assert.ok(fs.statSync(path.join(root, "dist/public", file)).size < 8192, file);
    });
    const urls = list.itemListElement.map((item) => item.url);
    const caseStart = engineeringProjects.length;
    assert.deepEqual(
      new Set(urls.slice(0, caseStart)),
      new Set(engineeringProjects.map((route) => canonicalOrigin + localPath(locale, route))),
    );
    assert.deepEqual(
      urls.slice(caseStart, caseStart + expected.length),
      expected.map((route) => canonicalOrigin + route),
    );
    for (const slug of caseStudySlugs) {
      const route = caseStudyPath(locale, slug);
      const detail = read(`dist/public${route}/index.html`);
      assert.ok(
        detail.includes(`href="${buildBase}${localPath(locale, "/projects#case-studies")}"`),
        `missing return to Projects: ${route}`,
      );
    }
  }
});

test("Power BI consulting and the Risenfire case study link to one another in each language", () => {
  for (const locale of ["en", "el", "de"]) {
    const servicePath = localPath(locale, "/services/power-bi-consulting");
    const casePath = caseStudyPath(locale, "risenfire-workforce-reporting");
    const serviceHtml = read(`dist/public${servicePath}/index.html`);
    const caseHtml = read(`dist/public${casePath}/index.html`);
    assert.ok(serviceHtml.includes(`href="${buildBase}${casePath}"`), servicePath);
    assert.ok(caseHtml.includes(`href="${buildBase}${servicePath}"`), casePath);
    const service = schemas(serviceHtml).find((item) => item["@type"] === "Service");
    const study = schemas(caseHtml).find((item) => item["@type"] === "CreativeWork");
    assert.equal(service["@id"], `${canonicalOrigin}${servicePath}#service`);
    assert.ok(study.about.some((item) => item["@id"] === service["@id"]), casePath);
    // Cite the external post without representing this case study as a discussion forum.
    assert.match(study.isBasedOn, /^https:\/\/www\.linkedin\.com\/posts\//);
    assert.ok(caseHtml.includes('href="' + study.isBasedOn + '"'), casePath);
    assert.doesNotMatch(caseHtml, /"@type":"(?:SocialMediaPosting|DiscussionForumPosting)"/);
  }
});

test("commercial links connect sourced examples to relevant regional and specialist offers", () => {
  const capacity = "/case-studies/risenfire-workforce-reporting";
  const accounting = "/case-studies/accounting-firm-automation";
  const assistant = "/projects/power-bi-ai-assistant";
  const usBi = "/us/power-bi-consulting";
  const usAi = "/us/ai-automation";
  const dataverse = "/services/dataverse-power-bi-reporting";
  const audit = "/services/power-bi-performance-audit";
  const invoice = "/services/ai-document-processing";
  const expectLinks = (locale, route, targets) => {
    const main = mainContent(htmlFor(locale, route), route);
    for (const target of targets) {
      const href = buildBase + localPath(locale, target);
      assert.ok(main.includes('href="' + href + '"'), localPath(locale, route) + " needs " + href);
      const [path, anchor] = target.split("#");
      if (anchor) assert.ok(htmlFor(locale, path).includes('id="' + anchor + '"'), href);
    }
  };

  for (const locale of ["en", "el", "de"]) {
    const regional = locale === "en" ? [usBi, usAi] : [];
    expectLinks(locale, "/projects", [capacity, assistant, ...regional]);
    expectLinks(locale, "/about", [capacity, "/services/power-bi-consulting", ...regional]);
    expectLinks(locale, "/reviews", [accounting, capacity, ...regional]);
    if (locale !== "en") {
      expectLinks(locale, accounting, ["/services/ai-automation#invoice-check"]);
      for (const project of [capacity, assistant]) {
        expectLinks(locale, project, ["/services/power-bi-consulting#first-dashboard"]);
      }
    }
  }
  expectLinks("en", capacity, [dataverse, usBi]);
  expectLinks("en", assistant, [audit, usBi]);
  expectLinks("en", accounting, [invoice, usAi]);
  expectLinks("en", usBi, [capacity, dataverse, audit + "#sample-review"]);
  expectLinks("en", usAi, [accounting, invoice + "#invoice-check"]);
  expectLinks("en", "/ca/power-bi-consulting", [capacity, dataverse]);
});

test("service pages and their public examples link to each other in the delivered HTML", () => {
  function linksFrom(route) {
    const file = route.replace(/\/$/, "");
    const html = read('dist/public' + file + '/index.html');
    const main = mainContent(html, route);
    const links = new Set();
    for (const [, href] of main.matchAll(/<a\b[^>]*\shref="([^"]+)"/g)) {
      const url = new URL(href, canonicalOrigin + buildBase + route);
      if (url.origin !== canonicalOrigin) continue;
      const path = buildBase && url.pathname.startsWith(buildBase + "/")
        ? url.pathname.slice(buildBase.length) : url.pathname;
      links.add(path);
    }
    return links;
  }

  for (const locale of ["en", "el", "de"]) {
    const local = path => localPath(locale, path);
    for (const [service, example, exampleLocale = locale] of [
      ["power-bi-consulting", "/power-bi-solutions/workspace/", "en"],
      ["ai-automation", "/power-bi-solutions/workspace/", "en"],
      ["data-strategy-cloud", "/bnb-companies/", "en"],
      ["data-strategy-cloud", "/projects/opendoor-telemetry"],
      ["web-development-seo", "/projects/stavros-flamouridis"],
      ["web-development-seo", "/case-studies/multilingual-enquiry-journey"],
      ["content-operations-digital-products", "/resources/ai-prompt-packs", locale === "de" ? "en" : locale],
      ["training-mentorship", "/case-studies/data-analysis-mentoring"],
    ]) {
      const servicePath = local("/services/" + service);
      const projectPath = localPath(exampleLocale, example);
      const returnPath = localPath(exampleLocale, "/services/" + service);
      assert.ok(linksFrom(servicePath).has(projectPath), servicePath + " needs " + projectPath);
      assert.ok(linksFrom(projectPath).has(returnPath), projectPath + " needs " + returnPath);
    }
  }
});

test("each project has verified real screenshots and three complete content languages", () => {
  for (const project of projects) {
    const entry = manifest.find((item) => item.slug === project.slug);
    assert.equal(entry?.httpStatus, 200, project.slug);
    assert.equal(entry.sourceUrl, project.url);
    assert.equal(entry.assets.length, 3);
    for (const asset of entry.assets) {
      const bytes = fs.readFileSync(
        path.join(root, "apps/client/public/assets/projects", asset.file),
      );
      assert.equal(bytes.subarray(0, 4).toString(), "RIFF");
      assert.equal(bytes.subarray(8, 12).toString(), "WEBP");
      assert.ok(bytes.length < 250000, `${asset.file} should stay lightweight`);
    }
    for (const locale of ["en", "el", "de"]) {
      assert.ok(
        project.summary[locale].length > 70,
        `${project.slug}: ${locale}`,
      );
      assert.equal(project.features[locale].length, 3);
      if (locale !== "en")
        assert.notEqual(project.summary[locale], project.summary.en);
    }
  }
});

test("the complete directory is crawlable without JavaScript in each language", () => {
  for (const locale of ["en", "el", "de"]) {
    const html = htmlFor(locale, "/projects");
    const list = schemas(html).find((schema) => schema["@type"] === "ItemList");
    const paths = new Set([
      ...engineeringProjects,
      ...caseStudySlugs.map((slug) => `/case-studies/${slug}`),
      ...projects.map((project) => `/projects/${project.slug}`),
    ]);
    assert.equal(paths.size, 41);
    assert.equal(list.numberOfItems, paths.size);
    assert.equal(list.itemListElement.length, paths.size);
    const urls = new Set(list.itemListElement.map((item) => item.url));
    const main = mainContent(html, localPath(locale, "/projects"));
    for (const entry of paths) {
      const route = localPath(locale, entry);
      assert.ok(main.includes(`href="${buildBase}${route}"`), `missing directory link: ${route}`);
      assert.ok(urls.has(canonicalOrigin + route), `missing ItemList entry: ${route}`);
    }
    const categoryLinks = [
      ...Object.keys(engineeringCategories),
      ...new Set(projects.map((project) => project.category)),
    ];
    for (const category of categoryLinks)
      assert.ok(
        html.includes(
          `href="${buildBase}${localPath(locale, `/projects/category/${category}`)}"`,
        ),
      );
  }
});

test("engineering categories link to all ten studies once per language", () => {
  assert.equal(new Set(engineeringStudies).size, 10);
  for (const locale of ["en", "el", "de"]) {
    for (const [category, studies] of Object.entries(engineeringCategories)) {
      const route = `/projects/category/${category}`;
      const html = htmlFor(locale, route);
      const main = mainContent(html, localPath(locale, route));
      const list = schemas(html).find((item) => item["@type"] === "ItemList");
      assert.equal(list?.numberOfItems, studies.length, localPath(locale, route));
      assert.equal(list.itemListElement.length, studies.length);
      const urls = new Set(list.itemListElement.map((item) => item.url));
      for (const study of studies) {
        const entry = localPath(locale, study);
        assert.ok(urls.has(canonicalOrigin + entry), `missing in ${category}: ${entry}`);
        assert.ok(main.includes(`href="${buildBase}${entry}"`), entry);
      }
    }
  }
});

test("each engineering page delivers a localized article, project and breadcrumb in the initial HTML", () => {
  for (const route of engineeringStudies) {
    const descriptions = new Set();
    for (const locale of ["en", "el", "de"]) {
      const html = htmlFor(locale, route);
      const url = canonicalOrigin + localPath(locale, route);
      const directory = localPath(locale, "/projects");
      const data = schemas(html);
      const article = data.find((item) => item["@type"] === "Article");
      const work = data.find((item) => item["@type"] === "CreativeWork");
      for (const schema of [article, work]) {
        assert.equal(schema?.url, url, url);
        assert.equal(schema.inLanguage?.split("-")[0], locale, url);
        assert.ok(schema.description?.trim().length > 70, url);
      }
      assert.equal(article.author?.name, "Ioannis Bekas", url);
      descriptions.add(article.description);
      const crumbs = data.find((item) => item["@type"] === "BreadcrumbList")?.itemListElement;
      assert.ok(crumbs?.some((crumb) => crumb.item === canonicalOrigin + directory), url);
      assert.equal(crumbs.at(-1).item, url);
      const main = mainContent(html, url);
      assert.equal((html.match(/<h1\b/g) || []).length, 1, url);
      assert.doesNotMatch(html, /content="noindex/, url);
      assert.ok(main.includes(`href="${buildBase}${directory}"`), `missing link to Projects: ${url}`);
      const words = main.replace(/<[^>]*>/g, " ").trim().split(/\s+/);
      assert.ok(words.length >= 200, `short article: ${url} (${words.length} words)`);
    }
    assert.equal(descriptions.size, 3, `missing translation: ${route}`);
  }
});

test("every project detail is prerendered, uses the submitted live URL and has discoverable metadata", () => {
  for (const project of projects)
    for (const locale of ["en", "el", "de"]) {
      const route = `/projects/${project.slug}`;
      assert.ok(
        inventory.routes.some(
          (item) => item.path === route && item.locales.includes(locale),
        ),
      );
      const html = htmlFor(locale, route);
      const schema = schemas(html).find(
        (item) => item["@type"] === "CreativeWork",
      );
      assert.equal(schema.workExample.url, project.url);
      assert.equal(schema.url, `${canonicalOrigin}${localPath(locale, route)}`);
      assert.ok(html.includes(`href="${project.url}"`));
      assert.ok(
        html.includes(
          `content="${canonicalOrigin}/assets/projects/${project.slug}/social.webp"`,
        ),
      );
      assert.ok(
        schemas(html).some((item) => item["@type"] === "BreadcrumbList"),
      );
      assert.equal((html.match(/<h1\b/g) || []).length, 1);
      assert.ok(!html.includes('content="noindex'));
      assert.ok(html.includes("srcSet=") || html.includes("srcset="));
    }
});

test("portfolio cards prioritize one cover and reference available thumbnails", () => {
  for (const locale of ["en", "el", "de"]) {
    const html = read("dist/public" + localPath(locale, "/projects") + "/index.html");
    const images = [...html.matchAll(/<div class="work-tile__art">(?:<picture\b[^>]*><source\b[^>]*>)?(<img\b[^>]+>)/g)].map(match => match[1]);
    assert.equal(images.length, engineeringProjects.length, locale);
    assert.equal(images.filter(img => /fetchpriority="high"/i.test(img)).length, 1, locale);
    assert.ok(images.slice(1).every(img => img.includes('loading="lazy"')), locale);
    for (const img of images) {
      const file = img.match(/src="[^"]*?(\/assets\/engineering\/[^"]+\.webp)"/)?.[1];
      if (!file) continue;
      assert.match(file, /-512\.webp$/);
      assert.ok(fs.statSync(path.join(root, "dist/public", file)).size > 0, file);
    }
  }
});

test("portfolio preloads match the first visible cover in each language", () => {
  for (const locale of ["en", "el", "de"]) {
    for (const route of ["/projects", "/case-studies/risenfire-workforce-reporting"]) {
      const html = htmlFor(locale, route);
      const head = html.split("</head>")[0];
      const preloads = head.match(/<link\b[^>]*\bas="image"[^>]+>/gi) ?? [];
      assert.equal(preloads.length, 1, localPath(locale, route));
      const [hint] = preloads;
      assert.match(hint, /rel="preload"/i);
      assert.match(hint, /fetchpriority="high"/i);
      assert.ok(head.indexOf(hint) < head.indexOf('rel="stylesheet"'));
      const href = hint.match(/href="([^"]+)"/)[1];
      assert.ok(href.startsWith(buildBase + "/assets/engineering/"), href);
      const file = path.join(root, "dist/public", href.slice(buildBase.length));
      assert.ok(fs.statSync(file).size < 32 * 1024, href + " exceeds the mobile cover budget");
      if (route === "/projects") {
        const first = html.match(/<div class="work-tile__art">(<img\b[^>]+>)/)?.[1];
        assert.ok(first?.includes('src="' + href + '"'), href);
      } else {
        const source = html.match(/<picture><source\b[^>]+>/)?.[0];
        // Attribute names are case-insensitive, but the Pages base path is not.
        assert.equal(source?.match(/\bsrcset="([^"]+)"/i)?.[1], href, href);
        assert.match(hint, /type="image\/avif"/);
        assert.match(source, /type="image\/avif"/);
        const media = hint.match(/media="([^"]+)"/)[1];
        assert.ok(source.includes('media="' + media + '"'));
        assert.doesNotMatch(html, /\bsrc="\/[^"]*data:image/);
      }
    }
  }
});
