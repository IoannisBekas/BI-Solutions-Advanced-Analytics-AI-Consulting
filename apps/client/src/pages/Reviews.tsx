import { useState } from "react";
import { ArrowDown, ArrowRight, ArrowUpRight, Check, ChevronDown, Link2 } from "lucide-react";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { consultancy, directories, organizationId } from "@/components/seo/consultancy";
import { Seo } from "@/components/seo/Seo";
import { caseLinks } from "@/data/caseLinks";
import { servicesForLocale } from "@/data/serviceNavigation";
import { serviceProof } from "@/data/serviceProof";
import { LOCALES, pathForLocale } from "@/i18n/config";
import { useLocale, useLocalizedHref } from "@/i18n/LocaleProvider";
import { trackEvent } from "@/lib/analytics";
import { CANONICAL_SITE_ORIGIN as origin, withSiteBase } from "@/lib/site";

const labels = {
  en: {
    title: "Client Reviews & Project References",
    description: "Explore six examples of BI Solutions Group’s work in Greece and abroad, check the original sources or leave an honest review of your project.",
    headline: "Read client feedback and check the project details",
    intro: "Start with the accounting firm’s review or the founder’s account of the Risenfire reporting project. Each entry identifies the source and what it confirms. If you have worked with us, you can also share feedback.",
    accounting: "Read the accounting firm’s review",
    risenfire: "See the Risenfire project",
    clients: "Read original client reviews", examples: "Explore by service", profiles: "Our company profiles",
    client: "Client project", review: "Published review", internal: "Our own product",
    study: "Read the case study", worksheet: "Try the worksheet", service: "Explore the service",
    share: "Copy reference link", copied: "Link copied", manual: "Copy this link", leave: "Leave a review",
    guidance: "If you worked with us, choose one platform and share your own experience, including anything we could improve. Please leave out private details.",
    verified: "Verified on TechBehemoths",
  },
  el: {
    title: "Αξιολογήσεις πελατών και έργα",
    description: "Δείτε έξι παραδείγματα έργων της BI Solutions Group στην Ελλάδα και στο εξωτερικό, διαβάστε τις αρχικές πηγές ή γράψτε τη δική σας αξιολόγηση.",
    headline: "Διαβάστε τις αξιολογήσεις και δείτε τα έργα",
    intro: "Ξεκινήστε με την αξιολόγηση του λογιστικού γραφείου ή με την περιγραφή του έργου στη Risenfire από τον ιδρυτή μας. Για κάθε έργο αναφέρουμε την πηγή και τι επιβεβαιώνει. Αν συνεργαστήκαμε, μπορείτε να αφήσετε τη δική σας αξιολόγηση.",
    accounting: "Αξιολόγηση λογιστικού γραφείου",
    risenfire: "Το έργο της Risenfire",
    clients: "Διαβάστε τις αρχικές αξιολογήσεις", examples: "Ανά υπηρεσία", profiles: "Εταιρικά προφίλ",
    client: "Έργο πελάτη", review: "Δημοσιευμένη αξιολόγηση", internal: "Δικό μας προϊόν",
    study: "Διαβάστε τη μελέτη περίπτωσης", worksheet: "Δοκιμάστε το φύλλο εργασίας", service: "Δείτε την υπηρεσία",
    share: "Αντιγραφή συνδέσμου", copied: "Ο σύνδεσμος αντιγράφηκε", manual: "Αντιγράψτε τον σύνδεσμο", leave: "Γράψτε αξιολόγηση",
    guidance: "Αν συνεργαστήκαμε, επιλέξτε μία πλατφόρμα και περιγράψτε την εμπειρία σας, μαζί με όσα μπορούμε να βελτιώσουμε. Αποφύγετε προσωπικά ή εμπιστευτικά στοιχεία.",
    verified: "Επαληθευμένο προφίλ στο TechBehemoths",
  },
  de: {
    title: "Bewertungen und Referenzen",
    description: "Sehen Sie sechs Beispiele der BI Solutions Group aus Griechenland und dem Ausland, prüfen Sie die Quellen oder bewerten Sie Ihr eigenes Projekt.",
    headline: "Kundenstimmen und Projekte im Detail",
    intro: "Lesen Sie die Bewertung des Buchhaltungsbüros oder den Bericht unseres Gründers zum Projekt bei Risenfire. Zu jedem Beispiel erfahren Sie, was die jeweilige Quelle belegt. Wenn Sie mit uns gearbeitet haben, können Sie uns auch bewerten.",
    accounting: "Bewertung des Buchhaltungsbüros lesen",
    risenfire: "Zum Projekt bei Risenfire",
    clients: "Kundenbewertungen im Original lesen", examples: "Nach Leistung", profiles: "Unsere Firmenprofile",
    client: "Kundenprojekt", review: "Veröffentlichte Bewertung", internal: "Eigenes Produkt",
    study: "Fallstudie lesen", worksheet: "Arbeitsblatt nutzen", service: "Leistung ansehen",
    share: "Link zur Referenz kopieren", copied: "Link kopiert", manual: "Link kopieren", leave: "Bewertung schreiben",
    guidance: "Wenn wir zusammengearbeitet haben, wählen Sie eine Plattform und schildern Sie Ihre Erfahrung. Was könnten wir verbessern? Lassen Sie persönliche und vertrauliche Angaben weg.",
    verified: "Bei TechBehemoths verifiziert",
  },
};

