import routes from "@shared/search-routes.json";
import { projectEntryPoint, serviceFamilyFor } from "./leadAttribution";
import { projectNeedFromLink } from "./projectBrief";
import { resolveBudgetCurrency, resolveProjectNeed, resolveProjectTiming } from "./projectIntent";

// Keep only public identifiers. A string that merely looks like a slug could be
// a person's name, so verify article, case and portfolio IDs against the site.
const paths = new Set(routes.routes.map(({ path }) => path));
const placements = new Set(["hero", "final", "power-bi", "ai-automation"]);

export function projectLink(search: string) {
  const params = new URLSearchParams(search);
  const read = (key: string) => params.get(key)?.trim().toLowerCase() || "";
  const source = projectEntryPoint(read("source"), "") === "other" ? "" : read("source");
  const rawContext = read("context");
  const context = placements.has(rawContext) ||
    ["case-studies", "projects", "projects/category"].some((section) => paths.has(`/${section}/${rawContext}`))
    ? rawContext : "";
  const service = /^[a-z0-9-]+$/.test(read("service")) && serviceFamilyFor(read("service")) ? read("service") : "";
  const article = paths.has("/blog/" + read("article")) ? read("article") : "";
  const requestedMarket = read("market").toUpperCase();
  const market = requestedMarket === "US" || requestedMarket === "CA" ? requestedMarket : "";
  const currency = read("currency") || (market === "US" ? "USD" : market === "CA" ? "CAD" : "EUR");
  return {
    need: projectNeedFromLink(read("need"), service, read("product"))?.value ?? "",
    timing: resolveProjectTiming(read("timing"))?.label ?? "",
    currency: resolveBudgetCurrency(currency),
    intro: read("meeting") === "intro",
    market, source, context, service, article,
    entryPoint: projectEntryPoint(source, context),
    offer: service || (context === "power-bi" || context === "ai-automation" ? context : undefined),
    description: context || [service && "service:" + service, article && "article:" + article].filter(Boolean).join(" | ") || "start-project-page",
  };
}

/** Rebuild from explicit fields. Never spread a form, query string or hash. */
export function projectSearch(
  link: ReturnType<typeof projectLink>,
  choices: { need: string; timing: string; currency: string },
  intro = link.intro,
) {
  const params = new URLSearchParams();
  const need = resolveProjectNeed(choices.need)?.value;
  const timing = resolveProjectTiming(choices.timing)?.value;
  const currency = resolveBudgetCurrency(choices.currency);
  if (need) params.set("need", need);
  if (timing) params.set("timing", timing);
  if (link.source) params.set("source", link.source);
  if (link.context) params.set("context", link.context);
  // A cleared need must stay empty, even if the original service implied one.
  if (need && link.service) params.set("service", link.service);
  if (link.article) params.set("article", link.article);
  if (link.market) params.set("market", link.market);
  if (link.market || currency !== "EUR") params.set("currency", currency);
  if (intro) params.set("meeting", "intro");
  return params.size ? `?${params}` : "";
}
