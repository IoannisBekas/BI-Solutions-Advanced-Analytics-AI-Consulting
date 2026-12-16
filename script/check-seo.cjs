const fs = require("node:fs");
const path = require("node:path");
const { inventory, assertSitemapCoverage } = require("./sitemap.cjs");

const workspaceRoot = path.resolve(__dirname, "..");
const publicSource = path.join(workspaceRoot, "apps", "client", "public");
const builtPublic = path.join(workspaceRoot, "dist", "public");
const siteOrigin = "https://www.bisolutions.group";

function fail(message) {
  throw new Error(message);
}

function read(filePath) {
  if (!fs.existsSync(filePath)) {
    fail(`Missing ${path.relative(workspaceRoot, filePath)}. Run npm run build first.`);
  }

  return fs.readFileSync(filePath, "utf8");
}

function extractAttributeTag(html, tagName, attributeName, attributeValue) {
  const tags = html.match(new RegExp(`<${tagName}\\b[^>]*>`, "gi")) || [];
  return tags.find((tag) =>
    new RegExp(`\\b${attributeName}=["']${attributeValue}["']`, "i").test(tag),
  );
}

function attribute(tag, name) {
  return tag?.match(new RegExp(`\\b${name}=(["'])(.*?)\\1`, "i"))?.[2] || "";
}