// Links are public destinations only. A visit gives no information about
// whether somebody submitted a review or how they rated the work.
const reviewDestinations = {
  Clutch: "https://review.clutch.co/review/?provider_id=2757779",
  Sortlist: directories.Sortlist + "/review",
  TechBehemoths: "https://techbehemoths.com/company/review/submit/bi-solutions-group",
};
const textLink = "inline-flex min-h-11 items-center gap-2 text-sm font-semibold underline decoration-gray-300 underline-offset-4 hover:decoration-current";

function CopyReference({ service }: { service: string }) {
  const { locale } = useLocale();
  const t = labels[locale];
  const [state, setState] = useState<"idle" | "copied" | "manual">("idle");
  const url = origin + pathForLocale("/reviews", locale) + "#" + service;
  const record = () => trackEvent("reference_link_copy", { service, locale });
  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setState("copied");
      record();
    } catch {
      setState("manual");
    }
  }
  return (
    <div>
      <button type="button" className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-gray-700 hover:text-black" onClick={copy} data-copy-reference="">
        {state === "copied" ? <Check className="size-4" /> : <Link2 className="size-4" />}
        <span role="status">{state === "copied" ? t.copied : t.share}</span>
      </button>
      {state === "manual" && (
        <input aria-label={t.manual} className="block w-full rounded-lg border p-2 text-sm" readOnly value={url}
          onFocus={event => event.currentTarget.select()} onCopy={record} />
      )}
    </div>
  );
}

