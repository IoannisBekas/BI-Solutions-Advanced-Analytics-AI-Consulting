import { ArrowDown, ArrowRight, ArrowUpRight, Check, Download, Plus } from "lucide-react";
import { Link, useParams } from "wouter";

import { DirectContactPanel, IntroCallLink } from "@/components/contact/DirectContact";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { Seo } from "@/components/seo/Seo";
import { InvoiceCheck } from "@/components/services/InvoiceCheck";
import { ReportingScopes, SampleReview } from "@/components/services/ReportingScopes";
import { Button } from "@/components/ui/button";
import { caseLinks } from "@/data/caseLinks";
import { fieldCases } from "@/data/fieldCases";
import { studies, text } from "@/data/engineering";
import { getServiceDetailBySlug, type ServiceExampleLink } from "@/data/serviceDetails";
import { exampleLabels, serviceExamples, serviceShortcuts, serviceWorksheet } from "@/data/serviceExamples";
import { greekServiceDetailLabels } from "@/data/serviceDetails.el";
import { specialistServiceDetails } from "@/data/specialistServiceDetails";
import { useLocale, useLocalizedHref } from "@/i18n/LocaleProvider";
import { LOCALE_TAGS, pathForLocale } from "@/i18n/config";
import { translatePageCopy } from "@/i18n/localizeDocument";
import { trackEvent } from "@/lib/analytics";
import { CANONICAL_SITE_ORIGIN as origin, withSiteBase } from "@/lib/site";
import { germanServiceDetailLabels } from "@/data/serviceDetails.de";
import { consultancy, serviceAreas } from "@/components/seo/consultancy";
import NotFound from "@/pages/NotFound";

const studyLabels = {
  en: { review: "Based on a public review", internal: "Our own work", worksheet: "Open the worksheet" },
  el: { review: "Με βάση δημόσια αξιολόγηση", internal: "Δικό μας έργο", worksheet: "Ανοίξτε το φύλλο εργασίας" },
  de: { review: "Aus einer öffentlichen Bewertung", internal: "Eigenes Projekt", worksheet: "Arbeitsblatt öffnen" },
};

