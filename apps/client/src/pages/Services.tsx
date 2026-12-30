import { Link } from "wouter";
import { ArrowDown, ArrowRight, Check, ChevronDown, Globe2, List, Rows3, Search, X, type LucideIcon } from "lucide-react";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { DirectContactPanel } from "@/components/contact/DirectContact";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Seo } from "@/components/seo/Seo";
import { organizationId } from "@/components/seo/consultancy";
import { MentorshipReviews } from "@/components/sections/ReviewsSection";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Button } from "@/components/ui/button";
import { specialistServiceDetails } from "@/data/specialistServiceDetails";
import { serviceGuides } from "@/data/serviceGuides";
import { biOverview, servicesForLocale } from "@/data/serviceNavigation";
import { useLocale, useLocalizedHref } from "@/i18n/LocaleProvider";
import { translatePageCopy } from "@/i18n/localizeDocument";
import { pathForLocale, type Locale } from "@/i18n/config";
import { normalizeSearch } from "@/lib/search";
import { trackEvent } from "@/lib/analytics";
import { CANONICAL_SITE_ORIGIN } from "@/lib/site";
import {
  aiCapabilityPages,
  servicePillarPages,
  type ServicePage,
} from "@/lib/servicePages";

const pillarCopy: Record<string, { number: string; eyebrow: string; example: Record<Locale, string> }> = {
  "business-intelligence-semantic-modeling": {
    number: "01",
    eyebrow: "Business intelligence",
    example: {
      en: "Find out why finance and sales report different revenue totals for the same month.",
      el: "Εντοπίστε γιατί το λογιστήριο και το τμήμα πωλήσεων αναφέρουν διαφορετικά έσοδα για τον ίδιο μήνα.",
      de: "Klären Sie, warum Buchhaltung und Vertrieb für denselben Monat unterschiedliche Umsätze melden.",
    },
  },
  "advanced-analytics-ai": {
    number: "02",
    eyebrow: "Applied AI",
    example: {
      en: "Extract invoice details and send mismatches to a reviewer before anyone approves payment.",
      el: "Αντλήστε στοιχεία από τιμολόγια και στείλτε τις αποκλίσεις για έλεγχο πριν εγκριθεί η πληρωμή.",
      de: "Lesen Sie Rechnungen aus und lassen Sie Abweichungen vor der Zahlungsfreigabe prüfen.",
    },
  },
  "data-strategy-governance": {
    number: "03",
    eyebrow: "Data foundations",
    example: {
      en: "Replace recurring file exports with a data feed that flags missing or duplicate orders.",
      el: "Συνδέστε τα συστήματά σας για να εντοπίζετε παραγγελίες που λείπουν ή έχουν καταχωριστεί δύο φορές.",
      de: "Verbinden Sie Ihre Systeme und prüfen Sie automatisch, ob Bestellungen fehlen oder doppelt vorliegen.",
    },
  },
  "website-app-development": {
    number: "04",
    eyebrow: "Web apps & search visibility",
    example: {
      en: "Decide whether a service page and enquiry form are enough or customers need an app.",
      el: "Δείτε πότε αρκεί μια σελίδα με φόρμα επικοινωνίας και πότε οι πελάτες χρειάζονται εφαρμογή.",
      de: "Prüfen Sie, ob eine Seite mit Anfrageformular genügt oder Ihre Kunden eine Webanwendung brauchen.",
    },
  },
  "content-operations-automation": {
    number: "05",
    eyebrow: "Content systems",
    example: {
      en: "Turn a webinar recording into a short course and a set of practical guides.",
      el: "Μετατρέψτε ένα βιντεοσκοπημένο σεμινάριο σε σύντομα μαθήματα και πρακτικούς οδηγούς.",
      de: "Erstellen Sie aus einer Webinar-Aufzeichnung einen kurzen Kurs und praktische Leitfäden."
    },
  },
  "data-career-enablement-mentorship": {
    number: "06",
    eyebrow: "Capability development",
    example: {
      en: "Practise a reporting task as a team or get individual feedback on a data portfolio.",
      el: "Εξασκηθείτε ως ομάδα σε μια αναφορά ή ζητήστε ατομική καθοδήγηση για το portfolio σας.",
      de: "Üben Sie im Team an einem Bericht oder holen Sie sich persönliches Feedback zu Ihrem Datenportfolio.",
    },
  },
};

