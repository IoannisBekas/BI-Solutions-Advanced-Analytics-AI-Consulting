import { build as viteBuild } from "vite";
import { mkdir, readFile, rm, writeFile } from "fs/promises";
import path from "path";
import { pathToFileURL } from "url";
import { createRequire } from "node:module";
import { getDeployBasePath } from "./deployBase";
import { buildPreHydrationScript, protectUntranslatedHtml } from "./translation-protection.mjs";
import {
  DEFAULT_LOCALE,
  splitLocaleFromPath,
} from "../apps/client/src/i18n/config";
import {
  setPageTranslations,
  translatePageCopy,
} from "../apps/client/src/i18n/localizeDocument";
import { risenfireMobileCover } from "../apps/client/src/data/portfolioCovers";
import { pageCatalogue } from "../apps/client/src/i18n/pageCatalogue";

setPageTranslations(pageCatalogue);
const { publicRedirects, redirectDocument, assertSitemapCoverage } = createRequire(import.meta.url)("./sitemap.cjs");

// Kept in sync with apps/client/src/components/seo/ssrHead.ts. Declared here
// too because the SSR bundle is loaded dynamically, without type info.
interface SsrHeadData {
  title: string;
  description: string;
  robots: string;
  keywords?: string;
  canonicalUrl: string;
  imageUrl: string;
  ogType: string;
  ogLocale: string;
  htmlLang: string;
  alternates?: Array<{ hreflang: string; href: string }>;
  structuredDataJson?: string;
}

interface PrerenderedPage {
  appHtml: string;
  head?: SsrHeadData;
}

type RenderPage = (ssrPath: string, pagePath: string) => Promise<PrerenderedPage>;

const SSR_OUT_DIR = path.resolve("dist", "ssr");
const PUBLIC_OUT_DIR = path.resolve("dist", "public");
const SITEMAP_PATH = path.resolve("apps", "client", "public", "sitemap.xml");
const ROOT_DIV = '<div id="root"></div>';

/** Prerender sitemap marketing routes; build.ts separately publishes standalone apps. */
async function readRoutesFromSitemap() {
  const xml = await readFile(SITEMAP_PATH, "utf-8");
  const routes = assertSitemapCoverage(xml) as Array<{ path: string; render: string }>;
  // Only serve the translations declared by the inventory. Missing languages
  // have explicit redirects in public-redirects.json where required.
  return routes.filter((route) => route.render === "react")
    .map(({ path }) => path.replace(/\/$/, "") || "/");
}

function escapeHtmlAttribute(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function decodeReactText(value: string) {
  return value
    .replace(/&quot;/g, '"')
    .replace(/&#x27;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&");
}

interface LocalizedHtml {
  html: string;
  textReversions: Record<string, string[]>;
  attributeReversions: Record<string, string[]>;
}

function localizeRenderedHtml(html: string, route: string): LocalizedHtml {
  const { locale } = splitLocaleFromPath(route);
  if (locale === DEFAULT_LOCALE) {
    return { html, textReversions: {}, attributeReversions: {} };
  }

  const textReversions: Record<string, string[]> = {};
  const attributeReversions: Record<string, string[]> = {};
  const rememberTranslation = (
    target: Record<string, string[]>,
    original: string,
    translated: string,
  ) => {
    const source = original.replace(/\s+/g, " ").trim();
    const localized = translated.replace(/\s+/g, " ").trim();
    (target[localized] ??= []).push(source);
  };

  const protectedCopy = protectUntranslatedHtml(html);
  const localizedHtml = protectedCopy.text
    .replace(/>([^<]+)</g, (match, text: string) => {
      const decoded = decodeReactText(text);
      const translated = translatePageCopy(decoded, locale);
      // Include unchanged native strings in the queue too: they may equal the
      // translated output of a later English node (for example a shared CTA).
      rememberTranslation(textReversions, decoded, translated);
      return translated === decoded ? match : `>${escapeHtmlAttribute(translated)}<`;
    })
    .replace(/\s(alt|aria-label|placeholder|title)="([^"]*)"/g, (match, attribute, value) => {
      const decoded = decodeReactText(value);
      const translated = translatePageCopy(decoded, locale);
      rememberTranslation(attributeReversions, decoded, translated);
      return translated === decoded
        ? match
        : ` ${attribute}="${escapeHtmlAttribute(translated)}"`;
    });

  // Omit identity-only queues while retaining identity entries in mixed queues.
  for (const reversions of [textReversions, attributeReversions]) {
    for (const [localized, originals] of Object.entries(reversions)) {
      if (originals.every((original) => original === localized)) delete reversions[localized];
    }
  }

  return {
    html: protectedCopy.restore(localizedHtml),
    textReversions,
    attributeReversions,
  };
}

