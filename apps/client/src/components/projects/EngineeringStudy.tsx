import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronRight, Plus } from "lucide-react";
import { Link } from "wouter";
import portrait from "@/assets/founder-96.webp";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Seo } from "@/components/seo/Seo";
import { founder, organizationId } from "@/components/seo/consultancy";
import { findStudy, risenfire, sourceNames, text, type Study } from "@/data/engineering";
import { workflows } from "@/data/engineering/workflows";
import { risenfireMobileCover } from "@/data/portfolioCovers";
import { portfolioCanonicalUrl, portfolioCopy, portfolioProjects } from "@/data/portfolio";
import { caseStudyGuides, projectEnquiry } from "@/data/projectTopics";
import { servicesForLocale } from "@/data/serviceNavigation";
import { useLocale } from "@/i18n/LocaleProvider";
import { LOCALES, LOCALE_TAGS, type Locale } from "@/i18n/config";
import { trackEvent } from "@/lib/analytics";
import { CANONICAL_SITE_ORIGIN, withAssetBase } from "@/lib/site";
import { Cover, EngineeringCard } from "./EngineeringCard";
import { DecisionSheet } from "./DecisionSheet";

const labels = {
  problem: text("The problem", "Το πρόβλημα", "Die Aufgabe"),
  steps: text("How it works", "Πώς λειτουργεί", "So funktioniert es"),
  example: text("Worked example", "Παράδειγμα", "Praxisbeispiel"),
  outcome: text("Results and limits", "Αποτελέσματα και περιορισμοί", "Ergebnisse und Grenzen"),
  tools: text("Technology", "Τεχνολογία", "Technologien"),
  questions: text("Questions and answers", "Ερωτήσεις και απαντήσεις", "Fragen und Antworten"),
  sources: text("Sources and further reading", "Πηγές και επιπλέον υλικό", "Quellen und weitere Informationen"),
  worksheet: text("Planning worksheet", "Φύλλο εργασίας", "Arbeitsblatt"),
  related: text("Related case studies", "Σχετικές μελέτες", "Ähnliche Fallstudien"),
  nav: text("In this study", "Στη μελέτη", "In dieser Fallstudie"),
};

function metadata(study: Study, locale: Locale) {
  const {slug, path, group, links, service, social, stack} = study;
  const { title, summary, seoTitle } = study.copy[locale];
  const canonical = (path: string) => portfolioCanonicalUrl(path, locale);
  const url = canonical(path);
  const shared = { url, inLanguage: LOCALE_TAGS[locale], description: summary, image: CANONICAL_SITE_ORIGIN + social };
  const author = founder(locale);
  const demo = links.find(([type]) => type === "demo" || type === "product" || type === "math");
  return [
    {
      ...shared, "@type": "CreativeWork", "@id": url + "#project",
      name: title, genre: group.name[locale], keywords: stack,
      creator: slug === risenfire || demo?.[0] === "product" ? { "@id": organizationId } : author,
      subjectOf: { "@id": url + "#article" },
      isPartOf: { "@id": canonical("/projects") + "#webpage" },
      about: [
        { "@id": canonical("/services/" + service) + "#service", "@type": "Service" },
        ...stack.map(name => ({ "@type": "Thing", name })),
      ],
      ...(slug === risenfire ? { isBasedOn: links[0][1] } : {}),
      ...(demo ? { workExample: { "@type": "WebSite", url: demo[1], name: title } } : {}),
    },
    {
      ...shared, "@type": "Article", "@id": url + "#article",
      headline: seoTitle, name: title, author, publisher: { "@id": organizationId },
      mainEntityOfPage: { "@id": url + "#webpage" }, about: { "@id": url + "#project" },
      articleSection: group.name[locale], citation: links.map(([,link]) => link),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        ["BI Solutions Group", "/"],
        [portfolioCopy.title[locale], "/projects"],
        [group.name[locale], "/projects/category/" + group.slug],
        [title, path],
      ].map(([name, route], index) => ({ "@type": "ListItem", position: index + 1, name, item: canonical(route) })),
    },
  ];
}