export default function Reviews() {
  const { locale } = useLocale();
  const href = useLocalizedHref();
  const t = labels[locale];
  const url = origin + pathForLocale("/reviews", locale);
  const services = servicesForLocale(locale);
  const references = caseLinks.map(({ service, slug }) => {
    const proof = serviceProof[service];
    const nav = services.find(item => item.href === "/services/" + service)!;
    return {
      service, nav, proof, copy: proof.copy[locale], worksheet: "/case-studies/" + slug + "#worksheet",
      study: service === "web-development-seo" ? "/projects/e-synergo" : "/case-studies/" + slug,
    };
  });
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <Seo title={t.title} description={t.description} path="/reviews" translatedLocales={LOCALES}
        structuredData={[
          { "@type": "CollectionPage", mainEntity: { "@id": url + "#references" }, about: { "@id": organizationId } },
          { "@type": "ItemList", "@id": url + "#references", name: t.title, numberOfItems: references.length,
            itemListElement: references.map(({ copy, study }, index) => ({
              "@type": "ListItem", position: index + 1, name: copy.example, url: origin + pathForLocale(study, locale),
            })),
          },
          { "@type": "BreadcrumbList", itemListElement: [
            { "@type": "ListItem", position: 1, name: "BI Solutions Group", item: origin + pathForLocale("/", locale) },
            { "@type": "ListItem", position: 2, name: t.title, item: url },
          ] },
          consultancy(locale),
        ]}
      />
      <Navbar />
      <main id="main-content" className="page-main [overflow-wrap:anywhere]" translate="no" tabIndex={-1}>
        <header className="site-container grid items-center gap-8 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-[var(--brand-accent)]">BI Solutions Group</p>
            <h1 className="page-title mt-5 text-balance max-sm:text-[clamp(2rem,9vw,2.5rem)]">{t.headline}</h1>
            <p className="body-lead mt-5 max-w-2xl text-gray-600">{t.intro}</p>
            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-1">
              <a className={textLink} href={href("/case-studies/accounting-firm-automation")}
                onClick={() => trackEvent("reference_open", { service: "ai-automation", action: "case", locale })}>
                {t.accounting}<ArrowRight className="size-4 shrink-0" />
              </a>
              <a className={textLink} href={href("/case-studies/risenfire-workforce-reporting")}
                onClick={() => trackEvent("reference_open", { service: "power-bi-consulting", action: "case", locale })}>
                {t.risenfire}<ArrowRight className="size-4 shrink-0" />
              </a>
            </div>
          </div>
          <nav aria-label={t.examples} className="rounded-3xl bg-[#141416] px-5 py-5 text-white sm:px-8">
            <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-gray-300">{t.examples}</p>
            <ul className="divide-y divide-white/15">
              {references.map(({ nav, service }) => (
                <li key={service}>
                  <a href={"#" + service} className="group flex min-h-12 items-center justify-between gap-2 py-3 text-sm font-medium hover:underline">
                    {nav.name}<ArrowDown aria-hidden="true" className="size-4 shrink-0 text-gray-400 group-hover:text-white" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </header>
        <div className="mt-10 border-y border-black/10 bg-[var(--surface-paper)]">
          <div className="site-container flex flex-wrap items-center gap-x-7 gap-y-1 py-4">
            <h2 className="mr-auto w-full text-sm font-medium text-gray-600 md:w-auto">{t.profiles}</h2>
            <a className={textLink} href={href("/#homepage-reviews")}>{t.clients}<ArrowRight className="size-4 shrink-0" /></a>
            {Object.entries(directories).map(([name, link]) => (
              <a key={name} href={link} className={textLink} rel="noopener noreferrer" target="_blank"
                data-techbehemoths-verification={name === "TechBehemoths" ? "" : undefined}
                onClick={() => trackEvent("reference_open", { directory: name, action: "profile", locale })}>
                {name === "TechBehemoths" ? t.verified : name}<ArrowUpRight className="size-4 shrink-0" />
              </a>
            ))}
          </div>
        </div>
        <div className="site-container mt-12 grid items-start gap-x-12 gap-y-12 lg:grid-cols-2">
          {references.map(({ service, nav, proof, copy, study, worksheet }) => {
            const external = proof.evidenceHref.startsWith("https://");
            const evidence = external ? proof.evidenceHref : withSiteBase(pathForLocale(proof.evidenceHref, locale === "de" ? "en" : locale));
            const record = (action: string) => trackEvent("reference_open", { service, action, locale });
            return (
              <article id={service} key={service} aria-labelledby={service + "-heading"} className="min-w-0 scroll-mt-28 border-t border-gray-300 pt-6">
                <h2 id={service + "-heading"} className="flex items-center gap-3 text-base font-semibold">
                  <nav.icon className="size-5 shrink-0 text-[var(--brand-accent)]" aria-hidden="true" />{nav.name}
                </h2>
                <p className="mt-6 text-xs font-semibold uppercase tracking-widest text-gray-500">{t[proof.kind]}</p>
                <h3 className="mt-2 text-balance text-2xl font-bold tracking-tight sm:text-3xl">{copy.example}</h3>
                <p className="mt-4 leading-relaxed text-gray-700">{copy.evidence}</p>
                <a className={textLink + " mt-2"} href={evidence} target={external ? "_blank" : undefined}
                  rel={external ? "noopener noreferrer" : undefined} onClick={() => record("source")}>
                  {copy.proofLabel}<ArrowUpRight className="size-4 shrink-0" />
                </a>
                <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1">
                  <a className="inline-flex min-h-11 items-center gap-2 rounded-full bg-black px-5 py-3 text-sm font-semibold text-white hover:bg-gray-800"
                    href={href(study)} onClick={() => record("case")}>{t.study}<ArrowRight className="size-4 shrink-0" /></a>
                  <a className={textLink} href={href(nav.href)} onClick={() => record("service")}>{t.service}</a>
                  <a className={textLink} href={href(worksheet)} onClick={() => record("worksheet")}>{t.worksheet}</a>
                </div>
                {locale === "en" && (service === "power-bi-consulting" || service === "ai-automation") && (
                  <a className={textLink} href={href("/us/" + service)} onClick={() => record("service")}>
                    {service === "power-bi-consulting" ? "Power BI consulting for US teams" : "Invoice automation for US finance teams"}
                    <ArrowRight className="size-4 shrink-0" />
                  </a>
                )}
                <details className="group mt-5 rounded-2xl bg-[var(--surface-paper)] px-5">
                  <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-2 py-3 text-sm font-semibold">
                    {t.leave}<ChevronDown className="size-4 shrink-0 group-open:rotate-180" />
                  </summary>
                  <div className="space-y-3 pb-5 text-sm leading-relaxed text-gray-700">
                    <p>{t.guidance}</p>
                    <p className="border-l-2 border-[var(--brand-accent)] pl-4 font-medium text-gray-950">{copy.reviewPrompt}</p>
                    <div className="flex flex-wrap gap-x-5">
                      {Object.entries(reviewDestinations).map(([name, link]) => (
                        <a key={name} href={link} target="_blank" rel="noopener noreferrer" className={textLink}
                          data-review-directory={name}
                          onClick={() => trackEvent("review_directory_click", { service, directory: name, locale })}>
                          {name}<ArrowUpRight className="size-4" />
                        </a>
                      ))}
                    </div>
                  </div>
                </details>
                <CopyReference key={locale} service={service} />
              </article>
            );
          })}
        </div>
      </main>
      <Footer />
    </div>
  );
}