const deliveryFlow = [
  {
    number: "01",
    title: "Diagnostic or roadmap sprint",
    description:
      "Clarify the current state, priority decisions, delivery risks, and the most valuable next move.",
    need: "advisory-sprint",
  },
  {
    number: "02",
    title: "Implementation project",
    description:
      "Design, build, validate, and hand over a complete solution around a defined operational outcome.",
    need: "project-implementation",
  },
  {
    number: "03",
    title: "Fractional data and AI leadership",
    description:
      "Add senior direction for roadmaps, architecture, vendors, governance, investment, and executive decisions.",
    need: "fractional-leadership",
  },
  {
    number: "04",
    title: "Managed operations and support",
    description:
      "Keep dashboards, data workflows, and AI systems reliable through monitoring, releases, support, and optimization.",
    need: "managed-operations",
  },
  {
    number: "05",
    title: "Team enablement or mentorship",
    description:
      "Build lasting capability through role-based workshops, office hours, practical training, or one-to-one guidance.",
    need: "team-enablement",
  },
];

const listedServices = [
  ...servicePillarPages.map(({ title, path, slug }) => ({
    title,
    path: slug === "business-intelligence-semantic-modeling" ? biOverview : path,
  })),
  ...aiCapabilityPages.map(({ navLabel, path }) => ({ title: navLabel, path })),
];

const serviceNavigation = [
  ...servicePillarPages.map((service) => ({
    id: service.slug,
    label: service.shortTitle,
  })),
  { id: "ways-to-work-together", label: "Ways to work together" },
];

function servicesStructuredData(locale: Locale) {
  const services = locale === "en" ? [...listedServices, ...specialistServiceDetails] : listedServices;
  const pageUrl = CANONICAL_SITE_ORIGIN + pathForLocale("/services", locale);
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": `${pageUrl}#services`,
    mainEntityOfPage: { "@id": `${pageUrl}#webpage` },
    numberOfItems: services.length,
    name: overviewCopy[locale].title,
    description: overviewCopy[locale].description,
    itemListElement: services.map(({ title, path }, index) => {
      const url = `${CANONICAL_SITE_ORIGIN}${pathForLocale(path, locale)}`;
      return {
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "Service",
          "@id": path.includes("#") ? url : `${url}#service`,
          name: translatePageCopy(title, locale),
          url,
          provider: { "@id": organizationId },
        },
      };
    }),
  };
}

const overviewCopy = {
  en: {
    title: "Business Intelligence and AI Services",
    description: "Explore BI and AI services across platforms, from dashboards to invoice checks. See project examples, training options and what affects the cost.",
    eyebrow: "BI and AI agency · Greece",
    heading: "What would you like to fix or build?",
    summary: "We build dashboards, connect data sources and automate tasks like invoice checks. We can work with your current tools or compare alternatives by cost, integration and upkeep.",
    browse: "Find the right service",
    routes: [
      ["Build a dashboard", biOverview],
      ["Connect data sources", "/services/data-strategy-cloud"],
      ["Automate a workflow", "/services/ai-automation"],
      ["Check an invoice", "/services/ai-document-processing#invoice-check"],
    ],
  },
  el: {
    title: "Υπηρεσίες επιχειρηματικής ευφυΐας και AI",
    description: "Δείτε έργα BI και AI σε διαφορετικές πλατφόρμες, από dashboards έως ελέγχους τιμολογίων. Μάθετε τι επηρεάζει το κόστος και πώς εκπαιδεύουμε την ομάδα σας.",
    eyebrow: "Εταιρεία BI και AI · Ελλάδα",
    heading: "Τι θέλετε να βελτιώσετε ή να δημιουργήσετε;",
    summary: "Δημιουργούμε dashboards, συνδέουμε πηγές δεδομένων και αυτοματοποιούμε εργασίες όπως ο έλεγχος τιμολογίων. Αξιοποιούμε τα εργαλεία που ήδη έχετε ή συγκρίνουμε εναλλακτικές με βάση το κόστος, τη διασύνδεση και τη συντήρηση.",
    browse: "Βρείτε την κατάλληλη υπηρεσία",
    routes: [
      ["Νέο dashboard", biOverview],
      ["Σύνδεση πηγών δεδομένων", "/services/data-strategy-cloud"],
      ["Αυτοματοποίηση εργασιών", "/services/ai-automation"],
      ["Έλεγχος τιμολογίων", "/services/ai-automation#invoice-check"],
    ],
  },
  de: {
    title: "Leistungen für Business Intelligence und KI",
    description: "Entdecken Sie plattformunabhängige BI- und KI-Lösungen für Dashboards und Rechnungsprüfung. Erfahren Sie, wovon die Projektkosten abhängen.",
    eyebrow: "Agentur für BI und KI · Griechenland",
    heading: "Was möchten Sie verbessern oder neu entwickeln?",
    summary: "Wir erstellen Dashboards, verbinden Datenquellen und automatisieren Aufgaben wie die Rechnungsprüfung. Wir nutzen Ihre vorhandene Software oder vergleichen Alternativen nach Kosten, Integration und Wartungsaufwand.",
    browse: "Passende Leistung finden",
    routes: [
      ["Dashboard erstellen", biOverview],
      ["Datenquellen verbinden", "/services/data-strategy-cloud"],
      ["Ablauf automatisieren", "/services/ai-automation"],
      ["Rechnungen prüfen", "/services/ai-automation#invoice-check"],
    ],
  },
};

