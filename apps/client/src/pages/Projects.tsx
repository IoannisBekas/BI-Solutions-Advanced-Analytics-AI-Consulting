import { Link, useLocation } from "wouter";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, LayoutGrid, List, Search, X } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Seo } from "@/components/seo/Seo";
import { EngineeringCard } from "@/components/projects/EngineeringCard";
import { EngineeringComparison, engineeringChecks } from "@/components/projects/EngineeringComparison";
import { disciplines, findStudy, risenfire, studies, text } from "@/data/engineering";
import { Button } from "@/components/ui/button";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { WebAppComparison, webAppExamples } from "@/components/projects/WebAppComparison";
import { CaseStudyCard } from "@/components/projects/CaseStudyCard";
import { caseGallery } from "@/data/caseGallery";
import { caseStudies, getCaseStudyBySlug } from "@/data/caseStudies";
import { fieldCases } from "@/data/fieldCases";
import { projectEnquiry, projectTopic } from "@/data/projectTopics";
import { servicesForLocale } from "@/data/serviceNavigation";
import { useLocale, useLocalizedHref } from "@/i18n/LocaleProvider";
import { translatePageCopy } from "@/i18n/localizeDocument";
import { matchesSearch, searchTerms } from "@/lib/search";
import {
  portfolioProjects,
  portfolioCategories,
  portfolioCopy as copy,
  projectImage,
  portfolioCanonicalUrl,
  caseStudyLocale,
  caseStudySource,
} from "@/data/portfolio";
import { LOCALES } from "@/i18n/config";
import NotFound from "@/pages/NotFound";

const directoryIntro = [
  { copy: text("See how ", "Δείτε πώς ", "Erfahren Sie, wie ") },
  {
    href: "/case-studies/risenfire-workforce-reporting",
    copy: text("Risenfire checks team capacity", "η Risenfire προγραμματίζει εργασίες", "Risenfire Einsätze plant"),
  },
  { copy: text(", how we ", ", πώς ", ", wie wir ") },
  {
    href: "/projects/opendoor-telemetry",
    copy: text("reconcile loan balances in public filings", "διασταυρώνουμε υπόλοιπα δανείων σε ισολογισμούς", "Kreditsalden in Finanzberichten abgleichen"),
  },
  { copy: text(" and how ", " και πώς ", " und wie ") },
  {
    href: "/projects/power-bi-ai-assistant",
    copy: text("our AI assistant reviews reporting models", "ο βοηθός AI ελέγχει μοντέλα δεδομένων", "unser KI-Assistent Datenmodelle prüft"),
  },
];

