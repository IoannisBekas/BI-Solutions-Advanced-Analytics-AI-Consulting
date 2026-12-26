import {
  captureSearchReferral, clearSearchReferral, measurementLanding, referralFields,
  rememberInternalDestination, storedSearchReferral,
} from "./referralTracking";
import { serviceFamilyFor } from "./leadAttribution";
import { splitLocaleFromPath } from "../i18n/config";

type AnalyticsWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
};

// Do not inherit the old analytics-only consent for advertising measurement.
export const COOKIE_CONSENT_KEY = "bi-measurement-consent-v2";
export const GA_ID = "G-M1276CBX6M";
export const ADS_ID = "AW-18432612818";
export const LEAD_CONVERSION = `${ADS_ID}/QZdDCIrolO8cENKzrdVE`;
export type MeasurementConsent = { analytics: boolean; ads: boolean };
export const ADVANCED_MEASUREMENT = import.meta.env?.VITE_GOOGLE_CONSENT_MODE_ADVANCED === "true";
const DENIED_CONSENT: MeasurementConsent = { analytics: false, ads: false };

function isProductionMeasurementHost() {
  return typeof window !== "undefined" &&
    ["bisolutions.group", "www.bisolutions.group"].includes(window.location.hostname);
}

export function readMeasurementConsent(): MeasurementConsent | null {
  if (typeof window === "undefined") return null;
  try {
    const stored = JSON.parse(window.localStorage.getItem(COOKIE_CONSENT_KEY) || "null");
    if (!stored || typeof stored.analytics !== "boolean" || typeof stored.ads !== "boolean" ||
        typeof stored.savedAt !== "number" || Date.now() - stored.savedAt > 180 * 86400000) return null;
    return { analytics: stored.analytics, ads: stored.ads };
  } catch {
    return null;
  }
}

export function saveMeasurementConsent(consent: MeasurementConsent): boolean {
  try {
    window.localStorage.setItem(COOKIE_CONSENT_KEY, JSON.stringify({ ...consent, savedAt: Date.now() }));
    return true;
  } catch {
    return false;
  }
}

function consentSignals(consent: MeasurementConsent) {
  return {
    analytics_storage: consent.analytics ? "granted" : "denied",
    ad_storage: consent.ads ? "granted" : "denied",
    ad_user_data: consent.ads ? "granted" : "denied",
    ad_personalization: "denied",
  };
}

// A visitor can reach the form before opting in. Use the original document
// for arrival metrics and the visitor's actual selection for subsequent leads.
function landingDimensions(path: string) {
  const family = serviceFamilyFor(path);
  return { locale: splitLocaleFromPath(path).locale, ...(family && { service_family: family }) };
}