export default function ServiceDetail({ slug: providedSlug }: { slug?: string }) {
  const params = useParams<{ slug: string }>();
  const { locale, t } = useLocale();
  const localizedHref = useLocalizedHref();
  const slug = providedSlug ?? params.slug;
  const service = slug ? getServiceDetailBySlug(slug, locale) : undefined;

  if (!service || (service.translatedLocales && !service.translatedLocales.includes(locale))) return <NotFound />;

  const label = (value: keyof typeof greekServiceDetailLabels) =>
    locale === "el" ? greekServiceDetailLabels[value] : locale === "de" ? germanServiceDetailLabels[value] : value;
  const url = `${origin}${pathForLocale(service.path, locale)}`;
  const homeLabel = translatePageCopy("Home", locale);
  const projectLink = (need: string) =>
    `/start-a-project?${new URLSearchParams({ source: "service-detail", service: service.slug, need })}`;
  const projectHref = projectLink(service.need);
  const contactHref = localizedHref(projectHref);
  const example = serviceExamples[service.slug];
  const featured = example && service.questions[0];
  const shortcuts = serviceShortcuts(locale)[service.slug] ?? [];
  const engineering = studies.filter(item => item.service === service.slug && item.path !== example?.href);
  const copy = exampleLabels[locale];
  const study = caseLinks.find((item) => item.service === service.slug);
  const fieldCase = study && fieldCases.find((item) => item.slug === study.slug);
  const caseStudy = fieldCase ? {
    title: fieldCase.copy[locale].title,
    description: fieldCase.copy[locale].summary,
    href: `/case-studies/${fieldCase.slug}`,
  } : service.caseStudy;
  const studySection = {
    id: fieldCase ? "case-study" : "client-case-study",
    label: fieldCase ? studyLabels[locale][fieldCase.kind] : label("Client case study"),
  };
  const pageSections = [
    { id: "fit", label: label("When to bring us in") },
    { id: "deliverables", label: label("Deliverables") },
    { id: "process", label: label("How we work") },
    { id: "scope", label: label("Fees & support") },
    ...(caseStudy ? [studySection] : []),
    { id: "questions", label: label("Questions") },
  ];
  const trackStudy = (action: "service" | "service_worksheet") =>
    study && trackEvent("case_study_open", { case_study: study.slug, service: study.service, locale, action });
  const serviceContext = { locale, service: service.slug, selected_need: service.need };
  const exampleLink = ({ href, language, label }: ServiceExampleLink) => {
    const props = {
      className: "mt-2 inline-flex min-h-11 items-center gap-2 text-sm font-semibold underline decoration-gray-400 underline-offset-4",
      onClick: () => trackEvent("service_example_click", { ...serviceContext, target: href }),
    };
    const content = <>{label} <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0" /></>;
    // Standalone tools need a full page load outside the localized React router.
    return language
      ? <a {...props} href={withSiteBase(pathForLocale(href, language))} hrefLang={language}>{content}</a>
      : <Link {...props} href={href}>{content}</Link>;
  };
  function downloadBrief() {
    if (!service) return;
    const link = document.createElement("a");
    link.download = `bi-solutions-${service.slug}-${locale}.txt`;
    const content = serviceWorksheet(service, locale, url);
    link.href = URL.createObjectURL(new Blob(["\uFEFF", content], { type: "text/plain;charset=utf-8" }));
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(link.href), 1000);
    trackEvent("service_brief_download", serviceContext);
  }
  const specialistServices = locale === "en"
    ? specialistServiceDetails.filter((item) => item.relatedService.href === service.path)
    : [];
  const trackEnquiry = (placement: "service_intro" | "service_fees" | "service_answer" | "service_example", need = service.need) =>
    trackEvent("contact_cta_click", { placement, locale, service: service.slug, selected_need: need });
  const scopeLink = (
    <Link href={projectHref} onClick={() => trackEnquiry("service_example")} className="mt-3 inline-flex min-h-11 items-center gap-2 text-sm font-semibold underline decoration-gray-400 underline-offset-4">
      {service.enquiry.action} <ArrowRight aria-hidden="true" className="size-4 shrink-0" />
    </Link>
  );
  const mentorshipLink = (placement: "service_intro" | "service_fees") =>
    service.mentorshipAction && (
      <Link href={projectLink("career-mentorship")} onClick={() => trackEnquiry(placement, "career-mentorship")} className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold underline decoration-gray-400 underline-offset-4">
        {service.mentorshipAction} <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0" />
      </Link>
    );

  return (
    <div className="min-h-screen bg-[var(--surface-paper)] font-sans text-gray-950">
      <Seo
        title={service.seoTitle}
        description={service.description}
        path={service.path}
        translatedLocales={service.translatedLocales ?? ["en", "el", "de"]}
        structuredData={[
          {
            "@context": "https://schema.org",
            "@type": "Service",
            "@id": `${url}#service`,
            name: service.title,
            serviceType: service.title,
            description: service.description,
            url,
            areaServed: serviceAreas,
            provider: consultancy(locale),
            mainEntityOfPage: { "@id": `${url}#webpage` },
            ...(featured && {
              subjectOf: {
                "@type": "WebPageElement",
                "@id": url + "#buyer-question",
                url: url + "#buyer-question",
                isPartOf: { "@id": url + "#webpage" },
                inLanguage: LOCALE_TAGS[locale],
                name: featured.question,
                text: featured.answer,
              },
            }),
            isRelatedTo: [service.relatedService.href, ...specialistServices.map((item) => item.path)]
              .map((path) => ({ "@id": `${origin}${pathForLocale(path, locale)}#service` })),
          },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: homeLabel, item: `${origin}${pathForLocale("/", locale)}` },
              { "@type": "ListItem", position: 2, name: t.nav.services, item: `${origin}${pathForLocale("/services", locale)}` },
              { "@type": "ListItem", position: 3, name: service.title, item: url },
            ],
          },
        ]}
      />
      <Navbar untranslatedPath={service.translatedLocales?.length === 1 ? "/services" : undefined} />

      <main>
        <section className="site-container page-top pb-12 md:pb-16">
          <nav aria-label={label("Breadcrumb")} className="flex flex-wrap items-center gap-2 text-sm text-gray-600">
            <Link href="/" className="underline-offset-4 hover:underline">{homeLabel}</Link>
            <span aria-hidden="true">/</span>
            <Link href="/services" className="underline-offset-4 hover:underline">{t.nav.services}</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page" className="text-gray-950">{service.title}</span>
          </nav>

          <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-center lg:gap-14">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gray-600">{service.eyebrow}</p>
              <h1 className="page-title mt-5 text-[clamp(1.875rem,4.2vw,3.75rem)]">{service.heading}</h1>
              <p className="body-lead reading-width mt-7 text-gray-700">{service.introduction}</p>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
                <Button asChild className="h-auto min-h-12 whitespace-normal rounded-full bg-black px-6 text-center text-white hover:bg-gray-800">
                  <Link href={projectHref} onClick={() => trackEnquiry("service_intro")}>{service.enquiry.action} <ArrowRight aria-hidden="true" /></Link>
                </Button>
                {mentorshipLink("service_intro")}
                <IntroCallLink
                  placement="service-detail"
                  projectHref={contactHref}
                  selectedNeed={service.need}
                  className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold underline decoration-gray-400 underline-offset-4"
                />
              </div>
              {shortcuts.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-x-5">
                  {shortcuts.map(({ href, label }) => {
                    const anchor = href.startsWith("#");
                    const Icon = anchor ? ArrowDown : ArrowRight;
                    const props = {
                      href,
                      className: "inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-gray-700 underline decoration-gray-400 underline-offset-4 hover:text-black",
                      onClick: () => trackEvent("service_example_click", {
                        ...serviceContext, target: anchor ? service.path : href, action: anchor ? href.slice(1) : "related",
                      }),
                    };
                    const content = <>{label} <Icon aria-hidden="true" className="size-4 shrink-0" /></>;
                    return anchor ? <a {...props} key={href}>{content}</a> : <Link {...props} key={href}>{content}</Link>;
                  })}
                </div>
              )}
            </div>

            {featured ? (
              <section id="buyer-question" aria-labelledby="buyer-title" className="scroll-mt-28 rounded-2xl bg-gray-950 p-6 text-white [overflow-wrap:anywhere] md:p-8 lg:p-9">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/70">{service.slug === "ai-automation" ? {
                  en: "Illustrative example · Fictional invoice", el: "Παράδειγμα · Πλασματικό τιμολόγιο", de: "Beispiel · Fiktive Rechnung",
                }[locale] : copy.example}</p>
                <h2 id="buyer-title" className="mt-4 text-balance font-heading text-2xl font-bold leading-tight tracking-tight">{featured.question}</h2>
                <p className="mt-4 text-base leading-relaxed text-white/85">{featured.answer}</p>
                <a
                  href={example.href.startsWith("/") ? localizedHref(example.href) : example.href}
                  onClick={() => trackEvent("service_example_click", { ...serviceContext, target: example.href })}
                  className="mt-5 flex min-h-11 items-center justify-between gap-4 border-t border-white/25 pt-4 text-sm font-semibold leading-relaxed underline-offset-4 hover:underline"
                >
                  {example[locale]} <ArrowUpRight aria-hidden="true" className="size-4 shrink-0" />
                </a>
              </section>
            ) : service.slug === "power-bi-performance-audit" ? (
              <SampleReview>{scopeLink}</SampleReview>
            ) : (
              <aside className="content-panel border-gray-950 bg-gray-950 text-white">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/60">{label("A useful starting point")}</p>
                <p className="mt-6 text-xl leading-relaxed tracking-tight">{service.startingPoint}</p>
                <p className="mt-7 border-t border-white/20 pt-5 text-sm leading-relaxed text-white/70">{label("Clear scope, agreed fees, review points, and a documented handoff.")}</p>
              </aside>
            )}
          </div>

          <nav aria-label={label("On this page")} className="mt-14 flex flex-wrap gap-x-7 gap-y-1 border-y border-gray-950/20 py-3">
            {pageSections.map((section) => (
              <a key={section.id} href={`#${section.id}`} className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-gray-700 underline-offset-4 hover:underline">
                {section.label}<ArrowDown aria-hidden="true" className="h-3.5 w-3.5" />
              </a>
            ))}
          </nav>
        </section>

        <div className="site-container">
          {service.slug === "power-bi-consulting" && (
            <ReportingScopes locale={locale}
              reviewLink={locale === "en" ? exampleLink({ href: "/services/power-bi-performance-audit#sample-review", label: "Read a sample finding" }) : scopeLink}
              dashboardLink={exampleLink({
                href: "/case-studies/risenfire-workforce-reporting#worksheet",
                label: { en: "Try the Risenfire capacity worksheet", el: "Δοκιμάστε το φύλλο υπολογισμού διαθεσιμότητας της Risenfire", de: "Arbeitsblatt zur Kapazitätsplanung bei Risenfire ausprobieren" }[locale],
              })}
            />
          )}
          {(service.slug === "ai-automation" || service.slug === "ai-document-processing") && (
            <InvoiceCheck key={service.slug} locale={locale}>{scopeLink}</InvoiceCheck>
          )}
          <section id="fit" className="grid scroll-mt-28 gap-8 pb-14 pt-3 lg:grid-cols-[minmax(0,0.6fr)_minmax(0,1fr)] lg:gap-20">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gray-600">{label("When to bring us in")}</p>
              <h2 className="section-title mt-4">{service.fitHeading}</h2>
              {(featured || service.slug === "power-bi-performance-audit") && <p className="mt-5 max-w-xl text-base leading-relaxed text-gray-700">{service.startingPoint}</p>}
            </div>
            <ul className="divide-y divide-gray-950/15 border-y border-gray-950/15">
              {service.fit.map((item) => (
                <li key={item} className="flex gap-4 py-5 text-base leading-relaxed text-gray-700">
                  <Check aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-gray-950" /><span>{item}</span>
                </li>
              ))}
            </ul>
            {service.decision && (
              <div className="grid gap-4 border-l-2 border-gray-950 pl-5 md:pl-7 lg:col-span-2 lg:grid-cols-[minmax(0,0.6fr)_minmax(0,1fr)] lg:gap-16">
                <h3 className="card-title">{service.decision.question}</h3>
                <div>
                  <p className="text-base leading-relaxed text-gray-700">{service.decision.answer}</p>
                  {exampleLink(service.decision)}
                </div>
              </div>
            )}
          </section>

          <section id="deliverables" className="scroll-mt-28 border-t border-gray-950/20 py-14 md:py-16">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gray-600">{label("Deliverables")}</p>
            <h2 className="section-title mt-4">{label("What the engagement can include.")}</h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-gray-700">{label("Select the work that addresses your requirement. The agreed scope defines which deliverables are included.")}</p>
            <div className="mt-9 grid gap-x-12 md:grid-cols-2">
              {service.deliverables.map((item, index) => (
                <article key={item.title} className="border-t border-gray-950/15 py-7">
                  <p className="font-mono text-xs text-gray-600">{String(index + 1).padStart(2, "0")}</p>
                  <h3 className="card-title mt-4">{item.title}</h3>
                  <p className="mt-3 max-w-xl text-base leading-relaxed text-gray-700">{item.description}</p>
                  {item.example && exampleLink(item.example)}
                </article>
              ))}
            </div>
          </section>

          <section id="process" className="scroll-mt-28 border-t border-gray-950/20 py-14 md:py-16">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gray-600">{label("How we work")}</p>
            <h2 className="section-title mt-4">{label("From the first question to a usable handoff.")}</h2>
            <ol className="mt-9 grid gap-x-8 sm:grid-cols-2 xl:grid-cols-4">
              {service.stages.map((stage, index) => (
                <li key={stage.title} className="border-t border-gray-950/20 py-6">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-950/30 font-mono text-xs">{String(index + 1).padStart(2, "0")}</span>
                  <h3 className="mt-5 font-heading text-lg font-bold tracking-tight">{stage.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-gray-700">{stage.description}</p>
                </li>
              ))}
            </ol>
          </section>

          <section id="scope" className="scroll-mt-28 border-t border-gray-950/20 py-14 md:py-16">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gray-600">{label("Fees & support")}</p>
            <h2 className="section-title mt-4">{service.fees.question}</h2>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-gray-700">{service.fees.answer}</p>
            <div className="mt-9 grid gap-10 lg:grid-cols-2 lg:gap-16">
              <div>
                <h3 className="card-title">{label("What to prepare")}</h3>
                {featured && (
                  <button type="button" onClick={downloadBrief} className="mt-3 inline-flex min-h-11 items-center gap-2 text-left text-sm font-semibold underline decoration-gray-400 underline-offset-4 hover:decoration-current">
                    <Download aria-hidden="true" className="size-4 shrink-0" /> {copy.download}
                  </button>
                )}
                <ul className="mt-5 space-y-4">
                  {service.prerequisites.map((item) => (
                    <li key={item} className="flex gap-3 text-sm leading-relaxed text-gray-700"><Check aria-hidden="true" className="mt-1 h-4 w-4 shrink-0" /><span>{item}</span></li>
                  ))}
                </ul>
                <p className="mt-6 text-sm leading-relaxed text-gray-600">{label("A short description is enough for the initial enquiry. Share sensitive files only after access and data-handling arrangements are agreed.")}</p>
              </div>
              <div>
                <h3 className="card-title">{label("What determines scope and fees")}</h3>
                <ul className="mt-5 divide-y divide-gray-950/15 border-y border-gray-950/15">
                  {service.scopeDrivers.map((item) => <li key={item} className="py-3 text-sm leading-relaxed text-gray-700">{item}</li>)}
                </ul>
                <div className="mt-4 flex flex-wrap gap-x-6">
                  <Link href={projectHref} onClick={() => trackEnquiry("service_fees")} className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold underline decoration-gray-400 underline-offset-4">
                    {service.enquiry.action} <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0" />
                  </Link>
                  {mentorshipLink("service_fees")}
                </div>
              </div>
            </div>
            <div className="mt-10 grid gap-4 border-l-2 border-gray-950 pl-5 md:grid-cols-[minmax(0,0.45fr)_minmax(0,1fr)] md:gap-8 md:pl-7">
              <h3 className="card-title">{label("After the handoff")}</h3>
              <p className="text-sm leading-relaxed text-gray-700">{service.maintenance}</p>
            </div>
          </section>

          {caseStudy && (
            <section id={studySection.id} className="content-panel mb-8 scroll-mt-28 [overflow-wrap:anywhere]">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gray-600">{studySection.label}</p>
              <h2 className="section-title mt-4">{caseStudy.title}</h2>
              <p className="mt-4 max-w-3xl text-sm leading-relaxed text-gray-700">{caseStudy.description}</p>
              <div className="mt-5 flex flex-wrap gap-x-7 gap-y-1 text-sm font-semibold">
                <Link href={caseStudy.href} onClick={() => trackStudy("service")} className="inline-flex min-h-11 items-center gap-2 underline decoration-gray-400 underline-offset-4">
                  {label("Read the case study")} <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0" />
                </Link>
                <Link href={`${caseStudy.href}#worksheet`} onClick={() => trackStudy("service_worksheet")} className="inline-flex min-h-11 items-center gap-2 underline decoration-gray-400 underline-offset-4">
                  {studyLabels[locale].worksheet} <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0" />
                </Link>
                {study && (
                  <a href={localizedHref("/reviews#" + study.service)} className="inline-flex min-h-11 items-center gap-2 underline decoration-gray-400 underline-offset-4">
                    {{ en: "See references or leave a review", el: "Δείτε έργα ή γράψτε αξιολόγηση", de: "Referenzen ansehen oder eine Bewertung schreiben" }[locale]}
                    <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0" />
                  </a>
                )}
              </div>
            </section>
          )}

          {service.demonstration && (
            <section className="mb-14 rounded-2xl border border-gray-950/20 bg-white/45 p-6 sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gray-600">{label("Independent portfolio demonstration")}</p>
              <h2 className="section-title mt-4">{service.demonstration.title}</h2>
              <p className="mt-4 max-w-3xl text-sm leading-relaxed text-gray-700">{service.demonstration.description}</p>
              <Link href={service.demonstration.href} className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-semibold underline decoration-gray-400 underline-offset-4">{label("Explore the demonstration")} <ArrowRight aria-hidden="true" className="h-4 w-4" /></Link>
            </section>
          )}

          {!!engineering.length && (
            <section translate="no" className="border-t border-gray-950/20 py-14 md:py-16">
              <h2 className="section-title">{text("Engineering case studies", "Τεχνικές μελέτες", "Technische Fallstudien")[locale]}</h2>
              <div className="mt-7 grid gap-x-8 md:grid-cols-2">
                {engineering.map(item => (
                  <Link key={item.slug} href={item.path} className="group border-t border-gray-950/20 py-5">
                    {item.slug === "power-bi-ai-assistant" && (
                      <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-gray-600">{text("In-house tool", "Δικό μας εργαλείο", "Eigenes Werkzeug")[locale]}</p>
                    )}
                    <h3 className="flex items-start justify-between gap-4 text-lg group-hover:underline">
                      {item.copy[locale].title}<ArrowRight aria-hidden="true" className="mt-1 h-4 w-4 shrink-0" />
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-gray-700">{item.copy[locale].summary}</p>
                  </Link>
                ))}
              </div>
            </section>
          )}

          <section id="questions" className="grid scroll-mt-28 gap-8 border-t border-gray-950/20 py-14 md:py-16 lg:grid-cols-[minmax(0,0.55fr)_minmax(0,1fr)] lg:gap-16">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gray-600">{label("Questions before we start")}</p>
              <h2 className="section-title mt-4">{label("The practical details.")}</h2>
              {featured && (
                <Link href={projectHref} onClick={() => trackEnquiry("service_answer")} className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-semibold underline decoration-gray-400 underline-offset-4">
                  {service.enquiry.action} <ArrowRight aria-hidden="true" className="size-4 shrink-0" />
                </Link>
              )}
            </div>
            <div className="divide-y divide-gray-950/20 border-y border-gray-950/20">
              {service.questions.slice(featured ? 1 : 0).map((item) => (
                <details key={item.question} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-5 text-base font-semibold leading-relaxed marker:content-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 [&::-webkit-details-marker]:hidden">
                    {item.question}<Plus aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 transition-transform group-open:rotate-45" />
                  </summary>
                  <p className="mt-4 max-w-3xl text-sm leading-relaxed text-gray-700">{item.answer}</p>
                </details>
              ))}
            </div>
          </section>

          {locale === "en" && (service.slug === "power-bi-consulting" || service.slug === "ai-automation") && (
            <div className="mb-8 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold underline underline-offset-4">
              <Link href={`/us/${service.slug}`}>{service.slug === "power-bi-consulting" ? "Power BI consulting for US teams" : "AI automation for US teams"}</Link>
              {service.slug === "power-bi-consulting" && <Link href="/ca/power-bi-consulting">Workforce reporting for Canadian teams</Link>}
            </div>
          )}

          <section className="border-t border-gray-950/20 py-14 md:py-16">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gray-600">{label("Further reading")}</p>
            <h2 className="section-title mt-4">{label("Useful context for the next conversation.")}</h2>
            <div className="mt-9 grid gap-x-8 md:grid-cols-3">
              {service.resources.map((resource) => (
                <Link key={resource.href} href={resource.href} className="group border-t border-gray-950/20 py-6">
                  <h3 className="flex items-start justify-between gap-4 font-heading text-lg font-bold tracking-tight underline-offset-4 group-hover:underline">{resource.label}<ArrowRight aria-hidden="true" className="mt-1 h-4 w-4 shrink-0" /></h3>
                  <p className="mt-3 text-sm leading-relaxed text-gray-700">{resource.description}</p>
                </Link>
              ))}
            </div>
            <div className="mt-5 flex flex-wrap gap-x-8 gap-y-2 text-sm font-semibold underline decoration-gray-400 underline-offset-4">
              <Link href={service.relatedService.href} className="inline-flex min-h-11 items-center gap-2">{label("Related service:")} {service.relatedService.label}<ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0" /></Link>
              <Link href="/about" className="inline-flex min-h-11 items-center gap-2">{label("Meet Ioannis Bekas")}<ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0" /></Link>
            </div>
          </section>
        </div>

        <section className="bg-[#0a0b0d] py-14 text-white md:py-20">
          <div className="site-container grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.67fr)] lg:items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/60">{label("Start with your requirement")}</p>
              <h2 className="section-title mt-4 max-w-3xl">{service.enquiry.heading}</h2>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/70">{service.enquiry.brief}</p>
            </div>
            <DirectContactPanel placement="service-detail" projectHref={contactHref} selectedNeed={service.need} />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