function visibleTextLength(html) {
  return html
    .replace(/<script\b[\s\S]*?<\/script>/gi, " ")
    .replace(/<style\b[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&[a-z0-9#]+;/gi, " ")
    .replace(/\s+/g, " ")
    .trim().length;
}

function readStructuredData(html) {
  const types = new Set();
  const organizationTypes = [];
  const scripts = html.matchAll(
    /<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi,
  );

  function collect(value) {
    if (Array.isArray(value)) {
      value.forEach(collect);
      return;
    }

    if (!value || typeof value !== "object") return;
    const type = value["@type"];
    if (type && value["@id"] === `${siteOrigin}/#organization`) organizationTypes.push(type);
    if (Array.isArray(type)) type.forEach((item) => types.add(item));
    else if (typeof type === "string") types.add(type);
    Object.values(value).forEach(collect);
  }

  for (const match of scripts) {
    try {
      collect(JSON.parse(match[1]));
    } catch (error) {
      fail(`Invalid JSON-LD: ${error.message}`);
    }
  }

  return { types, organizationTypes };
}

function expectedSchemaType(routePath) {
  if (routePath === "/") return "ProfessionalService";
  if (routePath === "/about") return "Person";
  if (routePath === "/services") return "Service";
  if (/^\/(?:services|us|ca)\//.test(routePath)) return "Service";
  if (routePath.startsWith("/blog/")) return "BlogPosting";
  if (routePath.startsWith("/case-studies/")) return "CreativeWork";
  if (routePath === "/projects" || routePath.startsWith("/projects/category/")) return "CollectionPage";
  if (routePath.startsWith("/projects/")) return "CreativeWork";
  return null;
}

function splitLocalizedPath(routePath) {
  const match = /^\/(el|de)(?=\/|$)/.exec(routePath);
  const pathWithoutLocale = match ? routePath.slice(match[0].length) || "/" : routePath;
  return { locale: match?.[1] || "en", path: pathWithoutLocale };
}

function localizedUrl(routePath, locale) {
  const prefix = locale === "en" ? "" : `/${locale}`;
  const suffix = routePath === "/" ? "/" : routePath;
  return `${siteOrigin}${prefix}${suffix}`;
}

const sitemap = read(path.join(publicSource, "sitemap.xml"));
assertSitemapCoverage(sitemap);
const sitemapEntries = [...sitemap.matchAll(/<url>([\s\S]*?)<\/url>/g)].map(
  (match) => ({
    block: match[1],
    loc: match[1].match(/<loc>([^<]+)<\/loc>/)?.[1]?.trim(),
  }),
);
for (const name of ["sitemap.xml", "robots.txt", "llms.txt"]) {
  const clean = (text) => text.replace(/\r\n/g, "\n");
  if (clean(read(path.join(builtPublic, name))) !== clean(read(path.join(publicSource, name)))) {
    fail("Built " + name + " differs from source. Rebuild before publishing.");
  }
}
const sitemapUrls = sitemapEntries.map((entry) => entry.loc).filter(Boolean);

if (sitemapUrls.length === 0) fail("The sitemap contains no URLs.");

const standaloneDashboards = new Set(["/bnb-companies", "/sol-companies", "/btc-companies"]);
const availableLocalesByPath = new Map(inventory.routes
  .filter((route) => route.render === "react")
  .map((route) => [route.path, route.locales]));
const localeGroups = new Map();
const expectedLinks = new Map();
for (const entry of sitemapEntries) {
  if (!entry.loc) fail("A sitemap entry is missing <loc>.");
  const url = new URL(entry.loc);
  const routePath = url.pathname === "/" ? "/" : url.pathname.replace(/\/$/, "");
  const { locale, path: basePath } = splitLocalizedPath(routePath);
  const group = localeGroups.get(basePath) ?? new Set();
  group.add(locale);
  localeGroups.set(basePath, group);

  if (standaloneDashboards.has(basePath)) {
    if (locale !== "en" || url.pathname !== `${basePath}/`) {
      fail(`${entry.loc} must use the standalone dashboard's trailing-slash URL.`);
    }
    if (entry.block.includes("<xhtml:link")) {
      fail(`${entry.loc} must not advertise unavailable localized dashboards.`);
    }
    continue;
  }

  const alternates = [...entry.block.matchAll(/<xhtml:link\b[^>]*>/g)].map(
    (match) => ({
      hreflang: attribute(match[0], "hreflang"),
      href: attribute(match[0], "href"),
    }),
  );
  const availableLocales = availableLocalesByPath.get(basePath) || [];
  if (!availableLocales.includes(locale)) fail(`${entry.loc} must use an available page language.`);
  const localeTags = { en: "en", el: "el-GR", de: "de-DE" };
  const expectedAlternates = new Map(availableLocales.length === 1 && availableLocales[0] !== "en" ? [] : [
    ...availableLocales.map((candidate) => [localeTags[candidate], localizedUrl(basePath, candidate)]),
    ["x-default", localizedUrl(basePath, "en")],
  ]);
  expectedLinks.set(entry.loc, expectedAlternates);
  if (alternates.length !== expectedAlternates.size) {
    fail(`${entry.loc} must have ${expectedAlternates.size} reciprocal hreflang entries.`);
  }
  for (const alternate of alternates) {
    if (expectedAlternates.get(alternate.hreflang) !== alternate.href) {
      fail(`${entry.loc} has an incorrect ${alternate.hreflang || "blank"} alternate.`);
    }
  }
}

for (const [basePath, locales] of localeGroups) {
  if (standaloneDashboards.has(basePath)) continue;
  const expectedLocales = availableLocalesByPath.get(basePath) || [];
  if (!expectedLocales.every((locale) => locales.has(locale))) {
    fail(`${basePath} is missing an English, Greek, or German sitemap URL.`);
  }
}

// Built images may include the GitHub Pages mount prefix in their public URLs.
const moduleScript = read(path.join(builtPublic, "index.html")).match(
  /<script\b[^>]*\btype="module"[^>]*\bsrc="([^"]+)"/,
)?.[1] || "";
const buildBase = moduleScript.includes("/assets/")
  ? new URL(moduleScript, siteOrigin).pathname.split("/assets/")[0]
  : "";

const internallyLinked = new Set();
for (const canonicalUrl of sitemapUrls) {
  const url = new URL(canonicalUrl);
  if (url.origin !== siteOrigin) fail(`Unexpected sitemap origin: ${canonicalUrl}`);

  const routePath = url.pathname === "/" ? "/" : url.pathname.replace(/\/$/, "");
  const relativePath = routePath === "/" ? "index.html" : path.join(routePath.slice(1), "index.html");
  const html = read(path.join(builtPublic, relativePath));
  for (const [anchor] of html.matchAll(/<a\b[^>]*\shref="[^"]+"[^>]*>/gi)) {
    const target = new URL(attribute(anchor, "href"), canonicalUrl);
    if (target.origin !== siteOrigin) continue;
    const pathname = buildBase && target.pathname.startsWith(buildBase + "/")
      ? target.pathname.slice(buildBase.length) : target.pathname;
    const linkedPath = pathname.replace(/\/$/, "") || "/";
    if (linkedPath !== routePath) internallyLinked.add(linkedPath);
  }
  const canonicalTag = extractAttributeTag(html, "link", "rel", "canonical");
  const robotsTag = extractAttributeTag(html, "meta", "name", "robots");
  const descriptionTag = extractAttributeTag(html, "meta", "name", "description");
  for (const [attributeName, imageName] of [["property", "og:image"], ["name", "twitter:image"]]) {
    const imageTag = extractAttributeTag(html, "meta", attributeName, imageName);
    const image = attribute(imageTag, "content");
    if (!image && standaloneDashboards.has(splitLocalizedPath(routePath).path)) continue;
    if (!image) fail(`${routePath} is missing ${imageName}.`);
    const imageUrl = new URL(image, siteOrigin);
    if (imageUrl.origin === siteOrigin) {
      // Version query strings are not part of the deployed filename.
      const pathname = decodeURIComponent(imageUrl.pathname);
      const assetPath = buildBase && pathname.startsWith(`${buildBase}/`)
        ? pathname.slice(buildBase.length)
        : pathname;
      const imagePath = path.join(builtPublic, assetPath.replace(/^\/+/, ""));
      if (!fs.existsSync(imagePath) || !fs.statSync(imagePath).isFile() || fs.statSync(imagePath).size === 0) {
        fail(`${routePath} references a missing ${imageName} asset: ${imageUrl.pathname}`);
      }
    }
  }
  const h1Count = (html.match(/<h1\b/gi) || []).length;

  if (attribute(canonicalTag, "href") !== canonicalUrl) {
    fail(`${routePath} has an incorrect canonical URL.`);
  }
  const { path: basePath } = splitLocalizedPath(routePath);
  if (expectedLinks.has(canonicalUrl)) {
    const expected = new Map(expectedLinks.get(canonicalUrl));
    const lang = { en: "en", de: "de-DE", el: "el-GR" }[splitLocalizedPath(routePath).locale];
    if (attribute(html.match(/<html\b[^>]+>/i)?.[0], "lang") !== lang) {
      fail(routePath + " declares an unexpected document language.");
    }
    if (attribute(extractAttributeTag(html, "meta", "property", "og:url"), "content") !== canonicalUrl) {
      fail(routePath + " has incorrect Open Graph URL.");
    }
    const alternates = (html.match(/<link\b[^>]*>/gi) || [])
      .filter((tag) => attribute(tag, "rel") === "alternate");
    for (const tag of alternates) {
      const language = attribute(tag, "hreflang");
      if (expected.get(language) !== attribute(tag, "href") || !tag.includes('data-seo-alternate=""')) {
        fail(`${routePath} has an incorrect or duplicate ${language || "blank"} HTML alternate.`);
      }
      expected.delete(language);
    }
    if (expected.size) fail(`${routePath} is missing HTML alternates: ${[...expected.keys()].join(", ")}.`);
  }
  if (attribute(robotsTag, "content") !== "index,follow") {
    fail(`${routePath} must be indexable because it is in the sitemap.`);
  }
  if (attribute(descriptionTag, "content").trim().length < 50) {
    fail(`${routePath} is missing a useful meta description.`);
  }
  if (h1Count !== 1) fail(`${routePath} has ${h1Count} h1 elements; expected one.`);
  if (visibleTextLength(html) < 250) fail(`${routePath} has too little prerendered text.`);
  if (html.includes('<div id="root"></div>')) fail(`${routePath} contains an empty app shell.`);

  const { types: schemaTypes, organizationTypes } = readStructuredData(html);
  if (basePath === "/" && (organizationTypes.length !== 1 || organizationTypes[0] !== "ProfessionalService")) {
    fail(`${routePath} must define its organization exactly once as ProfessionalService.`);
  }
  if (schemaTypes.has("FAQPage")) {
    fail(`${routePath} contains FAQPage schema, which is not useful for this commercial site.`);
  }

  const expectedType = expectedSchemaType(basePath);
  if (expectedType && !schemaTypes.has(expectedType)) {
    fail(`${routePath} is missing ${expectedType} structured data.`);
  }
}

for (const url of expectedLinks.keys()) {
  const page = new URL(url).pathname.replace(/\/$/, "") || "/";
  if (page !== "/" && !internallyLinked.has(page)) {
    fail(page + " has no incoming HTML links from other sitemap pages.");
  }
}

const robots = read(path.join(publicSource, "robots.txt"));
for (const agent of [
  "Googlebot",
  "OAI-SearchBot",
  "Claude-SearchBot",
  "PerplexityBot",
  "Applebot",
  "Google-Extended",
  "GPTBot",
  "ClaudeBot",
  "Applebot-Extended",
]) {
  const group = robots.match(
    new RegExp(`User-agent:\\s*${agent}\\s*([\\s\\S]*?)(?=\\n\\s*User-agent:|$)`, "i"),
  )?.[1];
  if (!group || !/^Allow:\s*\/\s*$/im.test(group)) {
    fail(`robots.txt does not explicitly allow ${agent}.`);
  }
}

if (!robots.includes(`Sitemap: ${siteOrigin}/sitemap.xml`)) {
  fail("robots.txt does not reference the canonical sitemap.");
}

const llms = read(path.join(publicSource, "llms.txt"));
const sitemapPaths = new Set(
  sitemapUrls.map((value) => new URL(value).pathname.replace(/\/$/, "") || "/"),
);
for (const match of llms.matchAll(/https:\/\/www\.bisolutions\.group\/[^\s)\]]*/g)) {
  const linkedPath = new URL(match[0]).pathname.replace(/\/$/, "") || "/";
  if (!sitemapPaths.has(linkedPath)) {
    fail(`llms.txt links to a page outside the sitemap: ${match[0]}`);
  }
}

console.log(`SEO checks passed for ${sitemapUrls.length} sitemap routes.`);
