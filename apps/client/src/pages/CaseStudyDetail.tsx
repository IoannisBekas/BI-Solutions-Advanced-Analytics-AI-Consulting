import { ArrowRight, CheckCircle2, ExternalLink } from "lucide-react";
import { Link, useParams } from "wouter";

import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { FieldCaseDetail } from "@/components/projects/FieldCaseDetail";
import { DecisionSheet } from "@/components/projects/DecisionSheet";
import { Seo } from "@/components/seo/Seo";
import { Button } from "@/components/ui/button";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { getCaseStudyBySlug } from "@/data/caseStudies";
import { fieldCases } from "@/data/fieldCases";
import { caseStudyGuides } from "@/data/projectTopics";
import { LOCALE_TAGS, pathForLocale } from "@/i18n/config";
import { useLocale, useLocalizedHref } from "@/i18n/LocaleProvider";
import { translatePageCopy } from "@/i18n/localizeDocument";
import { trackEvent } from "@/lib/analytics";
import { CANONICAL_SITE_ORIGIN as origin, withAssetBase } from "@/lib/site";
import NotFound from "@/pages/NotFound";

const labels = {
  en: {
    discuss: "Discuss a similar project",
    problem: "What did the team need to know?",
    deliverables: "What the report includes",
    clientOutcome: "What the team can see in Power BI",
    clientScope: "The public account describes the features delivered. It gives no figures for time saved, financial returns or adoption.",
    demoOutcome: "What the demonstration shows",
    demoScope: "This independent portfolio example illustrates reporting features using demonstration data. It makes no claims about client results.",
    feature: "Feature",
    source: "Public source",
    founderPost: "Ioannis Bekas on LinkedIn",
    profile: "About Ioannis Bekas",
    service: "See how we define KPIs, build semantic models and design Power BI reports around the decisions your team makes.",
    serviceLink: "Explore Power BI services",
    workforce: "See how Risenfire uses Power BI to check staff availability",
    project: "What should your next report answer?",
    brief: "Tell us who uses the report, where the data comes from and which decision is difficult today.",
  },
  el: {
    discuss: "Συζητήστε ένα παρόμοιο έργο",
    problem: "Τι χρειαζόταν να γνωρίζει η ομάδα;",
    deliverables: "Τι περιλαμβάνει η αναφορά",
    clientOutcome: "Τι βλέπει η ομάδα στο Power BI",
    clientScope: "Η δημόσια παρουσίαση περιγράφει τις λειτουργίες που παραδόθηκαν. Δεν αναφέρει μετρήσεις για εξοικονόμηση χρόνου, οικονομική απόδοση ή χρήση από το προσωπικό.",
    demoOutcome: "Τι δείχνει το παράδειγμα",
    demoScope: "Η ανεξάρτητη αυτή μελέτη παρουσιάζει τις λειτουργίες της αναφοράς με ενδεικτικά δεδομένα. Δεν αφορά αποτελέσματα έργου πελάτη.",
    feature: "Λειτουργία",
    source: "Δημόσια πηγή",
    founderPost: "Ο Ιωάννης Μπέκας στο LinkedIn",
    profile: "Γνωρίστε τον Ιωάννη Μπέκα",
    service: "Δείτε πώς ορίζουμε τους δείκτες απόδοσης, δημιουργούμε σημασιολογικά μοντέλα και σχεδιάζουμε αναφορές Power BI για τις αποφάσεις της ομάδας σας.",
    serviceLink: "Δείτε τις υπηρεσίες Power BI",
    workforce: "Πώς η Risenfire ελέγχει τη διαθεσιμότητα του προσωπικού στο Power BI",
    project: "Σε ποιο ερώτημα θέλετε να απαντά η αναφορά σας;",
    brief: "Πείτε μας ποιοι χρησιμοποιούν την αναφορά, από πού προέρχονται τα δεδομένα και ποια απόφαση σας δυσκολεύει σήμερα.",
  },
  de: {
    discuss: "Ähnliches Projekt besprechen",
    problem: "Welche Fragen sollte der Bericht beantworten?",
    deliverables: "Was der Bericht enthält",
    clientOutcome: "Was das Team in Power BI sieht",
    clientScope: "Der öffentliche Projektbericht beschreibt die umgesetzten Funktionen. Er enthält keine Angaben zu Zeitersparnis, finanzieller Rendite oder Nutzungszahlen.",
    demoOutcome: "Was das Beispiel zeigt",
    demoScope: "Diese unabhängige Fallstudie zeigt die Berichtsfunktionen anhand von Beispieldaten. Sie enthält keine Aussagen über Kundenergebnisse.",
    feature: "Funktion",
    source: "Öffentliche Quelle",
    founderPost: "Ioannis Bekas auf LinkedIn",
    profile: "Über Ioannis Bekas",
    service: "Erfahren Sie, wie wir Kennzahlen definieren, semantische Modelle erstellen und Power-BI-Berichte auf die Entscheidungen Ihres Teams abstimmen.",
    serviceLink: "Power-BI-Leistungen ansehen",
    workforce: "Wie Risenfire die Verfügbarkeit des Personals in Power BI prüft",
    project: "Welche Frage soll Ihr nächster Bericht beantworten?",
    brief: "Beschreiben Sie, wer den Bericht nutzt, woher die Daten stammen und welche Entscheidung Ihnen heute schwerfällt.",
  },
};

