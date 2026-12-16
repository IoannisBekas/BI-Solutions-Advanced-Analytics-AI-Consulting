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
];

type SearchReferral = { provider: typeof providers[number]; landingPath: string };

const sessionKey = "bi-search-referral-v2";
let captured = false;

function providerForDomain(domain: string) {
  // Google search domains only. Gmail, Docs, Gemini and other products are distinct.
  if (/^google\.(?:[a-z]{2}|co\.[a-z]{2}|com\.[a-z]{2})$/.test(domain)) domain = "google.com";
  return providers.find((entry) => entry.domains.includes(domain));
}

function detectProvider(domain: string, params: URLSearchParams) {
  // Exclude paid campaigns, including search ads. Campaign names and product
  // keywords such as "copilot" are not evidence of where someone came from.
  if (["gclid", "gbraid", "wbraid", "msclkid"].some((key) => params.has(key)) ||
      /^(?:cpc|ppc|cpm|display|paid.*|social|email)$/i.test(params.get("utm_medium") || "")) return;
  const tag = params.get("utm_source")?.trim().toLowerCase().replace(/^www\./, "");
  if (tag) return providerForDomain(tag) ?? providers.find((entry) => entry.tags.includes(tag));
  return providerForDomain(domain);
}

function publicPath(path: unknown): path is string {
  return typeof path === "string" && /^\/[a-z0-9/-]{0,99}$/.test(path) && !/\/pay(?:[-/]|$)/.test(path);
}

export function storedSearchReferral(): SearchReferral | null {
  try {
    const stored = JSON.parse(window.sessionStorage.getItem(sessionKey) ?? "null");
    const provider = providers.find((entry) => entry.name === stored?.source);
    return provider && publicPath(stored.landingPath) ? { provider, landingPath: stored.landingPath } : null;
  } catch {
    return null;
  }
}

export function referralFields({ provider, landingPath }: SearchReferral) {
  return {
    referral_channel: provider.channel,
    referral_source: provider.name,
    landing_path: landingPath,
    ...(provider.channel === "ai_search" && { ai_source: provider.name }),
  };
}

function clearLegacyStorage() {
  // Older builds also wrote a persistent copy of the last referrer.
  try { window.localStorage.removeItem("bi-last-ai-search-referral"); } catch {}
  try { window.sessionStorage.removeItem("bi-ai-search-referral"); } catch {}
}

export function clearSearchReferral() {
  clearLegacyStorage();
  try { window.sessionStorage.removeItem(sessionKey); } catch {}
}

// Called only after analytics consent. Storage is tab-scoped. The original
// navigation URL survives SPA navigation while a visitor considers consent.
export function captureSearchReferral(): SearchReferral | null {
  if (captured) return null;
  captured = true;
  clearLegacyStorage();
  try {
    const navigation = window.performance?.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
    if (navigation?.type === "reload" || navigation?.type === "back_forward") return null;
    const url = new URL(navigation?.name || window.location.href);
    const domain = document.referrer ? new URL(document.referrer).hostname.replace(/^www\./, "") : "";
    if (domain === "bisolutions.group") return null;

    // A new external or direct arrival replaces the previous referral, even
    // when it is a paid campaign or the source cannot be identified.
    window.sessionStorage.removeItem(sessionKey);
    const provider = detectProvider(domain, url.searchParams);
    if (!provider || !publicPath(url.pathname)) return null;
    const landingPath = url.pathname;
    window.sessionStorage.setItem(sessionKey, JSON.stringify({ source: provider.name, landingPath }));
    return { provider, landingPath };
  } catch {
    // Referrer parsing and storage failures must never interrupt the form.
    return null;
  }
}