const browserCopy = {
  en: { compact: "Compact", details: "Details", view: "Service view", search: "Search services", placeholder: "Search services or capabilities…", clear: "Clear search", empty: "No services match your search.", results: "Results" },
  el: { compact: "Σύνοψη", details: "Αναλυτικά", view: "Προβολή υπηρεσιών", search: "Αναζήτηση υπηρεσιών", placeholder: "Αναζήτηση υπηρεσιών ή δυνατοτήτων…", clear: "Καθαρισμός αναζήτησης", empty: "Δεν βρέθηκαν υπηρεσίες για αυτή την αναζήτηση.", results: "Αποτελέσματα" },
  de: { compact: "Kompakt", details: "Details", view: "Leistungsansicht", search: "Leistungen durchsuchen", placeholder: "Leistungen oder Kompetenzen suchen…", clear: "Suche löschen", empty: "Keine Leistungen entsprechen Ihrer Suche.", results: "Treffer" },
};

function matchesText(values: string[], query: string, locale: Locale) {
  return normalizeSearch(values.flatMap((value) => [value, translatePageCopy(value, locale)]).join(" ")).includes(query);
}

function ServiceGuideLink({ slug }: { slug: string }) {
  const { locale } = useLocale();
  const guide = serviceGuides[slug];
  if (!guide) return null;
  return (
    <Link href={guide.href} className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-gray-950 underline decoration-gray-400 underline-offset-4">
      {guide.label[locale]} <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0" />
    </Link>
  );
}

function matchesService(service: ServicePage, query: string, locale: Locale) {
  if (!query) return true;
  return matchesText([
    service.title, service.shortTitle, service.navLabel, service.description,
    serviceGuides[service.slug]?.label[locale] ?? "",
    pillarCopy[service.slug]?.example[locale] ?? "", ...service.items, ...service.outcomes,
    ...service.keywords, ...(service.techStack ?? []),
  ], query, locale);
}

type ChapterProps = {
  service: ServicePage;
  expanded: boolean;
  hidden: boolean;
  onToggle: (open: boolean) => void;
};

