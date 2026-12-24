import { caseLinks } from "../data/caseLinks";

const campaignKeys = [
  "utm_source", "utm_medium", "utm_campaign", "utm_id", "utm_content", "utm_term",
  "utm_source_platform", "utm_creative_format", "utm_marketing_tactic", "adgroup_id", "matchtype",
] as const;

const serviceFamilies = {
  "business-intelligence": [
    "power-bi", "power-bi-consulting", "power-bi-performance-audit", "dataverse-power-bi-reporting",
    "business-intelligence-semantic-modeling", "ai-business-intelligence",
  ],
  "ai-automation": [
    "ai-document-processing", "advanced-analytics-ai", "ai-strategy-readiness",
    "ai-automation-consulting", "generative-ai-llm-consulting", "predictive-analytics-machine-learning",
    "ai-governance-literacy-adoption", "mlops-model-monitoring", "ai-consulting-greece",
  ],
  "data-strategy": ["data-strategy-cloud", "data-strategy-governance", "microsoft-fabric-migration"],
  "web-app": ["web-development-seo", "website-app-development", "online-paraggelies"],
  "content-operations": ["content-operations-digital-products", "content-operations-automation"],
  "team-enablement": ["training-mentorship", "data-career-enablement-mentorship", "career-mentorship"],
};

const familyBySlug = new Map(Object.entries(serviceFamilies).flatMap(([family, aliases]) =>
  [family, ...aliases].map((slug) => [slug, family] as const),
));
for (const { slug, service } of caseLinks) {
  const family = familyBySlug.get(service);
  if (family) familyBySlug.set(slug, family);
}

/** Match only known intent values, service slugs or their localized routes. */
export function serviceFamilyFor(...values: unknown[]) {
  for (const value of values) {
    if (typeof value !== "string") continue;
    const slug = value.split("?")[0]
      .replace(/^\/(?:(?:el|de)\/)?(?:(?:services[\/#]|case-studies\/|us\/|ca\/))?/, "")
      .split("#")[0].replace(/\/$/, "");
    const family = familyBySlug.get(slug);
    if (family) return family;
  }
  return undefined;
}

const contactSources = new Set([
  "homepage", "about", "services", "service-detail", "services-engagement", "services-final",
  "insight", "insights", "case-study", "projects", "us-landing-page", "ca-landing-page",
]);

/** Custom analytics dimensions must not contain arbitrary URL parameters or referrers. */
export function projectEntryPoint(source: string, context: string) {
  if (source === "homepage" && context === "hero") return "hero";
  return contactSources.has(source) ? source : "other";
}

/** Keep public campaign labels, never arbitrary parameters or click identifiers. */
export function campaignAttribution(search: string) {
  const params = new URLSearchParams(search);
  const result: Record<string, string> = {};
  for (const key of campaignKeys) {
    const value = params.get(key)?.replace(/[\u0000-\u001f\u007f]/g, " ").trim();
    if (value && !/[@<>{}]|:\/\/|%40|(?:^|\s)\+\d[\d ()-]{7,}/i.test(value)) result[key] = value.slice(0, 100);
  }
  return result;
}

export function usInquiryHref(service: "power-bi" | "ai-automation") {
  const params = new URLSearchParams();
  params.set("need", service === "power-bi" ? "business-intelligence" : "ai-automation");
  params.set("source", "us-landing-page");
  params.set("context", service);
  params.set("market", "US");
  params.set("currency", "USD");
  return `/start-a-project?${params}`;
}