export default function CaseStudyDetail() {
  const { slug } = useParams<{ slug: string }>();
  const { locale, t } = useLocale();
  const copy = labels[locale];
  const localizedHref = useLocalizedHref();
  const caseStudy = slug ? getCaseStudyBySlug(slug, locale) : undefined;
  const field = fieldCases.find(study => study.slug === slug);
  if (field) return <FieldCaseDetail study={field} />;

  if (!caseStudy) {
    return <NotFound />;
  }

  const path = `/case-studies/${caseStudy.slug}`;
  const url = `${origin}${pathForLocale(path, locale)}`;
  const projectHref = `/start-a-project?need=business-intelligence&source=case-study&service=power-bi-consulting&context=${caseStudy.slug}`;
  const heroEvidenceHref = caseStudy.dashboardHref ?? caseStudy.evidenceHref;
  const guide = caseStudyGuides[caseStudy.slug];

  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <Seo
        title={caseStudy.seoTitle}
        description={caseStudy.seoDescription}
        path={path}
        translatedLocales={caseStudy.translatedLocales}
        image={caseStudy.image.endsWith(".svg") ? undefined : caseStudy.image}
        structuredData={[
          {
            "@context": "https://schema.org",
            "@type": "CreativeWork",
            "@id": `${url}#case-study`,
            mainEntityOfPage: { "@id": url + "#webpage" },
            isPartOf: { "@id": `${origin}${pathForLocale("/projects", locale)}#webpage` },
            name: translatePageCopy(caseStudy.title, locale),
            description: translatePageCopy(caseStudy.seoDescription, locale),
            url,
            inLanguage: LOCALE_TAGS[locale],
            image: new URL(caseStudy.image, origin).href,
            creator: {
              "@type": "Organization",
              "@id": `${origin}/#organization`,
              name: "BI Solutions Group",
              url: `${origin}/`,
            },
            isBasedOn: caseStudy.evidenceSource === "linkedin"
              ? {
                  "@type": "SocialMediaPosting",
                  url: caseStudy.evidenceHref,
                  author: {
                    "@type": "Person",
                    "@id": `${origin}/about#ioannis-bekas`,
                    name: "Ioannis Bekas",
                    url: `${origin}${pathForLocale("/about", locale)}`,
                  },
                }
              : caseStudy.evidenceHref,
            about: [
              { "@type": "Thing", name: "Power BI" },
              ...(caseStudy.client ? [
                { "@type": "Organization", name: caseStudy.client },
                { "@type": "Service", "@id": `${origin}${pathForLocale(caseStudy.relatedService.href, locale)}#service`, name: caseStudy.relatedService.label },
              ] : []),
            ],
          },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: translatePageCopy("Home", locale), item: `${origin}${pathForLocale("/", locale)}` },
              { "@type": "ListItem", position: 2, name: t.nav.caseStudies, item: `${origin}${pathForLocale("/projects", locale)}` },
              { "@type": "ListItem", position: 3, name: translatePageCopy(caseStudy.cardTitle, locale), item: url },
            ],
          },
        ]}
      />
      <Navbar />

      <main id="main-content" tabIndex={-1} className="page-main [overflow-wrap:anywhere]">
        <section className="site-container">
          <ScrollReveal width="100%">
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-2 text-sm text-gray-500"
            >
              <Link href="/" className="transition-colors hover:text-gray-950">
                Home
              </Link>
              <span aria-hidden="true">/</span>
              <a
                href={localizedHref("/projects#case-studies")}
                className="transition-colors hover:text-gray-950"
              >
                {t.nav.caseStudies}
              </a>
              <span aria-hidden="true">/</span>
              <span aria-current="page" className="text-gray-800">
                {caseStudy.cardTitle}
              </span>
            </nav>

            <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(260px,0.38fr)] lg:items-end">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gray-600">
                  {caseStudy.relationship}
                </p>
                <h1 className="page-title mt-5 text-gray-950">
                  {caseStudy.title}
                </h1>
                <p className="body-lead reading-width mt-6 text-gray-600">
                  {caseStudy.introduction ?? caseStudy.summary}
                </p>
                {caseStudy.client && (
                  <a href="#worksheet" className="mt-4 inline-flex min-h-11 items-center gap-2 font-semibold underline underline-offset-4">
                    {{ en: "Test a capacity report", el: "Ελέγξτε μια αναφορά διαθεσιμότητας", de: "Kapazitätsbericht prüfen" }[locale]}
                    <ArrowRight className="h-4 w-4 rotate-90" />
                  </a>
                )}
              </div>

              <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
                <Button
                  asChild
                  className="min-h-12 rounded-full bg-black px-5 text-white hover:bg-gray-800"
                >
                  <Link
                    href={projectHref}
                    onClick={() =>
                      trackEvent("case_study_cta_click", {
                        case_study: caseStudy.slug,
                        action: "start_project",
                        target: projectHref,
                      })
                    }
                  >
                    {copy.discuss}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="min-h-12 rounded-full border-gray-300 px-5"
                >
                  <a
                    href={heroEvidenceHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackEvent("proof_source_click", {
                        case_study: caseStudy.slug,
                        proof_source: caseStudy.dashboardHref ? "live_dashboard" : (caseStudy.evidenceSource ?? "github"),
                        target: heroEvidenceHref,
                      })
                    }
                  >
                    {caseStudy.dashboardHref
                      ? "Open the live dashboard"
                      : (caseStudy.evidenceCtaLabel ?? "View technical source")}
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </Button>
              </div>
            </div>

            <div className="mt-10 rounded-2xl border border-gray-200 bg-gray-50 px-5 py-4 text-sm leading-relaxed text-gray-600">
              {caseStudy.relationshipNote}
            </div>
          </ScrollReveal>
        </section>

        <section className="site-container mt-14">
          <ScrollReveal width="100%">
            <div className="grid gap-px overflow-hidden rounded-[var(--radius-bi-panel)] border border-gray-200 bg-gray-200 sm:grid-cols-2 lg:grid-cols-4">
              {caseStudy.snapshot.map((item) => (
                <div key={item.label} className="bg-white px-6 py-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.17em] text-gray-600">
                    {item.label}
                  </p>
                  <p className="mt-3 text-sm font-medium leading-relaxed text-gray-900">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </section>

        <section className="site-container mt-14">
          <ScrollReveal width="100%">
            <div className="overflow-hidden rounded-[var(--radius-bi-panel)] border border-gray-200 bg-gray-100 shadow-2xl shadow-black/[0.08]">
              <img
                src={withAssetBase(caseStudy.image)}
                alt={caseStudy.imageAlt}
                width={caseStudy.imageWidth}
                height={caseStudy.imageHeight}
                className="h-auto w-full"
              />
            </div>
          </ScrollReveal>
        </section>

        <section className="site-container section-gap grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)]">
          <ScrollReveal width="100%">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gray-600">
              The problem
            </p>
            <h2 className="section-title mt-4 text-gray-950">
              {copy.problem}
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-gray-600">
              {caseStudy.challenge}
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.08} width="100%">
            <div className="h-full content-panel bg-gray-50">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gray-600">
                Constraints
              </p>
              <ul className="mt-6 space-y-5">
                {caseStudy.constraints.map((constraint) => (
                  <li
                    key={constraint}
                    className="flex gap-3 text-sm leading-relaxed text-gray-700"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gray-400" />
                    <span>{constraint}</span>
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>
        </section>

        <section className="site-container section-gap grid gap-8 lg:grid-cols-2">
          <ScrollReveal width="100%">
            <div className="h-full content-panel border-gray-950 bg-gray-950 text-white">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gray-300">
                Approach
              </p>
              <h2 className="section-title mt-4">
                How the analysis was structured
              </h2>
              <div className="mt-8 space-y-6">
                {caseStudy.approach.map((item, index) => (
                  <div key={item} className="flex gap-4">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-sm font-semibold text-black">
                      {index + 1}
                    </div>
                    <p className="pt-1 text-sm leading-relaxed text-gray-300">
                      {item}
                    </p>
                  </div>
                ))}
              </div>
              {guide && (
                <Link
                  href={guide.href}
                  className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-white underline decoration-gray-400 underline-offset-4"
                >
                  {guide[locale]}
                  <ArrowRight className="h-4 w-4 shrink-0" />
                </Link>
              )}
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.08} width="100%">
            <div className="h-full content-panel">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gray-600">
                Delivered
              </p>
              <h2 className="section-title mt-4 text-gray-950">
                {copy.deliverables}
              </h2>
              <ul className="mt-8 space-y-5">
                {caseStudy.delivered.map((item) => (
                  <li
                    key={item}
                    className="flex gap-3 text-sm leading-relaxed text-gray-700"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gray-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>
        </section>

        <section className="site-container section-gap">
          <ScrollReveal className="max-w-3xl" width="100%">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gray-600">
              Outcome
            </p>
            <h2 className="section-title mt-4 text-gray-950">
              {caseStudy.client ? copy.clientOutcome : copy.demoOutcome}
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-gray-600">
              {caseStudy.client ? copy.clientScope : copy.demoScope}
            </p>
          </ScrollReveal>
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {caseStudy.outcomes.map((outcome, index) => (
              <ScrollReveal key={outcome} delay={index * 0.08} width="100%">
                <article className="h-full surface-card card-padding bg-gray-50">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gray-600">
                    {copy.feature} {index + 1}
                  </p>
                  <p className="mt-4 leading-relaxed text-gray-700">{outcome}</p>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </section>

        <section className="site-container section-gap grid gap-6 lg:grid-cols-2">
          <ScrollReveal width="100%">
            <div className="h-full content-panel bg-gray-50">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gray-600">
                {copy.source}
              </p>
              <h2 className="article-heading mt-4 text-gray-950">
                {caseStudy.evidenceSource === "linkedin" ? copy.founderPost : "Project notes and technical context"}
              </h2>
              <p className="mt-4 leading-relaxed text-gray-600">
                {caseStudy.evidenceDescription}
              </p>
              <a
                href={caseStudy.evidenceHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-gray-950 underline decoration-gray-300 underline-offset-4"
                onClick={() =>
                  trackEvent("proof_source_click", {
                    case_study: caseStudy.slug,
                    proof_source: caseStudy.evidenceSource ?? "github",
                    target: caseStudy.evidenceHref,
                  })
                }
              >
                {caseStudy.evidenceLabel}
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.08} width="100%">
            <div className="flex h-full flex-col content-panel">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gray-600">
                Related service
              </p>
              <h2 className="article-heading mt-4 text-gray-950">
                {caseStudy.relatedService.label}
              </h2>
              <p className="mt-4 leading-relaxed text-gray-600">
                {copy.service}
              </p>
              <div className="mt-auto flex flex-wrap gap-x-6 pt-4 text-sm font-semibold text-gray-950">
                <a
                  href={localizedHref(caseStudy.relatedService.href)}
                  className="inline-flex min-h-11 items-center gap-2 underline decoration-gray-300 underline-offset-4"
                >
                  {copy.serviceLink}
                  <ArrowRight className="h-4 w-4 shrink-0" />
                </a>
                {caseStudy.client && locale === "en" && (
                  <Link
                    href="/services/dataverse-power-bi-reporting"
                    className="inline-flex min-h-11 items-center gap-2 underline decoration-gray-300 underline-offset-4"
                  >
                    Dataverse reporting in Power BI
                    <ArrowRight className="h-4 w-4 shrink-0" />
                  </Link>
                )}
                {!caseStudy.client && (
                  <Link
                    href="/case-studies/risenfire-workforce-reporting"
                    className="inline-flex min-h-11 items-center gap-2 underline decoration-gray-300 underline-offset-4"
                  >
                    {copy.workforce}
                    <ArrowRight className="h-4 w-4 shrink-0" />
                  </Link>
                )}
                <Link
                  href="/about"
                  className="inline-flex min-h-11 items-center gap-2 underline decoration-gray-300 underline-offset-4"
                >
                  {copy.profile}
                  <ArrowRight className="h-4 w-4 shrink-0" />
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </section>

        {caseStudy.client && (
          <div className="site-container section-gap" translate="no">
            <DecisionSheet service="power-bi-consulting" slug={caseStudy.slug} />
          </div>
        )}

        <section className="site-container section-gap">
          <ScrollReveal width="100%">
            <div className="content-panel border-black bg-black text-white">
              <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
                <div className="max-w-3xl">
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gray-300">
                    Your project
                  </p>
                  <h2 className="section-title mt-4">
                    {copy.project}
                  </h2>
                  <p className="mt-5 text-lg leading-relaxed text-gray-400">
                    {copy.brief}
                  </p>
                </div>
                <Button
                  asChild
                  className="min-h-12 rounded-full bg-white px-5 text-black hover:bg-gray-200"
                >
                  <Link
                    href={projectHref}
                    onClick={() =>
                      trackEvent("case_study_cta_click", {
                        case_study: caseStudy.slug,
                        action: "start_project",
                        target: projectHref,
                      })
                    }
                  >
                    {copy.discuss}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </ScrollReveal>
        </section>
      </main>

      <Footer />
    </div>
  );
}
