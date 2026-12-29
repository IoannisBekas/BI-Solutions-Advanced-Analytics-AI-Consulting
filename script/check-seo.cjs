const fs = require("node:fs");
const path = require("node:path");
const { gzipSync } = require("node:zlib");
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
  const nodes = [];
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
      const data = JSON.parse(match[1]);
      nodes.push(...(Array.isArray(data) ? data : data["@graph"] ?? [data]));
      collect(data);
    } catch (error) {
      fail(`Invalid JSON-LD: ${error.message}`);
    }
  }

  return { types, organizationTypes, nodes };
}

function expectedSchemaType(routePath) {
  if (routePath === "/") return "ProfessionalService";
  if (routePath === "/about") return "Person";
  if (routePath === "/reviews") return "CollectionPage";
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

const standalonePages = new Set(inventory.routes
  .filter((route) => route.render === "static")
  .map((route) => route.path.replace(/\/$/, "")));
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

  if (standalonePages.has(basePath)) {
    if (locale !== "en" || url.pathname !== `${basePath}/`) {
      fail(`${entry.loc} must use the standalone page's trailing-slash URL.`);
    }
    if (entry.block.includes("<xhtml:link")) {
      fail(`${entry.loc} must not advertise unavailable translations.`);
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
  if (standalonePages.has(basePath)) continue;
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
const titles = new Map();
const descriptions = new Map();
const canonicalPaths = new Set(sitemapUrls.map(url => new URL(url).pathname));
const otherDestinations = new Set([
  "/pay", "/el/pay", "/de/pay",
  "/quantus/workspace/", "/bonusaki/demo/",
]);
const fragments = [];
const identifiers = new Map();
const homepageServices = new Set();
const answeredServices = new Set();
const outgoing = new Map();
let internalAnchors = 0;
let breadcrumbs = 0;
function uniqueMetadata(map, label, value, route) {
  if (!value) fail(route + " is missing its " + label);
  if (map.has(value)) fail(route + " duplicates the " + label + " on " + map.get(value));
  map.set(value, route);
}

const manifest = JSON.parse(read(path.join(builtPublic, ".vite", "manifest.json")));
const catalogues = Object.keys(manifest).filter(key => key.includes("virtual:catalogue-"));

for (const canonicalUrl of sitemapUrls) {
  const url = new URL(canonicalUrl);
  if (url.origin !== siteOrigin) fail(`Unexpected sitemap origin: ${canonicalUrl}`);

  const routePath = url.pathname === "/" ? "/" : url.pathname.replace(/\/$/, "");
  const relativePath = routePath === "/" ? "index.html" : path.join(routePath.slice(1), "index.html");
  const html = read(path.join(builtPublic, relativePath));
  const content = html.replace(/<(script|style)\b[\s\S]*?<\/\1>/gi, "");
  identifiers.set(url.pathname, new Set([...content.matchAll(/\sid="([^"]+)"/g)].map(match => match[1])));
  const destinations = new Set();
  outgoing.set(url.pathname, destinations);
  for (const [anchor] of content.matchAll(/<a\b[^>]*\shref="[^"]+"[^>]*>/gi)) {
    const target = new URL(attribute(anchor, "href"), canonicalUrl);
    if (target.origin !== siteOrigin) continue;
    const pathname = buildBase && target.pathname.startsWith(buildBase + "/")
      ? target.pathname.slice(buildBase.length) : target.pathname;
    if (otherDestinations.has(pathname)) continue;
    if (/^\/worksheets\/(?:[a-z0-9-]+|reconciliation\/sales)-(en|el|de)\.csv$/.test(pathname) && /\sdownload(?:=|\s|>)/.test(anchor)) {
      if (!read(path.join(builtPublic, pathname.slice(1))).trim()) fail("Empty worksheet: " + pathname);
      continue;
    }
    if (!canonicalPaths.has(pathname)) fail(routePath + " links to a noncanonical page: " + pathname);
    internalAnchors++;
    if (target.hash) fragments.push([routePath, pathname, decodeURIComponent(target.hash.slice(1))]);
    if (pathname !== url.pathname) destinations.add(pathname);
    const linkedPath = pathname.replace(/\/$/, "") || "/";
    if (linkedPath !== routePath) internallyLinked.add(linkedPath);
  }
  const canonicalTag = extractAttributeTag(html, "link", "rel", "canonical");
  const robotsTag = extractAttributeTag(html, "meta", "name", "robots");
  const descriptionTag = extractAttributeTag(html, "meta", "name", "description");
  for (const [attributeName, imageName] of [["property", "og:image"], ["name", "twitter:image"]]) {
    const imageTag = extractAttributeTag(html, "meta", attributeName, imageName);
    const image = attribute(imageTag, "content");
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
  const { locale, path: basePath } = splitLocalizedPath(routePath);
  if (!standalonePages.has(basePath)) {
    // Check early hints in the head. React can repeat a matching image hint in the root.
    const head = html.split(/<\/head>/i, 1)[0];
    const links = head.match(/<link\b[^>]*>/gi) ?? [];
    const preloads = links.filter(tag => attribute(tag, "rel") === "modulepreload");
    for (const key of catalogues) {
      const loaded = preloads.some(tag => attribute(tag, "href")?.endsWith("/" + manifest[key].file));
      if (loaded !== key.endsWith("-" + locale)) {
        fail(routePath + " has an incorrect translation preload for " + key);
      }
    }
    const posters = links.filter(tag => attribute(tag, "rel") === "preload" && tag.includes("scroll-world-v4/posters/"));
    if (posters.length !== (basePath === "/" ? 1 : 0)) fail(routePath + " has incorrect homepage artwork preloads.");
  }
  if (expectedLinks.has(canonicalUrl)) {
    const expected = new Map(expectedLinks.get(canonicalUrl));
    const lang = { en: "en", de: "de-DE", el: "el-GR" }[locale];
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

  uniqueMetadata(titles, "title", html.match(/<title>([^<]+)<\/title>/i)?.[1]?.trim(), routePath);
  uniqueMetadata(descriptions, "description", attribute(descriptionTag, "content").trim(), routePath);

  const { types: schemaTypes, organizationTypes, nodes } = readStructuredData(html);
  const pages = nodes.filter(node => /^(?:Web|Profile|Collection|Contact)Page$/.test(node["@type"]));
  const page = pages[0];
  const htmlLang = attribute(html.match(/<html\b[^>]+>/i)?.[0], "lang");
  if (pages.length !== 1 || page.url !== canonicalUrl || page["@id"] !== canonicalUrl + "#webpage" ||
      page.inLanguage !== htmlLang || page.publisher?.["@id"] !== siteOrigin + "/#organization" ||
      page.isPartOf?.["@id"] !== siteOrigin + "/#website") {
    fail(routePath + " needs one localized page entity linked to the canonical site and publisher.");
  }
  if (page.mainEntity && !nodes.some(node => node["@id"] === page.mainEntity["@id"])) {
    fail(routePath + " has an unresolved main entity.");
  }
  if (schemaTypes.has("BreadcrumbList")) {
    breadcrumbs++;
    const trail = nodes.find(node => node["@type"] === "BreadcrumbList");
    if (!trail?.["@id"] || page.breadcrumb?.["@id"] !== trail["@id"] ||
        trail.itemListElement.at(-1)?.item !== canonicalUrl ||
        trail.itemListElement.some((item, index) => item.position !== index + 1 || !sitemapUrls.includes(item.item))) {
      fail(routePath + " has a disconnected breadcrumb or noncanonical trail.");
    }
  }
  const post = nodes.find(node => node["@type"] === "BlogPosting");
  if (post && (post.mainEntityOfPage?.["@id"] !== page["@id"] || post.url !== canonicalUrl ||
      post.datePublished > post.dateModified || post.author?.["@id"] !== siteOrigin + "/about#ioannis-bekas")) {
    fail(routePath + " has an inconsistent article URL, date or byline.");
  }
  if (basePath === "/" && (organizationTypes.length !== 1 || organizationTypes[0] !== "ProfessionalService")) {
    fail(`${routePath} must define its organization exactly once as ProfessionalService.`);
  }
  if (basePath === "/") {
    const section = content.match(/<section\b[^>]*aria-labelledby="home-services-title"[^>]*>([\s\S]*?)<\/section>/i)?.[1] ?? "";
    const offers = nodes.find(node => node["@type"] === "ProfessionalService")?.makesOffer ?? [];
    const targets = new Set(offers.map(offer => offer.itemOffered?.url));
    if (targets.size !== 6 || (section.match(/<h3\b/g) ?? []).length !== 6) {
      fail(routePath + " must present all six service areas on the homepage and in structured data.");
    }
    for (const target of targets) {
      const url = new URL(target);
      homepageServices.add(target);
      const localized = splitLocalizedPath(url.pathname);
      if (url.origin !== siteOrigin || url.hash || url.search || localized.locale !== locale ||
          !localized.path.startsWith("/services/") || !canonicalPaths.has(url.pathname) ||
          !offers.some(offer => offer.itemOffered?.["@id"] === target + "#service")) {
        fail(routePath + " needs a distinct, indexed service route in the same language for " + target);
      }
      if (!section.includes('href="' + buildBase + url.pathname + url.hash + '"')) {
        fail(routePath + " is missing the service link for " + target);
      }
    }
  }
  if (basePath.startsWith("/services/")) {
    const service = nodes.find(node => node["@type"] === "Service");
    if (service?.["@id"] !== canonicalUrl + "#service" || service.url !== canonicalUrl) {
      fail(routePath + " needs a Service entity matching the canonical page.");
    }
    if (service?.subjectOf) {
      const answer = service.subjectOf;
      const section = content.match(/<section\b[^>]*id="buyer-question"[^>]*>([\s\S]*?)<\/section>/i)?.[1] ?? "";
      const escaped = value => String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#x27;");
      if (answer["@type"] !== "WebPageElement" || answer.url !== canonicalUrl + "#buyer-question" ||
          answer["@id"] !== answer.url || answer.isPartOf?.["@id"] !== canonicalUrl + "#webpage" ||
          answer.inLanguage !== htmlLang || !answer.name || !answer.text ||
          !section.includes(">" + escaped(answer.name) + "</h2>") ||
          !section.includes(">" + escaped(answer.text) + "</p>") || !section.includes('href="')) {
        fail(routePath + " needs a visible question, answer and reference matching its Service markup.");
      }
      answeredServices.add(canonicalUrl);
    }
  }
  if (schemaTypes.has("FAQPage")) {
    fail(`${routePath} contains FAQPage schema, which is not useful for this commercial site.`);
  }

  const expectedType = expectedSchemaType(basePath);
  if (expectedType && !schemaTypes.has(expectedType)) {
    fail(`${routePath} is missing ${expectedType} structured data.`);
  }
}

for (const url of homepageServices) {
  if (!answeredServices.has(url)) fail(url + " is missing its practical example.");
}
for (const [source, pathname, fragment] of fragments) {
  if (!identifiers.get(pathname)?.has(fragment)) fail(source + " links to missing " + pathname + "#" + fragment);
}
for (const pathname of canonicalPaths) {
  const { locale, path: basePath } = splitLocalizedPath(pathname);
  if (!basePath.startsWith("/services/")) continue;
  const catalogue = new URL(localizedUrl("/services", locale)).pathname;
  if (!outgoing.get(catalogue)?.has(pathname)) {
    fail(pathname + " needs an HTML link from its service catalogue.");
  }
}
// Two orphaned pages linking only to each other would pass a simple inbound count.
const depth = new Map([["/", 0]]);
for (const [page, level] of depth) {
  for (const target of outgoing.get(page)) {
    if (!depth.has(target)) depth.set(target, level + 1);
  }
}
for (const url of expectedLinks.keys()) {
  if (!depth.has(new URL(url).pathname)) fail(url + " is unreachable from the homepage.");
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
  const target = new URL(match[0]);
  if (target.hash && !identifiers.get(target.pathname)?.has(target.hash.slice(1))) {
    fail("llms.txt contains an unresolved fragment: " + match[0]);
  }
  const linkedPath = target.pathname.replace(/\/$/, "") || "/";
  if (!sitemapPaths.has(linkedPath)) {
    fail(`llms.txt links to a page outside the sitemap: ${match[0]}`);
  }
}

// Compare static imports at a fixed compression level across releases. Each
// downloaded chunk is compressed separately. Dynamic page chunks are excluded.
for (const locale of ["en", "el", "de"]) {
  const files = new Set();
  function includeImports(key) {
    const chunk = manifest[key];
    if (!chunk) fail("Missing client manifest entry for " + key);
    if (files.has(chunk.file)) return;
    files.add(chunk.file);
    for (const imported of chunk.imports ?? []) includeImports(imported);
  }
  includeImports("index.html");
  includeImports("src/pages/Home.tsx");
  if (locale !== "en") {
    const key = catalogues.find(key => key.endsWith("-" + locale));
    if (!key) fail("Missing translation catalogue for " + locale);
    includeImports(key);
  }
  let bytes = 0;
  for (const file of files) {
    bytes += gzipSync(fs.readFileSync(path.join(builtPublic, file)), { level: 6 }).length;
  }
  console.log(locale + " homepage JavaScript (gzip): " + bytes + " bytes");
}

console.log(internalAnchors + " canonical anchors, " + fragments.length + " fragments, " + breadcrumbs +
  " breadcrumb trails. Maximum homepage depth: " + Math.max(...depth.values()) + " links.");
console.log(`SEO checks passed for ${sitemapUrls.length} sitemap routes.`);
