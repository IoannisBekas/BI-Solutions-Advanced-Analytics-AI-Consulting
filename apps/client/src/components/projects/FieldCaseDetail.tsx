import { ArrowDown, ArrowRight, Check, ExternalLink } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Seo } from "@/components/seo/Seo";
import { caseLinks } from "@/data/caseLinks";
import type { FieldCase } from "@/data/fieldCases";
import { servicesForLocale } from "@/data/serviceNavigation";
import { LOCALES, LOCALE_TAGS, pathForLocale } from "@/i18n/config";
import { useLocale, useLocalizedHref } from "@/i18n/LocaleProvider";
import { trackEvent } from "@/lib/analytics";
import { CANONICAL_SITE_ORIGIN as origin, withSiteBase } from "@/lib/site";
import { DecisionSheet } from "./DecisionSheet";

const labels = {
  en: {
    home: "Home", review: "From a published review", internal: "Inside BI Solutions Group",
    worksheet: "Try the worksheet", problem: "The challenge", steps: "What the review describes",
    built: "How we approached it", outcome: "What the reviewer reported", result: "What we verified",
    apply: "For your project", reviews: "Read reviews on our site", navigation: "Breadcrumb",
  },
  el: {
    home: "Αρχική", review: "Από δημοσιευμένη αξιολόγηση", internal: "Έργο της BI Solutions Group",
    worksheet: "Δοκιμάστε το φύλλο εργασίας", problem: "Η πρόκληση", steps: "Τι περιγράφει η αξιολόγηση",
    built: "Πώς δουλέψαμε", outcome: "Τι αναφέρει ο συντάκτης της αξιολόγησης", result: "Τι επιβεβαιώσαμε",
    apply: "Για το δικό σας έργο", reviews: "Δείτε τις αξιολογήσεις στον ιστότοπό μας", navigation: "Διαδρομή σελίδας",
  },
  de: {
    home: "Startseite", review: "Aus einer veröffentlichten Bewertung", internal: "Einblick in die BI Solutions Group",
    worksheet: "Arbeitsblatt ausprobieren", problem: "Die Herausforderung", steps: "Was die Bewertung beschreibt",
    built: "Unser Vorgehen", outcome: "Fazit des Verfassers", result: "Was wir geprüft haben",
    apply: "Für Ihr Projekt", reviews: "Bewertungen auf unserer Website lesen", navigation: "Seitenpfad",
  },
};