export function initializeMeasurement() {
  if (!isProductionMeasurementHost()) return;
  const savedConsent = readMeasurementConsent();
  const consent = savedConsent ?? DENIED_CONSENT;
  if (!ADVANCED_MEASUREMENT && !consent.analytics && !consent.ads) return;
  const analyticsWindow = window as AnalyticsWindow;
  if (analyticsWindow.gtag) return;
  analyticsWindow.dataLayer = analyticsWindow.dataLayer || [];
  analyticsWindow.gtag = function () {
    // Use the Arguments queue format from Google's installation snippet.
    analyticsWindow.dataLayer?.push(arguments);
  };
  const gtag = analyticsWindow.gtag;
  gtag("consent", "default", {
    ...consentSignals(DENIED_CONSENT),
    ...(ADVANCED_MEASUREMENT && !savedConsent ? { wait_for_update: 500 } : {}),
  });
  gtag("set", "ads_data_redaction", true);
  gtag("set", "url_passthrough", false);
  if (savedConsent) gtag("consent", "update", consentSignals(savedConsent));
  gtag("js", new Date());
  const landing = measurementLanding(consent);
  if (consent.analytics || ADVANCED_MEASUREMENT) {
    // Override only the initial view. A config-level page_location would
    // freeze the landing URL on later client-side navigation events.
    gtag("config", GA_ID, {
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      send_page_view: false,
    });
    gtag("event", "page_view", {
      page_location: landing,
      ...(consent.analytics && landingDimensions(new URL(landing).pathname)),
      send_to: GA_ID,
    });
  }
  if (consent.ads || ADVANCED_MEASUREMENT) {
    gtag("config", ADS_ID, {
      allow_enhanced_conversions: false,
      allow_ad_personalization_signals: false,
      page_location: landing,
    });
  }
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${consent.analytics || ADVANCED_MEASUREMENT ? GA_ID : ADS_ID}`;
  document.head.appendChild(script);
}

export function applyMeasurementConsent(consent: MeasurementConsent) {
  if (!isProductionMeasurementHost()) return;
  const analyticsWindow = window as AnalyticsWindow;
  try {
    analyticsWindow.gtag?.("consent", "update", consentSignals(consent));
  } catch {
    // A blocked tag must not prevent local cleanup when permission is withdrawn.
  }
  for (const cookie of document.cookie.split(";")) {
    const name = cookie.split("=")[0].trim();
    if ((!consent.analytics && /^(?:_ga(?:_|$)|_gid$|_gat)/.test(name)) || (!consent.ads && /^_gcl_/.test(name))) {
      const domains = ["", window.location.hostname, `.${window.location.hostname}`];
      if (window.location.hostname.endsWith(".bisolutions.group")) domains.push(".bisolutions.group");
      for (const domain of domains) document.cookie = `${name}=; Max-Age=0; path=/;${domain ? ` domain=${domain};` : ""}`;
    }
  }
  // In basic mode a reload removes tags for products no longer permitted.
  if (!ADVANCED_MEASUREMENT && analyticsWindow.gtag) window.location.reload();
  else initializeMeasurement();
}

function hasAnalyticsConsent() {
  return readMeasurementConsent()?.analytics === true;
}

export function rememberContactNavigation(href: string) {
  if (isProductionMeasurementHost() && hasAnalyticsConsent()) rememberInternalDestination(href);
}

/** Recheck consent at submission time. No raw click identifier leaves the Google tag. */
export function inquiryAttribution(): Record<string, string> {
  if (!isProductionMeasurementHost()) return {};
  const consent = readMeasurementConsent();
  if (!consent?.analytics) return {};
  const visit = storedSearchReferral();
  if (!visit) return {};
  return {
    landing_path: visit.landingPath,
    ...(visit.provider && { referral_source: visit.provider }),
    ...(consent.ads && visit.clickType && { click_type: visit.clickType }),
    ...visit.campaign,
  };
}

// Run on document load and consent changes, never on client-side route changes.
export function syncSearchAttribution() {
  if (!isProductionMeasurementHost()) return;
  if (!hasAnalyticsConsent()) {
    clearSearchReferral();
    return;
  }
  const referral = captureSearchReferral(readMeasurementConsent()?.ads === true);
  if (referral) {
    const fields = { ...referralFields(referral), ...landingDimensions(referral.landingPath) };
    trackEvent(fields.referral_channel === "ai_search" ? "ai_search_referral" : "search_referral", fields);
  }
}

// Only call after a successful enquiry response; never pass form contents.
export function trackLeadConversion(inquiryId?: string) {
  if (!isProductionMeasurementHost()) return;
  const adsAllowed = readMeasurementConsent()?.ads === true;
  if (!adsAllowed && !ADVANCED_MEASUREMENT) return;
  try {
    initializeMeasurement();
    (window as AnalyticsWindow).gtag?.("event", "conversion", {
      send_to: LEAD_CONVERSION,
      value: 1.0,
      currency: "EUR",
      ...(adsAllowed && inquiryId ? { transaction_id: inquiryId } : {}),
    });
  } catch {
    // Blocked measurement must not turn a delivered enquiry into a form error.
  }
}

export type AnalyticsParams = Record<
  string,
  string | number | boolean | null | undefined
>;

const attributedEvents = new Set([
  "contact_click", "contact_cta_click", "hero_intent_submit", "article_to_contact",
  "insights_cta_click", "case_study_cta_click", "us_service_inquiry_click",
  "contact_form_start", "contact_form_attempt", "contact_form_error", "contact_form_submit",
  "restaurant_cta_click", "restaurant_form_start", "restaurant_form_step",
  "restaurant_form_error", "restaurant_form_submit", "generate_lead",
  "homepage_service_click", "service_card_click", "article_to_service", "nav_click",
  "service_example_click", "service_brief_download",
  "case_study_open", "case_worksheet_download", "case_reference_copy",
  "review_directory_click", "reference_open", "reference_link_copy",
]);

type ConfirmedEnquiry =
  | { form_name: "project"; locale: string; selected_need: string; next_step: string; entry_point: string }
  | { form_name: "restaurant"; locale: "el"; landing_page: string };

// Keep existing reports working alongside GA4's recommended lead event. The
// reference belongs only in the separately consented Ads deduplication field.
const countedInquiries = new Set<string>();
export function trackConfirmedEnquiry(inquiryId: string, details: ConfirmedEnquiry) {
  if (!isProductionMeasurementHost() || !inquiryId || countedInquiries.has(inquiryId)) return;
  countedInquiries.add(inquiryId);
  trackLeadConversion(inquiryId);
  trackEvent(details.form_name === "project" ? "contact_form_submit" : "restaurant_form_submit", details);
  trackEvent("generate_lead", details);
}

// Acquisition parameters are reserved for the real incoming campaign. Do not
// let proof sources, CTA placement or labels overwrite session attribution.
const acquisitionParameter = /^(?:source|medium|campaign(?:_.*)?|utm_.*|gclid|gbraid|wbraid|dclid|msclkid|fbclid|page_location|page_referrer)$/i;

function eventFields(eventName: string, params: AnalyticsParams): AnalyticsParams {
  const fields: AnalyticsParams = {};
  for (const [key, value] of Object.entries(params)) {
    if (acquisitionParameter.test(key)) continue;
    fields[key] = (key === "target" || key === "destination") && typeof value === "string"
      ? value.split(/[?#]/)[0] : value;
  }
  if (attributedEvents.has(eventName) && !fields.locale) {
    fields.locale = splitLocaleFromPath(window.location.pathname).locale;
  }
  const projectLink = eventName === "nav_click" && typeof fields.destination === "string" &&
    splitLocaleFromPath(fields.destination).path === "/start-a-project";
  const family = serviceFamilyFor(
    params.selected_need, params.need, params.service, params.target, params.destination,
    params.case_study,
    (eventName.startsWith("restaurant_") || params.form_name === "restaurant") && "web-app",
    (eventName === "contact_click" || projectLink) && window.location.pathname,
  );
  if (family || eventName === "generate_lead" || eventName.startsWith("contact_form_")) {
    fields.service_family = family ?? "unspecified";
  }
  return fields;
}

export function trackEvent(
  name: string,
  params: AnalyticsParams = {},
) {
  if (!isProductionMeasurementHost() || !hasAnalyticsConsent()) return false;

  const eventName = name.replace(/[^A-Za-z0-9_]/g, "_");
  try {
    initializeMeasurement();
    const referral = attributedEvents.has(eventName) ? storedSearchReferral() : null;
    const tag = (window as AnalyticsWindow).gtag;
    if (!tag) return false;
    tag("event", eventName, {
      ...eventFields(eventName, params),
      ...(referral && referralFields(referral)),
      send_to: GA_ID,
    });
    return true;
  } catch {
    // Optional measurement must not interrupt navigation or form submission.
    return false;
  }
}

export function trackNavClick(
  label: string,
  destination: string,
  placement: "header" | "mobile_menu" | "footer",
) {
  trackEvent("nav_click", {
    link_label: label,
    destination,
    placement,
  });
}