export default function Projects({
  category: categorySlug,
}: {
  category?: string;
}) {
  const { locale, t } = useLocale();
  const [, navigate] = useLocation();
  const [view, setView] = useState<"compact" | "cards">("cards");
  const local = useLocalizedHref();
  const more = useRef<HTMLDetailsElement>(null);
  const [query, setQuery] = useState("");
  const searchRef = useRef<HTMLInputElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    // Apply searches typed into the prerendered input before hydration.
    const value = searchRef.current?.value;
    if (value) setQuery(value);
  }, []);
  const discipline = disciplines.find(item => item.slug === categorySlug);
  const category = discipline ?? portfolioCategories.find(item => item.slug === categorySlug);
  if (categorySlug && !category) return <NotFound />;
  const isWebApps = category?.slug === "web-apps-dashboards";
  // Give existing studies a single slot in the directory while keeping their original category pages.
  const engineering = studies.filter(item => category ? item.group === discipline : item.slug !== risenfire);
  const projects = portfolioProjects.filter(item => category ? item.category === category.slug : !findStudy(item.slug));
  const categories = category ? [category] : portfolioCategories;
  const path = category ? `/projects/category/${category.slug}` : "/projects";
  const title = category ? category.name[locale] : text(
    "BI, data engineering and AI projects",
    "Έργα BI, μηχανικής δεδομένων και τεχνητής νοημοσύνης",
    "Projekte für BI, Data Engineering und KI",
  )[locale];
  const description = category
    ? category.description[locale]
    : directoryIntro.map(part => part.copy[locale]).join("") + ".";
  const url = portfolioCanonicalUrl(path, locale);
  const serviceNames = new Map<string, string>(servicesForLocale(locale).map(({ href, name }) => [href, name]));
  const reports = category ? [] : caseStudies.map((study) => getCaseStudyBySlug(study.slug, locale) ?? study);
  const visibleCaseStudies = category ? [] : [
    ...reports.filter((study) => study.client),
    ...fieldCases,
    ...reports.filter((study) => !study.client),
  ];
  const entries = [
    ...engineering.map(item => ({ name: item.copy[locale].title, url: portfolioCanonicalUrl(item.path, locale) })),
    ...visibleCaseStudies.map((caseStudy) => ({
      name: caseGallery[caseStudy.slug].title[locale],
      url: portfolioCanonicalUrl(
        `/case-studies/${caseStudy.slug}`,
        "copy" in caseStudy ? locale : caseStudyLocale(caseStudy, locale),
      ),
    })),
    ...projects.map((project) => ({
      name: project.title,
      url: portfolioCanonicalUrl(`/projects/${project.slug}`, locale),
    })),
  ];
  const search = searchTerms(query);
  const matchesStudy = (study: (typeof studies)[number]) => {
    const article = study.copy[locale];
    return !search.length || matchesSearch(searchTerms([
      article.title, study.copy.en.title, article.role, article.summary, article.problem,
      discipline && engineeringChecks[study.slug] ? article.example[0] : "",
      discipline ? engineeringChecks[study.slug]?.[locale] : "",
      study.group.name[locale], study.group.name.en, study.group === disciplines[1] ? "FDE" : "",
      serviceNames.get("/services/" + study.service), ...study.stack,
    ].join(" ")), search);
  };
  const filteredEngineering = engineering.filter(matchesStudy);
  const filteredProjects = projects.filter((project) =>
    !search.length || matchesSearch(searchTerms([
      project.title,
      projectTopic(project, locale),
      project.summary[locale],
      isWebApps ? webAppExamples[project.slug]?.[locale] : "",
      ...project.features[locale],
      serviceNames.get(projectEnquiry(project).service),
      portfolioCategories.find((item) => item.slug === project.category)?.name[locale],
    ].join(" ")), search),
  );
  const filteredCaseStudies = visibleCaseStudies.filter((caseStudy) => {
    if (!search.length) return true;
    const card = caseGallery[caseStudy.slug];
    if (matchesSearch(searchTerms([card.title[locale], card.summary[locale], card.label[locale]].join(" ")), search)) return true;
    const engineeringStudy = findStudy(caseStudy.slug);
    if (engineeringStudy && matchesStudy(engineeringStudy)) return true;
    if ("copy" in caseStudy) {
      const study = caseStudy.copy[locale];
      return matchesSearch(searchTerms([
        study.title,
        study.shortTitle,
        study.summary,
        study.question,
        caseStudy.copy.en.shortTitle,
        caseStudySource[caseStudy.kind][locale],
        serviceNames.get(`/services/${caseStudy.service}`),
      ].join(" ")), search);
    }
    const serviceName = serviceNames.get(caseStudy.relatedService.href) ?? caseStudy.relatedService.label;
    return matchesSearch(searchTerms([
      caseStudy.title,
      caseStudy.cardTitle,
      caseStudy.summary,
      serviceName,
      translatePageCopy(serviceName, locale),
      caseStudy.relatedService.label,
      translatePageCopy(caseStudy.title, locale),
      translatePageCopy(caseStudy.cardTitle, locale),
      translatePageCopy(caseStudy.summary, locale),
      translatePageCopy(caseStudy.relationship, locale),
      ...caseStudy.snapshot.map(({ value }) => translatePageCopy(value, locale)),
    ].join(" ")), search);
  });
  const visibleCount = filteredEngineering.length + filteredProjects.length + filteredCaseStudies.length;
  const scrollToResultsIfNeeded = () => {
    if (!resultsRef.current) return;
    const top = resultsRef.current.getBoundingClientRect().top + window.scrollY;
    if (window.scrollY > top) resultsRef.current.scrollIntoView({ block: "start", behavior: "instant" });
  };
  const updateSearch = (value: string) => {
    setQuery(value);
    scrollToResultsIfNeeded();
  };
  const clearSearch = () => {
    updateSearch("");
    searchRef.current?.focus();
  };
  return (
    <div className="projects-page work-directory min-h-screen bg-white font-sans text-foreground [overflow-wrap:anywhere]" data-view={view}>
      <Seo
        title={discipline ? text(title + " projects", "Έργα | " + title, title + " – Projekte")[locale]
          : title}
        description={description}
        path={path}
        image={engineering[0]?.social ?? projectImage(projects[0], "social")}
        translatedLocales={LOCALES}
        structuredData={[
          {
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            "@id": `${url}#webpage`,
            name: title,
            description,
            url,
            inLanguage: locale,
            isPartOf: { "@id": "https://www.bisolutions.group/#website" },
            mainEntity: { "@id": `${url}#projects` },
          },
          {
            "@context": "https://schema.org",
            "@type": "ItemList",
            "@id": `${url}#projects`,
            name: title,
            numberOfItems: entries.length,
            itemListElement: entries.map((entry, index) => ({
              "@type": "ListItem",
              position: index + 1,
              ...entry,
            })),
          },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: "BI Solutions Group",
                item: portfolioCanonicalUrl("/", locale),
              },
              {
                "@type": "ListItem",
                position: 2,
                name: copy.title[locale],
                item: portfolioCanonicalUrl("/projects", locale),
              },
              ...(category
                ? [{ "@type": "ListItem", position: 3, name: title, item: url }]
                : []),
            ],
          },
        ]}
      />
      <Navbar />
      <main id="main-content" tabIndex={-1} className="page-main">
        <div className="site-container">
          <header className="work-intro">
            <div>
              <h1>{title}</h1>
              {category ? <p>{description}</p> : (
                <p translate="no">
                  {directoryIntro.map(part => part.href ? (
                    <Link key={part.href} href={part.href} className="font-semibold underline underline-offset-4">
                      {part.copy[locale]}
                    </Link>
                  ) : part.copy[locale])}.
                </p>
              )}
            </div>
            <div className="work-search">
              <Search size={19} aria-hidden />
              <input ref={searchRef} type="search" id="project-search"
                aria-label={copy.search[locale]} placeholder={copy.search[locale] + "…"}
                aria-controls="project-results" value={query} onChange={event => updateSearch(event.target.value)} />
              {query && <button type="button" onClick={clearSearch} aria-label={copy.clearSearch[locale]}><X size={17} aria-hidden /></button>}
            </div>
          </header>
          <div className="work-toolbar">
            <nav aria-label={copy.title[locale]} className="work-filters">
              <Link href="/projects" aria-current={!category ? "page" : undefined} onClick={() => setQuery("")}>
                {copy.all[locale]}
              </Link>
              {disciplines.map(item => (
                <Link key={item.slug} href={"/projects/category/" + item.slug}
                  aria-current={category === item ? "page" : undefined} onClick={() => setQuery("")}>
                  {item === disciplines[2] ? text("Data Engineering", "Μηχανική δεδομένων", "Datenengineering")[locale] : item.name[locale]}
                </Link>
              ))}
              <details ref={more}
                onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) e.currentTarget.open = false; }}
                onKeyDown={e => {
                  if (e.key === "Escape") {
                    e.currentTarget.open = false;
                    e.currentTarget.querySelector("summary")?.focus();
                  }
                }}>
                <summary className={category && !discipline ? "selected" : ""}>
                  {text("More", "Περισσότερα", "Weitere")[locale]} <ChevronDown size={16} aria-hidden />
                </summary>
                <div onClick={() => {setQuery(""); if (more.current) more.current.open = false;}}>
                  <a href={local("/projects#case-studies")}>{t.nav.caseStudies}</a>
                  {portfolioCategories.map(item => (
                    <Link key={item.slug} href={"/projects/category/" + item.slug} aria-current={category === item ? "page" : undefined}>
                      {item.name[locale]}
                    </Link>
                  ))}
                </div>
              </details>
            </nav>
            <select className="work-select" value={category?.slug ?? ""} aria-label={copy.browseCategory[locale]}
              onChange={event => {
                setQuery("");
                const value = event.target.value;
                if (value === "case-studies") window.location.assign(local("/projects#case-studies"));
                else navigate(value ? "/projects/category/" + value : "/projects");
              }}>
              <option value="">{copy.all[locale]}</option>
              {disciplines.map(item => <option key={item.slug} value={item.slug}>{item.name[locale]}</option>)}
              <option value="case-studies">{t.nav.caseStudies}</option>
              {portfolioCategories.map(item => <option key={item.slug} value={item.slug}>{item.name[locale]}</option>)}
            </select>
            <div className="work-controls">
              <span role="status" aria-live="polite" aria-atomic="true">
                {query ? visibleCount + " / " : ""}{entries.length} {locale === "de" ? copy.nav.de : copy.nav[locale].toLocaleLowerCase(locale)}
              </span>
              <div role="group" aria-label={copy.view[locale]}>
                {([
                  { value: "cards", label: copy.cards[locale], icon: LayoutGrid },
                  { value: "compact", label: copy.compact[locale], icon: List },
                ] as const).map(({value, label, icon: Icon}) => (
                  <button type="button" aria-label={label} title={label} key={value} aria-pressed={view === value}
                    aria-controls="project-results" onClick={() => { setView(value); scrollToResultsIfNeeded(); }}>
                    <Icon size={18} aria-hidden />
                  </button>
                ))}
              </div>
            </div>
          </div>
          <div ref={resultsRef} id="project-results">
            {discipline && !search.length && view === "cards" && (
              <EngineeringComparison studies={engineering} locale={locale} />
            )}
            {filteredEngineering.length > 0 && (
              <section aria-label={title} className="work-gallery">
                <h2 className="sr-only">{discipline ? title : text("Engineering case studies", "Τεχνικές μελέτες", "Technische Fallstudien")[locale]}</h2>
                {filteredEngineering.map((study, index) => <EngineeringCard key={study.slug} study={study} eager={index === 0} deferMobile={index !== 0} />)}
              </section>
            )}
            {!category && filteredCaseStudies.length > 0 && (
              <section
                id="case-studies"
                aria-labelledby="case-studies-heading"
                className="projects-section section-gap scroll-mt-28"
              >
                <div className="projects-section__intro mb-8 max-w-3xl">
                  <h2
                    id="case-studies-heading"
                    className="section-title text-gray-950"
                  >
                    {t.nav.caseStudies}
                  </h2>
                  <p className="mt-4 leading-relaxed text-gray-600">
                    {copy.caseStudiesDescription[locale]}
                  </p>
                </div>
                <div className="work-gallery">
                  {filteredCaseStudies.map((caseStudy) => (
                    <CaseStudyCard key={caseStudy.slug} caseStudy={caseStudy} compact={view === "compact"} />
                  ))}
                </div>
                <div className="mt-7 flex flex-wrap items-center gap-x-6 text-sm font-semibold underline-offset-4">
                  <Link href="/services" className="inline-flex min-h-11 items-center underline">{serviceNames.get("/services")}</Link>
                  {locale === "en" && <>
                    <Link href="/us/power-bi-consulting" className="inline-flex min-h-11 items-center underline">Power BI consulting for US teams</Link>
                    <Link href="/us/ai-automation" className="inline-flex min-h-11 items-center underline">US invoice automation pilot</Link>
                  </>}
                </div>
              </section>
            )}
            {categories.filter((item) => filteredProjects.some((project) => project.category === item.slug)).map((item) => (
              <section
                key={item.slug}
                aria-labelledby={`category-${item.slug}`}
                className={category ? "projects-section scroll-mt-28" : "projects-section section-gap scroll-mt-28"}
              >
                {!category ? (
                  <div className="projects-section__intro mb-8 max-w-3xl">
                    <h2 id={`category-${item.slug}`} className="section-title text-gray-950">
                      {item.name[locale]}
                    </h2>
                    <p className="mt-4 leading-relaxed text-gray-600">
                      {item.description[locale]}
                    </p>
                  </div>
                ) : isWebApps && !search.length && view === "cards" ? (
                  <WebAppComparison locale={locale} headingId={`category-${item.slug}`} />
                ) : (
                  <h2 id={`category-${item.slug}`} className="sr-only">{copy.nav[locale]}</h2>
                )}
                <div className="card-grid">
                  {filteredProjects
                    .filter((project) => project.category === item.slug)
                    .map((project) => (
                      <ProjectCard key={project.slug} project={project} compact={view === "compact"} />
                    ))}
                </div>
              </section>
            ))}
            {visibleCount === 0 && (
              <div className="content-panel my-8 text-center">
                <p>{copy.noResults[locale]}</p>
                <Button type="button" variant="outline" onClick={clearSearch} className="mt-4">{copy.clearSearch[locale]}</Button>
              </div>
            )}
          </div>
          <div className="content-panel section-gap">
            <p className="max-w-3xl text-sm leading-relaxed text-gray-600">
              {copy.note[locale]}
            </p>
            <Link
              href={category && !discipline && category.slug !== "web-apps-dashboards"
                ? `/start-a-project?need=web-app&source=projects&context=${category.slug}`
                : "/start-a-project?source=projects"}
              className="mt-6 inline-flex min-h-11 items-center rounded-full bg-black px-6 py-3 font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-4"
            >
              {copy.start[locale]}
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