function buildHeadBlock(head: SsrHeadData) {
  const meta = (attribute: "name" | "property", key: string, content: string) =>
    `<meta ${attribute}="${key}" content="${escapeHtmlAttribute(content)}" />`;

  const lines = [
    `<title>${escapeHtmlAttribute(head.title)}</title>`,
    meta("name", "description", head.description),
    meta("name", "robots", head.robots),
  ];

  if (head.keywords) {
    lines.push(meta("name", "keywords", head.keywords));
  }

  lines.push(
    `<link rel="canonical" href="${escapeHtmlAttribute(head.canonicalUrl)}" />`,
    meta("property", "og:site_name", "BI Solutions Group"),
    meta("property", "og:locale", head.ogLocale),
    meta("property", "og:title", head.title),
    meta("property", "og:description", head.description),
    meta("property", "og:url", head.canonicalUrl),
    meta("property", "og:type", head.ogType),
    meta("property", "og:image", head.imageUrl),
    meta("name", "twitter:card", "summary_large_image"),
    meta("name", "twitter:title", head.title),
    meta("name", "twitter:description", head.description),
    meta("name", "twitter:image", head.imageUrl),
  );

  for (const alternate of head.alternates ?? []) {
    lines.push(
      `<link rel="alternate" hreflang="${escapeHtmlAttribute(alternate.hreflang)}" href="${escapeHtmlAttribute(alternate.href)}" data-seo-alternate="" />`,
    );
  }

  if (head.structuredDataJson) {
    lines.push(
      `<script type="application/ld+json" id="seo-structured-data">${head.structuredDataJson.replace(/</g, "\\u003c")}</script>`,
    );
  }

  return lines.join("\n    ");
}

/** Drop the template's default title/description/social tags so the per-page block replaces them. */
function stripDefaultHeadTags(html: string) {
  return html
    .replace(/[ \t]*<title>[^<]*<\/title>\r?\n?/i, "")
    .replace(/[ \t]*<meta[^>]*name="description"[^>]*>\r?\n?/gi, "")
    .replace(/[ \t]*<meta[^>]*property="og:[^"]*"[^>]*>\r?\n?/gi, "")
    .replace(/[ \t]*<meta[^>]*name="twitter:[^"]*"[^>]*>\r?\n?/gi, "");
}

function renderTemplate(template: string, page: PrerenderedPage) {
  let html = template.replace(ROOT_DIV, () => `<div id="root">${page.appHtml}</div>`);

  if (page.head) {
    html = stripDefaultHeadTags(html);
    const head = buildHeadBlock(page.head);
    html = html.replace("</head>", () => `  ${head}\n</head>`);
    html = html.replace(
      /<html\s+lang="[^"]*"/i,
      `<html lang="${escapeHtmlAttribute(page.head.htmlLang)}"`,
    );
  }

  return html;
}

// Promote the actual first cover, never an unrelated fallback. React emits a
// preload for an eager img but cannot infer which picture source will match.
function portfolioPreload(pagePath: string, appHtml: string, base: string) {
  if (pagePath === "/case-studies/risenfire-workforce-reporting") {
    const { path, media, type } = risenfireMobileCover;
    const href = escapeHtmlAttribute(base + path.slice(1));
    return `<link rel="preload" as="image" href="${href}" media="${media}" type="${type}" fetchpriority="high" />`;
  }
  if (pagePath === "/projects") {
    return appHtml.match(/<link\b(?=[^>]*\brel="preload")(?=[^>]*\bas="image")(?=[^>]*\bfetchPriority="high")[^>]*>/i)?.[0];
  }
}