function ServiceSection({ id, number, eyebrow, title, icon: Icon, expanded, hidden, onToggle, children }: {
  id: string;
  number?: string;
  eyebrow: string;
  title: string;
  icon?: LucideIcon;
  expanded: boolean;
  hidden: boolean;
  onToggle: (open: boolean) => void;
  children: ReactNode;
}) {
  const { locale } = useLocale();
  const pillar = servicePillarPages.find((service) => service.slug === id);
  const detailPath = id === "advanced-analytics-ai" ? "/services/ai-automation" : pillar?.path;
  const detail = servicesForLocale(locale).find((link) => link.href === detailPath);
  return (
    <section id={id} hidden={hidden} className="service-section surface-card">
      <div className="service-section__eyebrow flex items-center gap-3 text-gray-500">
        {number && <span className="shrink-0 whitespace-nowrap font-mono text-xs tracking-[0.2em]">{number} / 06</span>}
        {Icon && <Icon aria-hidden="true" className="h-4 w-4 shrink-0" />}
        <p className="text-xs font-semibold uppercase tracking-[0.16em]">{eyebrow}</p>
      </div>
      <details open={expanded} onToggle={(event) => onToggle(event.currentTarget.open)}>
        <summary tabIndex={0} className="service-section__summary">
          <h2 className="service-section__title section-title">
            <span>{title}</span>
            <ChevronDown aria-hidden="true" className="service-section__chevron h-5 w-5 shrink-0" />
          </h2>
        </summary>
        <div className="service-section__content">{children}</div>
      </details>
      {detail && (
        <div className="mx-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-1 border-t border-gray-950/15 py-3">
          <Link href={detail.href + "#buyer-question"} onClick={() => trackEvent("service_card_click", { locale, target: detail.href, placement: "catalogue_example" })} className="inline-flex min-h-11 max-w-2xl items-center gap-2 text-sm leading-relaxed text-gray-700 underline-offset-4 hover:underline">
            {pillarCopy[id].example[locale]} <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0" />
          </Link>
          <Link href={detail.href} onClick={() => trackEvent("service_card_click", { locale, target: detail.href, placement: "catalogue_detail" })} className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-gray-950 underline decoration-gray-400 underline-offset-4">
            {id === "business-intelligence-semantic-modeling"
              ? { en: "Power BI consulting", el: "Συμβουλευτική Power BI", de: "Power BI-Beratung" }[locale]
              : detail.name} <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0" />
          </Link>
        </div>
      )}
    </section>
  );
}

