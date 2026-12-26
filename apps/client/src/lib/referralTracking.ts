import { campaignAttribution } from "./leadAttribution";

const providers = [
  { name: "ChatGPT", channel: "ai_search", domains: ["chatgpt.com", "chat.openai.com"], tags: ["chatgpt", "oai-search", "openai"] },
  { name: "Claude", channel: "ai_search", domains: ["claude.ai"], tags: ["claude", "anthropic"] },
  { name: "Gemini", channel: "ai_search", domains: ["gemini.google.com"], tags: ["gemini"] },
  { name: "Perplexity", channel: "ai_search", domains: ["perplexity.ai"], tags: ["perplexity"] },
  { name: "Microsoft Copilot", channel: "ai_search", domains: ["copilot.microsoft.com"], tags: ["copilot"] },
  { name: "Grok", channel: "ai_search", domains: ["grok.com"], tags: ["grok"] },
  { name: "Google Search", channel: "web_search", domains: ["google.com"], tags: ["google"] },
  { name: "Bing", channel: "web_search", domains: ["bing.com"], tags: ["bing"] },
  { name: "DuckDuckGo", channel: "web_search", domains: ["duckduckgo.com"], tags: ["duckduckgo"] },
  { name: "Ecosia", channel: "web_search", domains: ["ecosia.org"], tags: ["ecosia"] },
  { name: "Brave Search", channel: "web_search", domains: ["search.brave.com"], tags: ["brave"] },
  { name: "GitHub", channel: "referral", domains: ["github.com"], tags: ["github"] },
  { name: "Clutch", channel: "referral", domains: ["clutch.co", "r.clutch.co"], tags: ["clutch"] },
  { name: "Sortlist", channel: "referral", domains: ["sortlist.com", "app.sortlist.com"], tags: ["sortlist"] },
  { name: "TechBehemoths", channel: "referral", domains: ["techbehemoths.com"], tags: ["techbehemoths", "tech-behemoths"] },
  { name: "e-synergo", channel: "referral", domains: ["e-synergo.gr"], tags: ["e-synergo"] },
];

const clickKeys = ["gclid", "gbraid", "wbraid", "dclid", "msclkid", "fbclid"] as const;
type Visit = {
  landingPath: string;
  provider?: string;
  campaign: Record<string, string>;
  clickType?: string;
  expiresAt: number;
};

const sessionKey = "bi-lead-visit-v3";
const navigationKey = "bi-lead-navigation";
const sessionDuration = 30 * 60 * 1000;
let captured = false;

function providerForDomain(domain: string) {
  // Google search domains only. Gmail, Docs, Gemini and other products are distinct.
  if (/^google\.(?:[a-z]{2}|co\.[a-z]{2}|com\.[a-z]{2})$/.test(domain)) domain = "google.com";
  return providers.find((entry) => entry.domains.includes(domain));
}

function detectProvider(domain: string, params: URLSearchParams) {
  // Exclude paid campaigns, including search ads. Campaign names and product
  // keywords such as "copilot" are not evidence of where someone came from.
  if (clickKeys.some((key) => params.has(key)) ||
      /^(?:cpc|ppc|cpm|display|paid.*|social|email)$/i.test(params.get("utm_medium")?.trim() || "")) return;
  const tag = params.get("utm_source")?.trim().toLowerCase().replace(/^www\./, "");
  if (tag) return providerForDomain(tag) ?? providers.find((entry) => entry.tags.includes(tag));
  return providerForDomain(domain);
}

// Keep the initial tag and consented enquiry metadata in agreement. Only
// fill a missing medium for a recognized source with no paid click signals.
function landingCampaign(url: URL) {
  const campaign = campaignAttribution(url.search);
  if (campaign.utm_source && !campaign.utm_medium) {
    const provider = detectProvider("", url.searchParams);
    if (provider) campaign.utm_medium = provider.channel === "web_search" ? "organic" : "referral";
  }
  return campaign;
}

function publicPath(path: unknown): path is string {
  return typeof path === "string" && /^\/[a-z0-9/-]{0,99}$/.test(path) && !/\/pay(?:[-/]|$)/.test(path);
}

function landingUrl() {
  const current = new URL(window.location.href);
  const navigation = window.performance?.getEntriesByType("navigation")[0];
  if (!navigation?.name) return current;
  const landing = new URL(navigation.name);
  return landing.origin === current.origin ? landing : current;
}

/** Reconstruct the landing URL when consent follows SPA navigation. Only the
 * initial Google tag receives permitted click IDs. They never enter our storage,
 * custom events, contact links or submission payloads. */
export function measurementLanding(consent: { analytics: boolean; ads: boolean }) {
  const landing = landingUrl();
  const clean = new URL(landing.origin);
  clean.pathname = publicPath(landing.pathname) ? landing.pathname : "/";
  if (consent.analytics || consent.ads) {
    const campaign = landingCampaign(landing);
    for (const [key, value] of Object.entries(campaign)) {
      if (key.startsWith("utm_")) clean.searchParams.set(key, value);
    }
  }
  if (consent.ads) {
    for (const key of ["gclid", "gbraid", "wbraid", "dclid"]) {
      const id = landing.searchParams.get(key);
      if (id && /^[a-zA-Z0-9_.~-]{1,512}$/.test(id)) clean.searchParams.set(key, id);
    }
  }
  return clean.href;
}