export function FieldCaseDetail({ study }: { study: FieldCase }) {
  const { locale, t } = useLocale();
  const href = useLocalizedHref();
  const text = study.copy[locale];
  const label = labels[locale];
  const path = "/case-studies/" + study.slug;
  const url = origin + pathForLocale(path, locale);
  const servicePath = "/services/" + study.service;
  const service = servicesForLocale(locale).find(item => item.href === servicePath)!;
  const { need } = caseLinks.find(item => item.slug === study.slug)!;
  const project = "/start-a-project?" + new URLSearchParams({
    need, source: "case-study", service: study.service, context: study.slug,
  });
  const external = study.source.startsWith("https://");
  // The prompt pack catalogue currently has English and Greek editions.
  const source = external ? study.source : pathForLocale(study.source, locale === "de" ? "en" : locale);
  const analytics = { case_study: study.slug, service: study.service, locale };
  const review = study.kind === "review";
  const linkStyle = "inline-flex min-h-11 items-center gap-2 font-semibold underline decoration-gray-300 underline-offset-4 hover:decoration-current";
  const enquiry = (
    <a className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-black px-6 py-3 text-center font-semibold text-white hover:bg-gray-800"
      href={href(project)}
      onClick={() => trackEvent("case_study_cta_click", { ...analytics, action: "start_project", selected_need: need, target: project })}>
      {text.cta} <ArrowRight className="size-4 shrink-0" />
    </a>
  );
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <Seo title={text.seoTitle} description={text.description} path={path} translatedLocales={LOCALES}
        structuredData={[{
          "@context": "https://schema.org", "@type": "CreativeWork", "@id": url + "#case-study",
          mainEntityOfPage: { "@id": url + "#webpage" },
          isPartOf: { "@id": origin + pathForLocale("/projects", locale) + "#webpage" },
          name: text.title, description: text.description, url, inLanguage: LOCALE_TAGS[locale],
          creator: { "@id": origin + "/#organization" }, isBasedOn: new URL(source, origin).href,
          about: [{ "@type": "Service", "@id": origin + pathForLocale(servicePath, locale) + "#service", name: service.name }],
        }, {
          "@context": "https://schema.org", "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: label.home, item: origin + pathForLocale("/", locale) },
            { "@type": "ListItem", position: 2, name: t.nav.caseStudies, item: origin + pathForLocale("/projects", locale) },
            { "@type": "ListItem", position: 3, name: text.shortTitle, item: url },
          ],
        }]}
      />
      <Navbar />
      <main id="main-content" tabIndex={-1} translate="no" className="page-main site-container [overflow-wrap:anywhere]">
        <nav aria-label={label.navigation} className="flex flex-wrap items-center gap-2 text-sm text-gray-600">
          <a href={href("/")}>{label.home}</a><span aria-hidden="true">/</span>
          <a href={href("/projects#case-studies")}>{t.nav.caseStudies}</a><span aria-hidden="true">/</span>
          <span aria-current="page" className="text-gray-950">{text.shortTitle}</span>
        </nav>
        <article className="mt-10">
          <header className="grid items-start gap-8 lg:grid-cols-[1.65fr_1fr] lg:gap-14">
            <div>
              <a href={href(servicePath)} className="inline-flex items-center gap-2 font-semibold text-[var(--brand-accent)]">
                <service.icon className="size-5 shrink-0" /> {service.name}
              </a>
              <h1 className="page-title mt-5 text-gray-950 max-sm:text-[clamp(1.8rem,9vw,2.4rem)]">{text.title}</h1>
              <p className="body-lead reading-width mt-6 text-gray-600">{text.summary}</p>
              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
                {enquiry}
                <a className={linkStyle} href="#worksheet">{label.worksheet}<ArrowDown className="size-4" /></a>
              </div>
            </div>
            <aside className="rounded-3xl bg-[#f5f4f1] p-6 sm:p-8">
              <p className="text-sm font-semibold text-gray-600">{label[study.kind]}</p>
              <h2 className="mt-4 text-2xl font-semibold tracking-tight">{review ? label.outcome : label.result}</h2>
              <p className="mt-3 leading-relaxed">{text.outcome}</p>
              <p className="my-4 border-t border-gray-300 pt-4 text-sm leading-relaxed text-gray-600">{text.limit}</p>
              <a className={linkStyle} href={withSiteBase(source)} target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
                onClick={() => trackEvent("proof_source_click", { ...analytics, proof_source: study.kind, target: source })}>
                {text.sourceLabel}<ExternalLink className="size-4 shrink-0" />
              </a>
              {review && <div><a className={linkStyle + " text-sm"} href={href("/#homepage-reviews")}>{label.reviews}</a></div>}
            </aside>
          </header>
          <section className="mt-14 grid gap-8 border-t border-gray-300 pt-9 lg:grid-cols-[1fr_1.65fr] lg:gap-14">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight">{label.problem}</h2>
              <p className="mt-4 leading-relaxed text-gray-700">{text.problem}</p>
            </div>
            <div>
              <h2 className="text-2xl font-semibold tracking-tight">{review ? label.steps : label.built}</h2>
              <ol className="mt-4 space-y-4">
                {text.steps.map((step, i) => <li className="flex gap-4 leading-relaxed text-gray-700" key={step}>
                  <span className="font-semibold tabular-nums text-[var(--brand-accent)]">0{i + 1}</span><span>{step}</span>
                </li>)}
              </ol>
            </div>
          </section>
          <section className="section-gap">
            <p className="text-sm font-semibold uppercase tracking-widest text-gray-600">{label.apply}</p>
            <h2 className="section-title mt-4 max-w-4xl">{text.question}</h2>
            <ul className="my-6 grid gap-5 md:grid-cols-3">
              {text.checks.map(check => <li key={check} className="border-t border-gray-300 pt-5 leading-relaxed">
                <Check className="mb-3 size-5 text-[var(--brand-accent)]" />{check}
              </li>)}
            </ul>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <a href={href(study.guide)} className={linkStyle}>{text.guideLabel}<ArrowRight className="size-4 shrink-0" /></a>
              {study.slug === "accounting-firm-automation" && (locale === "en" ? (
                <>
                  <a className={linkStyle} href={href("/services/ai-document-processing")}>Try AI document processing<ArrowRight className="size-4 shrink-0" /></a>
                  <a className={linkStyle} href={href("/us/ai-automation")}>Plan a US invoice pilot<ArrowRight className="size-4 shrink-0" /></a>
                </>
              ) : (
                <a className={linkStyle} href={href("/services/ai-automation#invoice-check")}>
                  {locale === "el" ? "Δοκιμάστε τον έλεγχο τιμολογίων" : "Rechnungsprüfung ausprobieren"}<ArrowRight className="size-4 shrink-0" />
                </a>
              ))}
            </div>
          </section>
          <div className="section-gap"><DecisionSheet service={study.service} slug={study.slug} /></div>
          {study.slug === "survey-data-reporting" && (
            <a className={linkStyle + " mt-4"} target="_blank" rel="noopener noreferrer"
              href="https://github.com/IoannisBekas/BI-Solutions-Advanced-Analytics-AI-Consulting/tree/main/docs/survey-reconciliation"
              onClick={() => trackEvent("proof_source_click", { ...analytics, proof_source: "sql_example" })}>
              {{
                en: "Why six yes answers in ten rows can mean 75% · SQLite example",
                el: "Πώς έξι θετικές απαντήσεις σε δέκα γραμμές δίνουν 75% · Παράδειγμα SQLite στα αγγλικά",
                de: "Warum sechs Ja-Antworten in zehn Zeilen 75 % ergeben können · SQLite-Beispiel auf Englisch",
              }[locale]}
              <ExternalLink className="size-4 shrink-0" />
            </a>
          )}
          <div className="mt-10 flex flex-wrap items-center justify-between gap-5">
            <a href={href(servicePath)} className={linkStyle}>{service.name}<ArrowRight className="size-4 shrink-0" /></a>
            {enquiry}
          </div>
        </article>
      </main>
      <Footer />
    </div>
  );
}