// Both portfolio pages already contain all the links and article text.
// Give the browser a paint opportunity before the app competes with the
// mobile cover. Input starts the download immediately, as do background
// tabs where animation frames can be suspended.
function schedulePortfolioEntry(template: string) {
  const script = /<script type="module"[^>]*\bsrc="([^"]+)"><\/script>/;
  const entry = template.match(script)?.[1];
  if (!entry) throw new Error("Missing portfolio entry module");
  const url = JSON.stringify(entry).replace(/</g, "\\u003c");
  return template.replace(script, () => `<script type="module">
    const events = ["pointerdown", "keydown", "focusin", "visibilitychange"];
    let started = false, paint, fallback;
    function start() {
      if (started) return;
      started = true;
      clearTimeout(fallback);
      paint?.disconnect();
      for (const event of events) document.removeEventListener(event, start, true);
      import(${url});
    }
    if (document.hidden || !matchMedia("(max-width: 640px)").matches) start();
    else {
      for (const event of events) document.addEventListener(event, start, true);
      // Two animation frames can still precede the first presented frame
      // on a cold browser. Use actual paint notification where supported.
      if (window.PerformanceObserver?.supportedEntryTypes?.includes("paint")) {
        paint = new PerformanceObserver(start);
        paint.observe({ type: "paint", buffered: true });
        // Keep the controls usable even in a frame with no paint events.
        fallback = setTimeout(start, 1500);
      } else {
        requestAnimationFrame(() => requestAnimationFrame(start));
      }
    }
  </script>`);
}