export function storedSearchReferral(): Visit | null {
  try {
    const stored = JSON.parse(window.sessionStorage.getItem(sessionKey) ?? "null");
    if (!stored || !publicPath(stored.landingPath) || !Number.isFinite(stored.expiresAt) ||
        stored.expiresAt <= Date.now() || stored.expiresAt > Date.now() + sessionDuration) {
      window.sessionStorage.removeItem(sessionKey);
      return null;
    }
    return {
      landingPath: stored.landingPath,
      provider: providers.find((entry) => entry.name === stored.provider)?.name,
      campaign: campaignAttribution(new URLSearchParams(stored.campaign).toString()),
      clickType: clickKeys.find((key) => key === stored.clickType),
      expiresAt: stored.expiresAt,
    };
  } catch {
    return null;
  }
}

export function referralFields({ provider: name, landingPath }: Visit) {
  const provider = providers.find((entry) => entry.name === name);
  return {
    ...(provider && { referral_channel: provider.channel, referral_source: provider.name }),
    landing_path: landingPath,
    ...(provider?.channel === "ai_search" && { ai_source: provider.name }),
  };
}

function clearLegacyStorage() {
  // Older builds also wrote a persistent copy of the last referrer.
  try { window.localStorage.removeItem("bi-last-ai-search-referral"); } catch {}
  try { window.sessionStorage.removeItem("bi-ai-search-referral"); } catch {}
  try { window.sessionStorage.removeItem("bi-search-referral-v2"); } catch {}
}

export function clearSearchReferral() {
  clearLegacyStorage();
  try { window.sessionStorage.removeItem(sessionKey); } catch {}
  try { window.sessionStorage.removeItem(navigationKey); } catch {}
}

// Marketing responses use no-referrer. A short-lived path marker distinguishes
// a real internal link from a new direct arrival without relaxing that policy.
export function rememberInternalDestination(href: string) {
  try {
    const target = new URL(href, window.location.href);
    if (target.origin !== window.location.origin || !publicPath(target.pathname) ||
        target.pathname === window.location.pathname || !storedSearchReferral()) return;
    window.sessionStorage.setItem(navigationKey, JSON.stringify({
      path: target.pathname, expiresAt: Date.now() + 30_000,
    }));
  } catch {
    // Storage is optional.
  }
}

// A fast visitor may follow the static service CTA before the service page
// consumes the previous click marker. Only accept that one extra hop when
// the marked service, language and form source all match.
function matchesInternalClick(url: URL, marker: { path: string; expiresAt: number } | null) {
  if (!marker || !Number.isFinite(marker.expiresAt) || marker.expiresAt <= Date.now()) return false;
  if (marker.path === url.pathname) return true;
  const form = url.pathname.match(/^(\/(?:el|de))?\/start-a-project$/);
  const slug = url.searchParams.get("service");
  return Boolean(form && url.searchParams.get("source") === "service-detail" &&
    slug && /^[a-z0-9-]+$/.test(slug) && marker.path === (form[1] ?? "") + "/services/" + slug);
}

// Called only after analytics consent. Storage is tab-scoped. The original
// navigation URL survives SPA navigation while a visitor considers consent.
export function captureSearchReferral(allowAds: boolean): Visit | null {
  // An ads-only withdrawal leaves the analytics visit intact. Erase the
  // permitted click type as well so opting back in cannot restore it.
  if (!allowAds) {
    const visit = storedSearchReferral();
    if (visit?.clickType) {
      delete visit.clickType;
      try { window.sessionStorage.setItem(sessionKey, JSON.stringify(visit)); } catch {
        clearSearchReferral();
      }
    }
  }
  if (captured) return null;
  captured = true;
  clearLegacyStorage();
  try {
    const navigation = window.performance?.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
    const url = landingUrl();
    const marker = JSON.parse(window.sessionStorage.getItem(navigationKey) ?? "null");
    window.sessionStorage.removeItem(navigationKey);
    const previous = storedSearchReferral();
    if (navigation?.type === "reload" || navigation?.type === "back_forward") return null;
    const domain = document.referrer ? new URL(document.referrer).hostname.replace(/^www\./, "") : "";
    const campaign = landingCampaign(url);
    const clickType = clickKeys.find((key) => url.searchParams.has(key));
    const sameTab = !domain && matchesInternalClick(url, marker);
    const internal = domain === "bisolutions.group" || sameTab;
    const newCampaign = Boolean(clickType || Object.entries(campaign).some(([key, value]) => previous?.campaign[key] !== value));
    if (previous && internal && !newCampaign) {
      window.sessionStorage.setItem(sessionKey, JSON.stringify({ ...previous, expiresAt: Date.now() + sessionDuration }));
      return null;
    }
    window.sessionStorage.removeItem(sessionKey);
    if (!publicPath(url.pathname)) return null;
    const provider = detectProvider(domain, url.searchParams);
    const visit = {
      landingPath: url.pathname,
      provider: provider?.name,
      campaign,
      clickType: allowAds ? clickType : undefined,
      expiresAt: Date.now() + sessionDuration,
    };
    window.sessionStorage.setItem(sessionKey, JSON.stringify(visit));
    return provider && provider.channel !== "referral" ? visit : null;
  } catch {
    // Referrer parsing and storage failures must never interrupt the form.
    return null;
  }
}