export function EngineeringStudy({ study }: { study: Study }) {
  const { locale } = useLocale();
  const { slug, group, stack, metrics, links, service } = study;
  const copy = study.copy[locale];
  const l = (key: keyof typeof labels) => labels[key][locale];
  const planning = slug === risenfire;
  const assistant = slug === "power-bi-ai-assistant";
  const cta = planning
    ? text("Plan a similar report", "Σχεδιάστε μια παρόμοια αναφορά", "Ähnlichen Bericht planen")[locale]
    : portfolioCopy.start[locale];
  const servicePath = "/services/" + service;
  const serviceName = servicesForLocale(locale).find(item => item.href === servicePath)?.name;
  const need = service === "power-bi-consulting" ? "business-intelligence" : service === "data-strategy-cloud" ? "data-strategy" : "ai-automation";
  const enquiry = `/start-a-project?need=${need}&source=case-study&service=${service}&context=${slug}`;
  const previous = portfolioProjects.find(item => item.slug === slug);
  const guide = previous ? projectEnquiry(previous).guide : caseStudyGuides[slug];
  const sections = ["problem", "steps", "example", "outcome", "tools", "questions", "sources", ...(planning ? ["worksheet" as const] : [])] as const;
  const dir = "/projects/category/" + group.slug;
  const source = ([kind, href]: Study["links"][number]) => (
    <a key={href} href={href} target="_blank" rel="noopener noreferrer"
       onClick={() => trackEvent("website_project_open", {project: slug, placement: "project_detail", target: href})}>
      {sourceNames[kind][locale]}<ArrowUpRight size={17} aria-hidden />
    </a>
  );

  return (
    <div className="study-page">
      <Seo title={copy.seoTitle} description={copy.summary} path={study.path}
        type="article" translatedLocales={LOCALES} image={study.social} structuredData={metadata(study, locale)} />
      <Navbar />
      <main id="main-content" tabIndex={-1} className="page-main site-container" translate="no">
        <nav className="study-breadcrumb" aria-label={portfolioCopy.all[locale]}>
          <Link href="/projects"><ArrowLeft size={16} aria-hidden />{portfolioCopy.all[locale]}</Link>
          <ChevronRight size={14} aria-hidden />
          <Link href={dir}>{group.name[locale]}</Link>
        </nav>
        <article>
          <header className="study-hero">
            <div className="study-lead">
              <p className="study-eyebrow">{copy.role}</p>
              <h1>{copy.title}</h1>
              <p>{copy.summary}</p>
              <div className="study-byline">
                <Link href="/about"><img src={portrait} width={38} height={38} alt="" />Ioannis Bekas</Link>
                {source(links[0])}
              </div>
              {planning && (
                <a href="#worksheet" className="mt-4 inline-block text-sm font-medium leading-relaxed underline underline-offset-4">
                  {text("Try the sample worksheet. How can one person be overbooked when the team still has time?",
                    "Δοκιμάστε το φύλλο εργασίας. Πώς γίνεται να λείπουν ώρες από έναν εργαζόμενο ενώ η ομάδα έχει ακόμη χρόνο;",
                    "Testen Sie das Arbeitsblatt. Wie kann eine Person überbucht sein, obwohl das Team noch Zeit hat?")[locale]}
                </a>
              )}
            </div>
            {planning ? (
              <picture>
                <source media={risenfireMobileCover.media} type={risenfireMobileCover.type}
                  srcSet={withAssetBase(risenfireMobileCover.path)} />
                <Cover study={study} eager />
              </picture>
            ) : <Cover study={study} eager />}
          </header>
          <div className="study-body">
            <aside>
              <nav aria-label={l("nav")}>
                <p className="study-eyebrow">{l("nav")}</p>
                {sections.map(id => <a key={id} href={"#" + id}>{l(id)}</a>)}
              </nav>
            </aside>
            <div className="study-article">
              <section id="problem">
                <h2>{l("problem")}</h2><p>{copy.problem}</p>
                <dl className="study-metrics">
                  {metrics.map(({value, label}) => (
                    <div key={label.en}>
                      <dt>{label[locale]}</dt>
                      <dd>{value.replaceAll(",", locale === "en" ? "," : ".")}</dd>
                    </div>
                  ))}
                </dl>
              </section>
              <section id="steps">
                <h2>{l("steps")}</h2>
                <div className="study-flow" role="list">
                  {workflows[slug][locale].map((stage, i) => (
                    <span key={stage} role="listitem">
                      {i > 0 && <ArrowRight size={17} aria-hidden />}{stage}
                    </span>
                  ))}
                </div>
                <ol>{copy.steps.map(([title, detail], i) => (
                  <li key={title}>
                    <span aria-hidden>{String(i + 1).padStart(2, "0")}</span>
                    <div><h3>{title}</h3><p>{detail}</p></div>
                  </li>
                ))}</ol>
              </section>
              <section id="example">
                <span className="study-eyebrow">{l("example")}</span>
                <h2>{copy.example[0]}</h2><p>{copy.example[1]}</p>
              </section>
              <section id="outcome">
                <h2>{l("outcome")}</h2><p>{copy.outcome}</p>
                {(planning || assistant) && (
                  <div className="mt-5 flex flex-wrap items-center gap-x-6 text-sm font-semibold underline-offset-4">
                    {locale === "en" && (planning ? (
                      <Link href="/services/dataverse-power-bi-reporting" className="inline-flex min-h-11 items-center underline">
                        Plan Dataverse reporting in Power BI
                      </Link>
                    ) : (
                      <Link href="/services/power-bi-performance-audit" className="inline-flex min-h-11 items-center underline">
                        Explore a Power BI performance audit
                      </Link>
                    ))}
                    {locale === "en" ? (
                      <Link href="/us/power-bi-consulting" className="inline-flex min-h-11 items-center underline">
                        Power BI consulting for US teams
                      </Link>
                    ) : (
                      <Link href="/services/power-bi-consulting#first-dashboard" className="inline-flex min-h-11 items-center underline">
                        {locale === "el" ? "Σχεδιάστε την πρώτη σας αναφορά Power BI" : "Den ersten Power-BI-Bericht planen"}
                      </Link>
                    )}
                  </div>
                )}
              </section>
              <section id="tools">
                <h2>{l("tools")}</h2>
                <ul className="work-tile__tools">{stack.map(tool => <li key={tool}>{tool}</li>)}</ul>
              </section>
              <section id="questions">
                <h2>{l("questions")}</h2>
                {copy.questions.map(([question, answer]) => (
                  <details key={question}>
                    <summary>{question}<Plus size={19} aria-hidden /></summary>
                    <p>{answer}</p>
                  </details>
                ))}
              </section>
              <section id="sources"><h2>{l("sources")}</h2>
                {links.map(source)}
                {guide && <Link href={guide.href}>{guide[locale]} <ArrowUpRight size={17} aria-hidden /></Link>}
                {planning && <Link href="/projects#case-studies">{portfolioCopy.title[locale]} <ArrowUpRight size={17} aria-hidden /></Link>}
              </section>
              {planning && <DecisionSheet service={service} slug={slug} />}
              <div className="study-contact">
                <Link href={servicePath}>{serviceName}<ArrowUpRight size={18} aria-hidden /></Link>
                <Link href={enquiry} onClick={() => trackEvent("case_study_cta", {case_study:slug, service, locale})}>
                  {cta} <ArrowUpRight size={18} aria-hidden />
                </Link>
              </div>
            </div>
          </div>
        </article>
        <section className="study-related">
          <h2>{l("related")}</h2>
          <div className="work-gallery">
            {study.related.map(slug => <EngineeringCard key={slug} study={findStudy(slug)!} />)}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
