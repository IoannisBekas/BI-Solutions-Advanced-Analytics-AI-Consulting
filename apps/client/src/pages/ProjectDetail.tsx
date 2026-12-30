import { Link, useRoute } from "wouter";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Seo } from "@/components/seo/Seo";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { findStudy } from "@/data/engineering";
import { EngineeringStudy } from "@/components/projects/EngineeringStudy";
import { SynergoCaseStudy, synergoTitles } from "@/components/projects/SynergoCaseStudy";
import { useLocale } from "@/i18n/LocaleProvider";
import { LOCALES } from "@/i18n/config";
import {
  portfolioProjects,
  portfolioCopy as copy,
  projectImage,
  portfolioCanonicalUrl,
  projectCategory,
} from "@/data/portfolio";
import { projectEnquiry, projectTopic, relatedProjects } from "@/data/projectTopics";
import { projectWalkthrough } from "@/data/projectWalkthroughs";
import { servicesForLocale } from "@/data/serviceNavigation";
import { withAssetBase } from "@/lib/site";
import { trackEvent } from "@/lib/analytics";
import NotFound from "@/pages/NotFound";

export default function ProjectDetail() {
  const [, params] = useRoute("/projects/:slug");
  const { locale } = useLocale();
  const study = findStudy(params?.slug);
  if (study?.path === `/projects/${params?.slug}`) return <EngineeringStudy study={study} />;
  const project = portfolioProjects.find((item) => item.slug === params?.slug);
  if (!project) return <NotFound />;
  const category = projectCategory(project);
  const path = `/projects/${project.slug}`;
  const url = portfolioCanonicalUrl(path, locale);
  const related = relatedProjects(project);
  const topic = projectTopic(project, locale) ?? category.name[locale];
  const enquiry = projectEnquiry(project);
  const walkthrough = projectWalkthrough(project.slug, locale);
  const isSynergo = project.slug === "e-synergo";
  const service = servicesForLocale(locale).find((item) => item.href === enquiry.service);
  return (
    <div className="min-h-screen bg-[var(--surface-paper)] font-sans text-foreground [overflow-wrap:anywhere]">
      <Seo
        title={isSynergo ? synergoTitles[locale] : `${project.title} — ${topic}`}
        description={project.summary[locale]}
        path={path}
        image={projectImage(project, "social")}
        translatedLocales={LOCALES}
        structuredData={[
          {
            "@context": "https://schema.org",
            "@type": "CreativeWork",
            "@id": `${url}#project`,
            name: project.title,
            description: project.summary[locale],
            url,
            image: `https://www.bisolutions.group${projectImage(project, "social")}`,
            inLanguage: locale,
            genre: category.name[locale],
            creator: { "@id": "https://www.bisolutions.group/#organization" },
            mainEntityOfPage: { "@id": url + "#webpage" },
            ...(isSynergo && {
              citation: [project.url, project.url + "services/", project.url + "contact/"],
              about: { "@type": "Service", "@id": portfolioCanonicalUrl(enquiry.service, locale) + "#service" },
            }),
            workExample: {
              "@type": "WebSite",
              url: project.url,
              name: project.title,
            },
            isPartOf: {
              "@type": "CollectionPage",
              "@id": portfolioCanonicalUrl("/projects", locale) + "#webpage",
              url: portfolioCanonicalUrl("/projects", locale),
            },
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
              {
                "@type": "ListItem",
                position: 3,
                name: category.name[locale],
                item: portfolioCanonicalUrl(
                  `/projects/category/${category.slug}`,
                  locale,
                ),
              },
              {
                "@type": "ListItem",
                position: 4,
                name: project.title,
                item: url,
              },
            ],
          },
        ]}
      />
      <Navbar />
      <main id="main-content" tabIndex={-1} className="page-main">
        <div className="site-container">
          <nav
            aria-label={copy.all[locale]}
            className="mb-10 flex flex-wrap gap-x-5 gap-y-3 text-sm text-gray-600"
          >
            <Link
              href="/projects"
              className="inline-flex min-h-11 items-center gap-2 hover:underline"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              {copy.all[locale]}
            </Link>
            <Link
              href={`/projects/category/${category.slug}`}
              className="inline-flex min-h-11 items-center hover:underline"
            >
              {category.name[locale]}
            </Link>
          </nav>
          <header className="max-w-4xl">
            <p className="text-sm font-semibold uppercase tracking-wider text-[var(--brand-accent)]">
              {category.name[locale]}
            </p>
            <h1
              className="page-title mt-5 text-gray-950"
              translate="no"
            >
              {project.title}
            </h1>
            <p className="body-lead reading-width mt-6 text-gray-600">
              {project.summary[locale]}
            </p>
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackEvent("website_project_open", {
                  project: project.slug,
                  placement: "project_detail",
                  target: project.url,
                })
              }
              className="mt-8 inline-flex min-h-12 items-center gap-3 rounded-full bg-black px-6 py-3 font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-4"
            >
              {copy.live[locale]}
              <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="sr-only">{copy.newTab[locale]}</span>
            </a>
          </header>
          <figure className="mt-12">
            <img
              src={withAssetBase(projectImage(project))}
              srcSet={`${withAssetBase(projectImage(project, "800"))} 800w, ${withAssetBase(projectImage(project))} 1440w`}
              sizes="(min-width: 1440px) 1320px, 100vw"
              width={1440}
              height={810}
              alt={`${project.title} — ${topic}`}
              fetchPriority="high"
              className="aspect-video w-full rounded-[var(--radius-bi-panel)] border border-gray-200 bg-white object-cover"
            />
            <figcaption className="mt-4 text-sm leading-relaxed text-gray-500">
              {copy.captureNote[locale]}
            </figcaption>
          </figure>
          <div className="mt-16 grid gap-10 lg:grid-cols-2">
            {isSynergo ? (
              <SynergoCaseStudy locale={locale} site={project.url} />
            ) : (
              <section className="content-panel" translate={walkthrough ? "no" : undefined}>
                <h2 className="article-heading">
                  {walkthrough?.heading ?? copy.overview[locale]}
                </h2>
                <p className="mt-5 leading-relaxed text-gray-600">
                  {walkthrough?.example ?? category.description[locale]}
                </p>
                <p className="mt-5 text-sm leading-relaxed text-gray-500">
                  {walkthrough?.check ?? copy.note[locale]}
                </p>
                {walkthrough && (
                  <Link
                    href={walkthrough.href}
                    className="mt-5 inline-flex min-h-11 items-center font-semibold underline underline-offset-4"
                  >
                    {walkthrough.link}
                  </Link>
                )}
              </section>
            )}
            <section className="content-panel">
              <h2 className="article-heading">
                {copy.features[locale]}
              </h2>
              <ul className="mt-5 space-y-4">
                {project.features[locale].map((feature) => (
                  <li
                    key={feature}
                    className="flex gap-3 leading-relaxed text-gray-700"
                  >
                    <span
                      className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[var(--brand-accent)]"
                      aria-hidden="true"
                    />
                    {feature}
                  </li>
                ))}
              </ul>
              <Link
                href={enquiry.service}
                className="mt-8 inline-flex min-h-11 items-center font-semibold underline underline-offset-4"
              >
                {service?.name ?? copy.service[locale]}
              </Link>
              <Link
                href={enquiry.guide.href}
                className="flex min-h-11 items-center font-semibold underline underline-offset-4"
              >
                {enquiry.guide[locale]}
              </Link>
              {locale === "el" && project.slug === "paroli-direct-ordering" && (
                <Link
                  href="/online-paraggelies"
                  className="flex min-h-11 items-center font-semibold underline underline-offset-4"
                >
                  Απευθείας online παραγγελίες για εστιατόρια
                </Link>
              )}
            </section>
          </div>
          <section className="mt-16">
            <h2 className="section-title mb-8">
              {copy.related[locale]}
            </h2>
            <div className="card-grid">
              {related.map((item) => (
                <ProjectCard key={item.slug} project={item} />
              ))}
            </div>
          </section>
          <Link
            href={enquiry.href}
            onClick={() => trackEvent("contact_cta_click", {
              placement: "project_detail", project: project.slug, need: enquiry.need,
            })}
            className="mt-12 inline-flex min-h-12 items-center rounded-full bg-black px-6 py-3 font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-4"
          >
            {copy.start[locale]}
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