function ServiceChapter({ service, expanded, hidden, onToggle }: ChapterProps) {
  const { locale } = useLocale();
  const copy = pillarCopy[service.slug];
  const training = service.slug === "data-career-enablement-mentorship";
  const enquiries = training ? [
    { need: "team-enablement", label: locale === "el" ? "Συζητήστε την εκπαίδευση της ομάδας σας" : locale === "de" ? "Teamschulung besprechen" : "Discuss team training" },
    { need: "career-mentorship", label: locale === "el" ? "Συζητήστε το ατομικό mentoring" : locale === "de" ? "Persönliches Mentoring besprechen" : "Discuss individual mentorship" },
  ] : [{ need: undefined, label: "Discuss this service" }];
  return (
    <ServiceSection id={service.slug} number={copy.number} eyebrow={copy.eyebrow} title={service.title} icon={service.icon} expanded={expanded} hidden={hidden} onToggle={onToggle}>
      <ScrollReveal width="100%">
        <div>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-gray-600">
            {service.description}
          </p>
          <ServiceGuideLink slug={service.slug} />
          {service.slug === "website-app-development" && (
            <Link href="/projects" className="mt-2 flex min-h-11 w-fit items-center gap-2 text-sm font-semibold text-gray-950 underline underline-offset-4">
              {locale === "el" ? "Δείτε όλα τα έργα ιστοσελίδων & εφαρμογών" : locale === "de" ? "Alle Website- & App-Projekte entdecken" : "Explore all website & app projects"}
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          )}

          <div className="mt-12 grid gap-10 xl:grid-cols-[minmax(0,1.15fr)_minmax(18rem,0.85fr)]">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-500">
                  What we can deliver
                </p>
                <ol className="mt-5 divide-y divide-gray-950/15 border-y border-gray-950/15">
                  {service.items.map((item, index) => (
                    <li
                      key={item}
                      className="grid grid-cols-[2.25rem_1fr] gap-4 py-5 text-base leading-relaxed text-gray-700"
                    >
                      <span className="font-mono text-xs text-gray-400">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="border-l border-gray-950/15 pl-6 md:pl-8">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-500">
                  What should improve
                </p>
                <ul className="mt-5 space-y-5">
                  {service.outcomes.slice(0, 3).map((outcome) => (
                    <li
                      key={outcome}
                      className="flex gap-3 text-sm leading-relaxed text-gray-700"
                    >
                      <Check
                        aria-hidden="true"
                        className="mt-0.5 h-4 w-4 shrink-0"
                      />
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ul>

                {service.techStack && (
                  <div className="mt-9">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-500">
                      Typical stack
                    </p>
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {service.techStack.map((technology) => (
                        <li
                          key={technology}
                          className="rounded-full border border-gray-950/15 px-3 py-1.5 text-xs font-medium text-gray-700"
                        >
                          {technology}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="mt-9 grid justify-items-start gap-1">
                  {enquiries.map(({ need, label }) => (
                    <Link
                      key={need ?? service.slug}
                      href={`/start-a-project?source=services&service=${service.slug}${need ? `&need=${need}` : ""}`}
                      onClick={() => trackEvent("contact_cta_click", { placement: "services_chapter", locale, service: service.slug, selected_need: need })}
                      className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-gray-950 underline decoration-gray-400 underline-offset-4"
                    >
                      {label}<ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0" />
                    </Link>
                  ))}
                </div>
                {training && (
                  <div id="mentorship-reviews" className="mt-8 scroll-mt-28"><MentorshipReviews /></div>
                )}
              </div>
          </div>
        </div>
      </ScrollReveal>
    </ServiceSection>
  );
}

function AiChapter({ service, expanded, hidden, onToggle, query }: ChapterProps & { query: string }) {
  const { locale } = useLocale();
  const matchingCapabilities = aiCapabilityPages.filter((capability) => matchesService(capability, query, locale));
  return (
    <ServiceSection id={service.slug} number="02" eyebrow="Applied AI" title={service.title} icon={service.icon} expanded={expanded} hidden={hidden} onToggle={onToggle}>
      <div>
        <ScrollReveal width="100%">
          <div>
            <p className="mt-6 max-w-3xl text-lg leading-relaxed text-gray-600">
              {service.description}
            </p>
          </div>
        </ScrollReveal>

        <div className="mt-16 border-y border-gray-950/15">
          {aiCapabilityPages.map((capability, index) => {
            const CapabilityIcon = capability.icon;

            return (
                <article
                  key={capability.slug}
                  id={capability.slug}
                  hidden={query !== "" && matchingCapabilities.length > 0 && !matchingCapabilities.includes(capability)}
                  className="scroll-mt-28 grid gap-5 border-b border-gray-950/15 py-7 last:border-b-0 md:grid-cols-[3rem_3rem_minmax(0,0.8fr)_minmax(0,1.2fr)] md:items-start md:gap-7"
                >
                  <span className="font-mono text-xs text-gray-400">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <CapabilityIcon
                    aria-hidden="true"
                    className="h-5 w-5 text-gray-500"
                  />
                  <h3 className="card-title text-gray-950">
                    {capability.navLabel}
                  </h3>
                  <div>
                    <p className="text-base leading-relaxed text-gray-600">
                      {capability.description}
                    </p>
                    <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-gray-700">
                      {capability.items.slice(0, 2).map((item) => (
                        <li key={item} className="flex gap-2">
                          <span aria-hidden="true" className="text-gray-400">
                            —
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                    <ServiceGuideLink slug={capability.slug} />
                  </div>
                </article>
            );
          })}
        </div>

        <ScrollReveal width="100%">
          <div className="content-panel mt-12 grid gap-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
            <div>
              <div className="flex items-center gap-3 text-gray-500">
                <Globe2 aria-hidden="true" className="h-4 w-4" />
                <p className="text-xs font-semibold uppercase tracking-[0.2em]">
                  International delivery
                </p>
              </div>
              <h3 className="card-title mt-4 text-gray-950">
                AI consulting for organizations worldwide
              </h3>
              <p className="mt-3 max-w-3xl text-sm leading-relaxed text-gray-600">
                Senior-led delivery for international organizations, adapted to
                their operating environment, governance requirements, and
                adoption realities.
              </p>
            </div>
            <Button
              asChild
              className="rounded-full bg-gray-950 px-6 text-white hover:bg-gray-800"
            >
              <Link href="/start-a-project?source=services&service=advanced-analytics-ai" onClick={() => trackEvent("contact_cta_click", { placement: "services_chapter", locale, service: service.slug })}>
                Discuss an AI project
                <ArrowRight aria-hidden="true" className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </ScrollReveal>
      </div>
    </ServiceSection>
  );
}

export default function Services() {
  const { locale } = useLocale();
  const structuredData = useMemo(() => servicesStructuredData(locale), [locale]);
  const localizedHref = useLocalizedHref();
  const copy = browserCopy[locale];
  const overview = overviewCopy[locale];
  const [query, setQuery] = useState("");
  const [expandedSections, setExpandedSections] = useState<string[]>([]);
  const searchRef = useRef<HTMLInputElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);
  const pendingAnchor = useRef<{ target: string; section: string } | null>(null);

  const matchingSections = (search: string) => [
    ...servicePillarPages.filter((service) => matchesService(service, search, locale) ||
      (service.slug === "advanced-analytics-ai" && aiCapabilityPages.some((capability) => matchesService(capability, search, locale))))
      .map((service) => service.slug),
    ...(matchesText(["Ways to work together", "Choose the level of support the work actually needs.", ...deliveryFlow.flatMap((item) => [item.title, item.description])], search, locale) ? ["ways-to-work-together"] : []),
  ];
  const search = normalizeSearch(query.trim());
  const visibleSections = matchingSections(search);
  const specialists = locale === "en"
    ? specialistServiceDetails.filter((item) => !search || matchesText([item.title, item.heading, item.description, ...item.fit], search, locale))
    : [];
  const searchResults = visibleSections.length + specialists.length;
  const allExpanded = serviceNavigation.every((section) => expandedSections.includes(section.id));
  const setSectionOpen = (id: string, open: boolean) => setExpandedSections((current) => {
    if (current.includes(id) === open) return current;
    return open ? [...current, id] : current.filter((value) => value !== id);
  });
  const updateSearch = (value: string) => {
    setQuery(value);
    const normalized = normalizeSearch(value.trim());
    setExpandedSections(normalized ? matchingSections(normalized) : []);
    if (resultsRef.current) {
      const top = resultsRef.current.getBoundingClientRect().top + window.scrollY;
      if (window.scrollY > top) resultsRef.current.scrollIntoView({ block: "start", behavior: "instant" });
    }
  };
  const clearSearch = () => { updateSearch(""); searchRef.current?.focus({ preventScroll: true }); };

  useEffect(() => {
    const revealAnchor = (target = window.location.hash.slice(1)) => {
      const section = target === "mentorship-reviews" ? "data-career-enablement-mentorship"
        : serviceNavigation.some((item) => item.id === target) ? target
        : aiCapabilityPages.some((item) => item.slug === target) ? "advanced-analytics-ai" : null;
      if (!section) return;
      pendingAnchor.current = { target, section };
      setQuery("");
      setExpandedSections((current) => current.includes(section) ? [...current] : [...current, section]);
    };
    const handleHashChange = () => revealAnchor();
    const handleAnchorClick = (event: MouseEvent) => {
      if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      const anchor = event.target instanceof Element ? event.target.closest("a[href]") : null;
      if (!(anchor instanceof HTMLAnchorElement)) return;
      const destination = new URL(anchor.href, window.location.href);
      if (destination.origin === window.location.origin &&
          destination.pathname.replace(/\/$/, "") === window.location.pathname.replace(/\/$/, "") &&
          destination.hash && destination.hash === window.location.hash) {
        revealAnchor(destination.hash.slice(1));
      }
    };
    revealAnchor();
    window.addEventListener("hashchange", handleHashChange);
    document.addEventListener("click", handleAnchorClick, true);
    return () => {
      window.removeEventListener("hashchange", handleHashChange);
      document.removeEventListener("click", handleAnchorClick, true);
    };
  }, []);

  useEffect(() => {
    const pending = pendingAnchor.current;
    if (!pending || !expandedSections.includes(pending.section)) return;
    pendingAnchor.current = null;
    const frame = requestAnimationFrame(() => document.getElementById(pending.target)?.scrollIntoView({
      block: "start",
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    }));
    return () => cancelAnimationFrame(frame);
  }, [expandedSections]);

  return (
    <div className="services-page min-h-screen bg-[var(--surface-paper)] font-sans text-foreground" data-view={allExpanded ? "details" : "compact"}>
      <Seo
        title={overview.title}
        description={overview.description}
        path="/services"
        structuredData={structuredData}
      />
      <Navbar />
      <main className="page-main">
        <section className="site-container">
          <div className="services-hero content-panel overflow-hidden border-gray-950 bg-gray-950 text-white">
            <div className="w-full">
              <div className="services-hero__layout grid gap-12 lg:grid-cols-[minmax(0,1.25fr)_minmax(20rem,0.75fr)] lg:items-end">
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-white/50">
                    {overview.eyebrow}
                  </p>
                  <h1 className="services-hero__title page-title mt-6 break-words">
                    {overview.heading}
                  </h1>
                  <div className="mt-5 grid gap-x-6 sm:grid-cols-2">
                    {overview.routes.map(([label, href]) => (
                      <a key={href} href={localizedHref(href)}
                        onClick={() => trackEvent("service_card_click", { locale, target: href, placement: "catalogue_intro" })}
                        className="flex min-h-11 items-center justify-between gap-2 border-t border-white/25 py-2 text-sm font-semibold text-white underline-offset-4 hover:underline">
                        {label}<ArrowRight aria-hidden="true" className="size-4 shrink-0" />
                      </a>
                    ))}
                  </div>
                </div>
                <div className="max-w-xl lg:pb-2">
                  <p className="services-hero__description text-lg leading-relaxed text-white/65 md:text-xl">
                    {overview.summary}
                  </p>
                  <div className="mt-7 flex flex-wrap gap-3">
                    <Button
                      asChild
                      className="rounded-full bg-white px-7 text-black hover:bg-white/90"
                    >
                      <Link href="/start-a-project?source=services" onClick={() => trackEvent("contact_cta_click", { placement: "services_intro", locale })}>
                        Start a project
                        <ArrowRight
                          aria-hidden="true"
                          className="ml-2 h-4 w-4"
                        />
                      </Link>
                    </Button>
                    <a
                      href="#service-index"
                      className="inline-flex min-h-10 items-center gap-2 rounded-full border border-white/20 px-5 py-2 text-center text-sm font-semibold text-white transition-colors hover:bg-white/10"
                    >
                      {overview.browse}
                      <ArrowDown aria-hidden="true" className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <nav
              aria-label="Services on this page"
              className="services-hero__index mt-16 grid scroll-mt-28 border-t border-white/15 sm:grid-cols-2 xl:grid-cols-6"
            >
              {servicePillarPages.map((service, index) => (
                <a
                  key={service.slug}
                  href={`#${service.slug}`}
                  className="group flex items-center justify-between gap-5 border-b border-white/15 py-5 text-sm font-semibold text-white/75 transition-colors hover:text-white sm:px-5 sm:first:pl-0 xl:border-b-0 xl:border-r xl:last:border-r-0"
                >
                  <span>
                    <span className="mr-3 font-mono text-xs text-white/60">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {service.shortTitle}
                  </span>
                  <ArrowDown
                    aria-hidden="true"
                    className="h-4 w-4 transition-transform group-hover:translate-y-1"
                  />
                </a>
              ))}
            </nav>
          </div>
        </section>
        <div className="site-container section-gap">
          <div id="service-index" className="catalog-toolbar services-toolbar">
            <div className="relative min-w-0">
              <label htmlFor="service-search" className="sr-only">{copy.search}</label>
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-500" aria-hidden="true" />
              <input ref={searchRef} id="service-search" type="search" value={query} onChange={(event) => updateSearch(event.target.value)} placeholder={copy.placeholder} aria-controls="service-results" className="form-control pl-11 pr-14" />
              {query && <button type="button" onClick={clearSearch} aria-label={copy.clear} className="absolute right-1 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full text-gray-600 hover:text-black"><X className="h-4 w-4" aria-hidden="true" /></button>}
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div role="group" aria-label={copy.view} className="flex gap-2">
                <Button type="button" variant={allExpanded ? "outline" : "default"} aria-pressed={!allExpanded} aria-controls="service-results" className="px-3" onClick={() => setExpandedSections([])}><List aria-hidden="true" />{copy.compact}</Button>
                <Button type="button" variant={allExpanded ? "default" : "outline"} aria-pressed={allExpanded} aria-controls="service-results" className="px-3" onClick={() => setExpandedSections(serviceNavigation.map((section) => section.id))}><Rows3 aria-hidden="true" />{copy.details}</Button>
              </div>
              <p role="status" aria-live="polite" aria-atomic="true" className="whitespace-nowrap text-xs text-gray-600">{search ? `${copy.results} · ${searchResults}` : ""}</p>
            </div>
          </div>
          <div ref={resultsRef} id="service-results" className="services-list">
            {servicePillarPages.map((service) => {
              const props = { service, expanded: expandedSections.includes(service.slug), hidden: !visibleSections.includes(service.slug), onToggle: (open: boolean) => setSectionOpen(service.slug, open) };
              return service.slug === "advanced-analytics-ai" ? <AiChapter key={service.slug} {...props} query={search} /> : <ServiceChapter key={service.slug} {...props} />;
            })}
            {specialists.length > 0 && (
              <section aria-labelledby="specialist-engagements">
                <h2 id="specialist-engagements" className="section-title">Specialist engagements</h2>
                <div className="mt-8 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
                  {specialists.map((service) => (
                    <Link key={service.slug} href={service.path} className="group border-t border-gray-950/20 py-6">
                      <h3 className="flex items-start justify-between gap-4 font-heading text-lg font-bold tracking-tight underline-offset-4 group-hover:underline">{service.title}<ArrowRight aria-hidden="true" className="mt-1 h-4 w-4 shrink-0" /></h3>
                      <p className="mt-3 text-sm leading-relaxed text-gray-700">{service.description}</p>
                    </Link>
                  ))}
                </div>
              </section>
            )}
            <ServiceSection id="ways-to-work-together" eyebrow="Ways to work together" title="Choose the level of support the work actually needs." expanded={expandedSections.includes("ways-to-work-together")} hidden={!visibleSections.includes("ways-to-work-together")} onToggle={(open) => setSectionOpen("ways-to-work-together", open)}>
              <div className="service-delivery-grid grid border-y border-gray-950/15 md:grid-cols-2 2xl:grid-cols-3 min-[2200px]:grid-cols-5">
                {deliveryFlow.map((item) => (
                  <ScrollReveal key={item.number} width="100%">
                    <article className="flex h-full flex-col border-b border-gray-950/15 py-8 md:px-6 min-[2200px]:min-h-80 min-[2200px]:border-b-0 min-[2200px]:border-r min-[2200px]:first:pl-0 min-[2200px]:last:border-r-0">
                      <p className="font-mono text-xs text-gray-400">
                        {item.number}
                      </p>
                      <h3 className="card-title mt-8 text-gray-950">
                        {item.title}
                      </h3>
                      <p className="mt-4 max-w-sm text-base leading-relaxed text-gray-600">
                        {item.description}
                      </p>
                      <Link
                        href={`/start-a-project?source=services-engagement&need=${item.need}`}
                        onClick={() => trackEvent("contact_cta_click", { placement: "services_engagement", locale, selected_need: item.need })}
                        className="mt-8 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-gray-950 underline decoration-gray-400 underline-offset-4 min-[2200px]:mt-auto"
                      >
                        Discuss this option
                        <ArrowRight aria-hidden="true" className="h-4 w-4" />
                      </Link>
                    </article>
                  </ScrollReveal>
                ))}
              </div>
            </ServiceSection>
            {searchResults === 0 && <div className="content-panel text-center"><p>{copy.empty}</p><Button type="button" variant="outline" className="mt-4" onClick={clearSearch}>{copy.clear}</Button></div>}
          </div>
        </div>
        <section className="bg-[#0a0b0d] py-20 text-white md:py-24">
          <ScrollReveal width="100%">
            <div className="site-container grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.67fr)] lg:items-center">
              <div className="max-w-4xl">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/50">
                  Not sure where your need belongs?
                </p>
                <h2 className="section-title mt-5 text-white">
                  Tell us what should become clearer, faster, stronger, or
                  easier to use.
                </h2>
                {locale === "en" && (
                  <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-sm underline underline-offset-4">
                    <Link href="/us/power-bi-consulting">Power BI consulting for US teams</Link>
                    <Link href="/us/ai-automation">AI automation for US teams</Link>
                    <Link href="/ca/power-bi-consulting">Power BI consulting for Canadian teams</Link>
                  </div>
                )}
              </div>
              <DirectContactPanel placement="services" projectHref={localizedHref("/start-a-project?source=services-final")} />
            </div>
          </ScrollReveal>
        </section>
      </main>
      <Footer />
    </div>
  );
}