export async function prerenderClient() {
  console.log("building SSR bundle for prerendering...");
  await viteBuild({
    configFile: path.resolve("vite.config.ts"),
    build: {
      ssr: "src/entry-server.tsx",
      outDir: SSR_OUT_DIR,
      emptyOutDir: true,
    },
  });

  const template = await readFile(path.join(PUBLIC_OUT_DIR, "index.html"), "utf-8");
  const manifest: Record<string, { file: string; css?: string[]; imports?: string[] }> = JSON.parse(
    await readFile(path.join(PUBLIC_OUT_DIR, ".vite", "manifest.json"), "utf-8"),
  );
  if (!template.includes(ROOT_DIV)) {
    throw new Error(`Prerender template is missing '${ROOT_DIV}' — cannot inject page HTML.`);
  }

  const entryUrl = pathToFileURL(path.join(SSR_OUT_DIR, "entry-server.js")).href;
  const { renderPage } = (await import(entryUrl)) as { renderPage: RenderPage };

  const base = getDeployBasePath();
  const basePrefix = base === "/" ? "" : base.replace(/\/$/, "");

  for (const route of await readRoutesFromSitemap()) {
    const page = await renderPage(`${basePrefix}${route}`, route);
    const outFile =
      route === "/"
        ? path.join(PUBLIC_OUT_DIR, "index.html")
        : path.join(PUBLIC_OUT_DIR, ...route.slice(1).split("/"), "index.html");

    await mkdir(path.dirname(outFile), { recursive: true });
    const localized = localizeRenderedHtml(page.appHtml, route);
    const localizedPage = {
      ...page,
      appHtml: `${localized.html}${buildPreHydrationScript(
        localized.textReversions,
        localized.attributeReversions,
      )}`,
    };
    const { locale, path: pagePath } = splitLocaleFromPath(route);
    const isHome = pagePath === "/";
    const cover = portfolioPreload(pagePath, localizedPage.appHtml, base);
    // The cinematic hero only appears on localized homepages.
    let routeTemplate = isHome ? template : template.replace(
      /<link\b(?=[^>]*\brel="preload")(?=[^>]*\bhref="[^"]*scroll-world-v4\/posters\/clip-01\.webp")[^>]*>\s*/i, "",
    );

    // Keep the homepage focused on its heading. In the portfolio the text
    // above the image needs both faces to avoid moving the cover mid-load.
    const heading = locale === "el" ? "inter-greek" : "plus-jakarta-sans-latin";
    const preload = (cover ? [heading, "inter-latin"] : [heading]).map(face => {
      const font = Object.values(manifest).find(chunk => chunk.file.startsWith("assets/" + face + "-wght-normal-"))?.file;
      if (!font) throw new Error("Missing font for " + face);
      return '<link rel="preload" href="' + base + font + '" as="font" type="font/woff2" crossorigin />';
    }).join("\n  ");
    const stylesheet = routeTemplate.match(/<link\b(?=[^>]*\brel="stylesheet")[^>]*>/i)?.[0];
    if (!stylesheet) throw new Error("Missing client stylesheet");
    routeTemplate = routeTemplate.replace(stylesheet, "").replace(
      /<meta\b[^>]*name="viewport"[^>]*>/i, viewport => [viewport, cover, stylesheet, preload].filter(Boolean).join("\n  "),
    );
    if (cover) {
      routeTemplate = schedulePortfolioEntry(routeTemplate);
    } else if (isHome) {
      routeTemplate = routeTemplate.replace('<script type="module"', '<script type="module" fetchpriority="low"');
    }

    // Fetch the active language alongside the entry module, before it hydrates.
    if (locale !== DEFAULT_LOCALE) {
      const catalogue = Object.entries(manifest).find(([key]) => key.endsWith("catalogue-" + locale))?.[1];
      if (!catalogue) throw new Error("Missing browser translations for " + locale);
      routeTemplate = routeTemplate.replace(
        "</head>", '<link rel="modulepreload" href="' + base + catalogue.file + '" />\n</head>',
      );
    }
    // Include lazy route CSS in the HTML so the first paint and no-JS layout agree.
    const entry = route === "/el/online-paraggelies" ? "src/pages/RestaurantOrdering.tsx"
      : pagePath === "/projects" || pagePath.startsWith("/projects/category/") ? "src/pages/Projects.tsx"
      : pagePath.startsWith("/projects/") ? "src/pages/ProjectDetail.tsx"
      : pagePath.startsWith("/case-studies/") ? "src/pages/CaseStudyDetail.tsx"
      : undefined;
    if (entry) {
      const styles = new Set<string>();
      const visited = new Set<string>();
      const collectStyles = (key: string) => {
        if (visited.has(key)) return;
        visited.add(key);
        const chunk = manifest[key];
        if (!chunk) throw new Error(`Missing page build entry: ${key}`);
        for (const css of chunk.css ?? []) styles.add(css);
        for (const dependency of chunk.imports ?? []) collectStyles(dependency);
      };
      collectStyles(entry);
      const links = Array.from(styles)
        .filter((css) => !template.includes(`href="${base}${css}"`))
        .map((css) => `<link rel="stylesheet" href="${base}${css}" />`).join("\n");
      routeTemplate = cover
        ? routeTemplate.replace(stylesheet, () => stylesheet + "\n  " + links)
        : routeTemplate.replace("</head>", `${links}\n</head>`);
    }
    await writeFile(outFile, renderTemplate(routeTemplate, localizedPage), "utf-8");
    console.log(
      `prerendered ${route}${page.head ? "" : " (no <Seo> data — kept default head)"}`,
    );
  }

  for (const { from, to } of publicRedirects as Array<{ from: string; to: string }>) {
    const outFile = path.join(PUBLIC_OUT_DIR, ...from.slice(1).split("/"), "index.html");
    await mkdir(path.dirname(outFile), { recursive: true });
    const locale = to.startsWith("/el/") ? "el" : to.startsWith("/de/") ? "de" : "en";
    await writeFile(outFile, redirectDocument(to, base, locale), "utf-8");
    console.log(`generated redirect ${from} -> ${to}`);
  }

  await rm(SSR_OUT_DIR, { recursive: true, force: true });
}

// Standalone entry: `npx tsx script/prerender.ts [--build-client]` rebuilds
// the prerendered pages without running the full multi-app build.
const isDirectRun =
  process.argv[1] &&
  pathToFileURL(path.resolve(process.argv[1])).href === import.meta.url;

if (isDirectRun) {
  (async () => {
    if (process.argv.includes("--build-client")) {
      console.log("building client...");
      await viteBuild({ configFile: path.resolve("vite.config.ts") });
    }
    await prerenderClient();
  })().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}
