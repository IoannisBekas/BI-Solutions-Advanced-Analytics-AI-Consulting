import { Link, useRoute } from "wouter";
import type { ReactNode } from "react";
import {
  ArrowRight,
  Calendar,
  Clock,
  RefreshCw,
  Share2,
  Linkedin,
  Twitter,
  Tag,
} from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Seo } from "@/components/seo/Seo";
import { founder, organizationId } from "@/components/seo/consultancy";
import { GuideCheck, guideAction } from "@/components/blog/GuideCheck";
import { ArticleVisual } from "@/components/blog/ArticleVisual";
import { articleGuides, articleServices } from "@/components/blog/articleGuides";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { ResourcePageHero } from "@/components/sections/ResourcePageHero";
import { Button } from "@/components/ui/button";
import {
  getBlogPostBySlug,
  getPostsForSlugs,
  getRelatedPosts,
  isBlogPostIndexable,
} from "@/data/blogData";
import { caseLinks } from "@/data/caseLinks";
import { CANONICAL_SITE_ORIGIN, getPublicSiteOrigin, withSiteBase } from "@/lib/site";
import { trackEvent } from "@/lib/analytics";
import { useLocale } from "@/i18n/LocaleProvider";
import { translatePageCopy } from "@/i18n/localizeDocument";
import { LOCALE_TAGS, localePrefix, type Locale } from "@/i18n/config";

const articleLabels = {
  en: {
    faq: "Frequently asked questions",
    read: "Read the guide",
    worksheet: "Open the project worksheet",
    related: "What to read next",
    contact: "What would you like to change?",
    brief: "Tell us how the process works today, where it breaks down and how you would check that a fix works. A short description is enough. Leave out confidential data.",
  },
  el: {
    faq: "Συχνές ερωτήσεις",
    read: "Διαβάστε τον οδηγό",
    worksheet: "Ανοίξτε το φύλλο εργασίας για το έργο σας",
    related: "Συνεχίστε με αυτά τα άρθρα",
    contact: "Τι θα θέλατε να αλλάξετε;",
    brief: "Περιγράψτε πώς λειτουργεί σήμερα η διαδικασία, πού δυσκολεύεστε και πώς θα ελέγξετε αν η λύση λειτουργεί. Αρκεί μια σύντομη περιγραφή χωρίς εμπιστευτικά δεδομένα.",
  },
  de: {
    faq: "Häufig gestellte Fragen",
    read: "Ratgeber lesen",
    worksheet: "Arbeitsblatt für Ihr Projekt öffnen",
    related: "Weitere Empfehlungen",
    contact: "Was möchten Sie ändern?",
    brief: "Wie läuft der Prozess heute ab, wo hakt es und woran würden Sie eine Verbesserung erkennen? Eine kurze Beschreibung ohne vertrauliche Daten genügt.",
  },
};

const studyTitles: Record<string, Record<Locale, string>> = {
  "risenfire-workforce-reporting": {
    en: "See how Risenfire uses Power BI to plan staff capacity",
    el: "Δείτε πώς η Risenfire σχεδιάζει την κατανομή εργασίας με το Power BI",
    de: "So plant Risenfire die Personalkapazität mit Power BI",
  },
  "accounting-firm-automation": {
    en: "Read what an accounting firm says about automating its work",
    el: "Διαβάστε πώς αξιολογεί ένα λογιστικό γραφείο την αυτοματοποίηση των εργασιών του",
    de: "Wie ein Buchhaltungsbüro die Automatisierung seiner Abläufe bewertet",
  },
  "survey-data-reporting": {
    en: "Read an institute director’s account of survey design and reporting",
    el: "Διαβάστε πώς περιγράφει ο διευθυντής ενός ινστιτούτου τη δουλειά μας σε έρευνες και αναφορές",
    de: "Wie ein Institutsleiter die Arbeit an Umfragen und Berichten beschreibt",
  },
  "multilingual-enquiry-journey": {
    en: "See how we tested the enquiry form on our own site in three languages",
    el: "Δείτε πώς ελέγξαμε τη φόρμα επικοινωνίας του ιστοτόπου μας σε τρεις γλώσσες",
    de: "So haben wir unser eigenes Anfrageformular in drei Sprachen getestet",
  },
  "ai-learning-products": {
    en: "See how we organised 16 AI learning packs in English and Greek",
    el: "Δείτε πώς οργανώσαμε τις ασκήσεις AI σε 16 πακέτα εξάσκησης σε δύο γλώσσες",
    de: "Wie wir aus KI-Übungen 16 Lernpakete in zwei Sprachen entwickelt haben",
  },
  "data-analysis-mentoring": {
    en: "Read a learner’s account of mentoring in data analysis",
    el: "Διαβάστε την εμπειρία ενός εκπαιδευόμενου από το mentoring στην ανάλυση δεδομένων",
    de: "Wie ein Teilnehmer das Mentoring zur Datenanalyse erlebt hat",
  },
};

const monthNumbers: Record<string, string> = {
  January: "01",
  February: "02",
  March: "03",
  April: "04",
  May: "05",
  June: "06",
  July: "07",
  August: "08",
  September: "09",
  October: "10",
  November: "11",
  December: "12",
};

function toSchemaDate(value: string) {
  const match = value.match(/^([A-Za-z]+) (\d{1,2}), (\d{4})$/);
  if (!match || !monthNumbers[match[1]]) {
    return value;
  }

  return `${match[3]}-${monthNumbers[match[1]]}-${match[2].padStart(2, "0")}`;
}

function renderRichText(line: string, locale: Locale) {
  const nodes: ReactNode[] = [];
  const anchorPattern = /<a\s+[^>]*href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi;
  let cursor = 0;
  let match: RegExpExecArray | null;

  while ((match = anchorPattern.exec(line)) !== null) {
    if (match.index > cursor) {
      nodes.push(...renderBoldText(line.slice(cursor, match.index), nodes.length));
    }

    const href = sanitizeHref(match[1], locale);
    const label = stripRichText(match[2]) || href;
    if (href) {
      nodes.push(
        <a
          key={`link-${nodes.length}`}
          href={href}
          target={href.startsWith("/") ? undefined : "_blank"}
          rel={href.startsWith("/") ? undefined : "noopener noreferrer"}
          className="text-gray-900 underline decoration-gray-300 underline-offset-4 hover:text-gray-600"
        >
          {label}
        </a>,
      );
    } else {
      nodes.push(label);
    }

    cursor = anchorPattern.lastIndex;
  }

  if (cursor < line.length) {
    nodes.push(...renderBoldText(line.slice(cursor), nodes.length));
  }

  return nodes;
}

function renderBoldText(value: string, keyOffset: number): ReactNode[] {
  const parts = value.split(/(\*\*[\s\S]+?\*\*)/g);
  return parts
    .filter(Boolean)
    .map((part, index) => {
      if (part.startsWith("**") && part.endsWith("**")) {
        return <strong key={`strong-${keyOffset}-${index}`}>{part.slice(2, -2)}</strong>;
      }
      return part;
    });
}

const serviceDetailPaths = new Map([
  ...Object.entries(articleServices).map(([key, { href }]) => [key, href] as const),
  ["business-intelligence-semantic-modeling", articleServices["power-bi-consulting"].href],
  ["ai-automation-consulting", articleServices["ai-automation"].href],
  ["ai-consulting-greece", articleServices["ai-automation"].href],
  ["digital-transformation-cloud-migration", articleServices["data-strategy-governance"].href],
  ["website-web-app-development", articleServices["website-app-development"].href],
  ["content-operations-automation", "/services/content-operations-digital-products"],
  ["ai-literacy-change-management", articleServices["ai-governance-literacy-adoption"].href],
  ["mlops-productionization", articleServices["mlops-model-monitoring"].href],
]);
// Imported articles can use an older catalogue key or the current service slug.
for (const path of Array.from(serviceDetailPaths.values())) {
  if (path.startsWith("/services/")) serviceDetailPaths.set(path.slice("/services/".length), path);
}

function sanitizeHref(value: string, locale: Locale) {
  try {
    const siteOrigin = getPublicSiteOrigin();
    const parsed = new URL(value, siteOrigin);
    if (parsed.protocol === "http:" || parsed.protocol === "https:" || parsed.protocol === "mailto:") {
      if ((parsed.origin === siteOrigin || parsed.origin === CANONICAL_SITE_ORIGIN) &&
          /^\/(?:blog|case-studies|projects)\//.test(parsed.pathname)) {
        return withSiteBase(localePrefix(locale) + parsed.pathname + parsed.search + parsed.hash);
      }
      const serviceMatch = parsed.pathname.match(/^\/services\/([^/]+)\/?$/);
      if (serviceMatch && (parsed.origin === siteOrigin || parsed.origin === CANONICAL_SITE_ORIGIN)) {
        const detail = serviceDetailPaths.get(serviceMatch[1]) ?? `/services#${serviceMatch[1]}`;
        const [path, anchor] = detail.split("#");
        return withSiteBase(localePrefix(locale) + path + parsed.search + (anchor ? `#${anchor}` : parsed.hash));
      }

      return parsed.toString();
    }
  } catch {
    return "";
  }

  return "";
}

function stripRichText(value: string) {
  return value
    .replace(/<[^>]+>/g, " ")
    .replace(/\*\*/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function renderContent(content: string, locale: Locale) {
  const sections = content.split("\n\n");
  const faqIndex = sections.indexOf("## FAQ");

  return sections.map((section, index) => {
    if (section.startsWith("## ")) {
      return (
        <h2
          key={index}
          id={index === faqIndex ? "faq" : undefined}
          className="article-heading mt-10 scroll-mt-28 text-gray-950"
        >
          {index === faqIndex ? articleLabels[locale].faq : section.slice(3)}
        </h2>
      );
    }

    const answer = faqIndex >= 0 && index > faqIndex && section.match(/^\*\*(.+?)\*\*\s*(.+)$/);
    if (answer) {
      return (
        <div key={index} className="mt-6">
          <h3 className="font-semibold text-gray-950">{answer[1]}</h3>
          <p className="mt-2 text-base leading-relaxed text-gray-700">{renderRichText(answer[2], locale)}</p>
        </div>
      );
    }

    if (section.startsWith("> ")) {
      return (
        <blockquote
          key={index}
          className="my-8 rounded-[var(--radius-bi-card)] border border-gray-200 bg-gray-50 px-6 py-5"
        >
          <p
            className="text-base leading-relaxed text-gray-700"
          >
            {renderRichText(section.replace("> ", ""), locale)}
          </p>
        </blockquote>
      );
    }

    return (
      <p
        key={index}
        className="mt-5 text-base leading-relaxed text-gray-700"
      >
        {renderRichText(section, locale)}
      </p>
    );
  });
}

function localizeArticleContent(content: string, locale: Locale) {
  if (locale === "en") return content;

  return content
    .split("\n\n")
    .map((section) => {
      if (section.startsWith("## ")) {
        return `## ${translatePageCopy(section.slice(3), locale)}`;
      }
      if (section.startsWith("> ")) {
        return `> ${translatePageCopy(section.slice(2), locale)}`;
      }
      return translatePageCopy(section, locale);
    })
    .join("\n\n");
}

export default function BlogPost() {
  const { locale, t } = useLocale();
  const [, params] = useRoute("/blog/:slug");
  const slug = params?.slug || "";
  const post = getBlogPostBySlug(slug);

  if (!post) {
    return (
      <div className="resource-page min-h-screen bg-[var(--surface-paper)] font-sans text-foreground" data-hero-overlay="true">
        <Seo
          title="Article not found."
          description="The article you are looking for is not available at this route."
          robots="noindex,follow"
        />
        <Navbar />
        <main id="main-content" tabIndex={-1} className="pb-20">
          <ResourcePageHero
            eyebrow="Insights"
            title="Article not found."
            description="The article you are looking for is not available at this route."
            className="resource-page-hero--article"
            footer={
              <Button asChild className="rounded-full bg-white px-8 text-black hover:bg-gray-100">
                <Link href="/blog">Back to blog</Link>
              </Button>
            }
          />
        </main>
        <Footer />
      </div>
    );
  }

  // Canonical URL rather than window.location.href: identical on server and
  // client, so prerendered pages hydrate without mismatches.
  const blogUrl = `${CANONICAL_SITE_ORIGIN}${localePrefix(locale)}/blog`;
  const articleUrl = `${blogUrl}/${post.slug}`;
  const shareUrl = encodeURIComponent(articleUrl);
  const labels = articleLabels[locale];
  const guide = isBlogPostIndexable(slug) ? articleGuides[slug] : undefined;
  const relatedPosts = guide ? getPostsForSlugs(guide.related) : getRelatedPosts(slug, 2);
  const relatedService = guide && articleServices[guide.service];
  // The practical application can cover a different service from the article's main topic.
  const applicationPath = guide?.application?.href.split("#")[0];
  const study = caseLinks.find((item) => applicationPath === `/services/${item.service}`);
  const resources = [
    ...(locale === "en" && slug === "semantic-modeling-power-bi-clean-models"
      ? [{ href: "/us/power-bi-consulting", label: "Get a remote model review for a US finance team", event: "article_to_service" }] : []),
    ...(locale === "en" && slug === "ai-document-workflows-professional-services"
      ? [{ href: "/us/ai-automation", label: "Plan an invoice review pilot for a US team", event: "article_to_service" }] : []),
    ...(guide?.example ? [{ href: guide.example.href, label: guide.example[locale], event: "article_to_example" }] : []),
    ...(guide?.application ? [{ href: guide.application.href, label: guide.application[locale], event: "article_to_service" }] : []),
    ...(locale === "en" && guide?.specialist ? [{ ...guide.specialist, event: "article_to_service" }] : []),
    ...(study && studyTitles[study.slug] ? [
      { href: `/case-studies/${study.slug}`, label: studyTitles[study.slug][locale], event: "case_study_open", action: "guide" },
      { href: `/case-studies/${study.slug}#worksheet`, label: labels.worksheet, event: "case_study_open", action: "guide_worksheet" },
    ] : []),
  ];
  const projectParams = new URLSearchParams({ source: "insight", article: slug });
  if (guide) projectParams.set("service", guide.service);
  const author = founder(locale);
  const localizedTitle = translatePageCopy(post.title, locale);
  const localizedSeoTitle = translatePageCopy(post.seoTitle ?? post.title, locale);
  const localizedExcerpt = guide?.[locale] ?? translatePageCopy(post.excerpt, locale);
  const localizedCategory = translatePageCopy(post.category, locale);
  const localizedTags = post.tags.map((tag) => translatePageCopy(tag, locale));
  const sections = localizeArticleContent(post.content, locale).split("\n\n");
  if (guide?.practice) {
    const faq = sections.indexOf("## FAQ");
    sections.splice(faq < 0 ? sections.length : faq, 0,
      `## ${guide.practice.question[locale]}`, guide.practice.answer[locale]);
  }
  const localizedContent = sections.join("\n\n");
  const shareText = encodeURIComponent(localizedTitle);
  const articleWordCount = localizedContent
    .replace(/<[^>]+>/g, " ")
    .split(/\s+/)
    .filter(Boolean).length;
  const image = post.featuredImage.startsWith("data:") ? "/bi-solutions-logo.png" : post.featuredImage;
  const articleStructuredData = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": articleUrl + "#article",
    url: articleUrl,
    isPartOf: { "@id": blogUrl + "#blog" },
    mainEntityOfPage: { "@id": articleUrl + "#webpage" },
    ...(guide?.application && {
      mentions: {
        "@type": "Service",
        "@id": CANONICAL_SITE_ORIGIN + localePrefix(locale) + guide.application.href.split("#")[0] + "#service",
      },
    }),
    headline: localizedTitle,
    description: localizedExcerpt,
    image: new URL(image, CANONICAL_SITE_ORIGIN).href,
    author,
    publisher: { "@id": organizationId },
    datePublished: toSchemaDate(post.date),
    dateModified: toSchemaDate(post.updatedDate || post.date),
    articleSection: localizedCategory,
    keywords: localizedTags.join(", "),
    wordCount: articleWordCount,
    inLanguage: LOCALE_TAGS[locale],
  };
  return (
    <div className="resource-page min-h-screen bg-[var(--surface-paper)] font-sans text-foreground" data-hero-overlay="true">
      <Seo
        title={localizedSeoTitle}
        description={localizedExcerpt}
        path={`/blog/${post.slug}`}
        image={image}
        type="article"
        robots={guide ? "index,follow" : "noindex,follow"}
        structuredData={[
          articleStructuredData,
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: translatePageCopy("Home", locale), item: `${CANONICAL_SITE_ORIGIN}${localePrefix(locale)}/` },
              { "@type": "ListItem", position: 2, name: t.nav.insights, item: blogUrl },
              { "@type": "ListItem", position: 3, name: localizedSeoTitle, item: articleUrl },
            ],
          },
        ]}
      />
      <Navbar />

      <main id="main-content" tabIndex={-1} className="pb-20">
        <ResourcePageHero
          eyebrow={localizedCategory}
          title={localizedTitle}
          description={localizedExcerpt}
          className="resource-page-hero--article"
          footer={
            <div className="flex flex-col items-center gap-6">
              <div className="flex flex-wrap items-center justify-center gap-3 text-sm font-medium">
                <a href="#article" className="inline-flex min-h-11 items-center rounded-full bg-white px-5 py-3 text-black hover:bg-gray-100">
                  {labels.read}
                </a>
                {localizedContent.includes("## FAQ") && (
                  <a href="#faq" className="inline-flex min-h-11 items-center px-2 text-white underline underline-offset-4">
                    {labels.faq}
                  </a>
                )}
              </div>
              <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-3 text-sm text-white/75">
                <span className="inline-flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  Published <time dateTime={toSchemaDate(post.date)}>{post.date}</time>
                </span>
                {post.updatedDate && post.updatedDate !== post.date ? (
                  <span className="inline-flex items-center gap-1">
                    <RefreshCw className="h-4 w-4" />
                    Updated <time dateTime={toSchemaDate(post.updatedDate)}>{post.updatedDate}</time>
                  </span>
                ) : null}
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  {post.readTime}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Tag className="h-4 w-4" />
                  By <Link href="/about" className="underline underline-offset-4">{author.name}</Link>
                </span>
              </div>
            </div>
          }
        />

        <section className="site-container pt-10 md:pt-14">
          <nav aria-label="Breadcrumb" className="reading-panel mb-6 flex flex-wrap items-center gap-2 text-sm text-gray-600">
            <Link href="/" className="underline-offset-4 hover:underline">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/blog" className="underline-offset-4 hover:underline">{t.nav.insights}</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page" className="text-gray-950 [overflow-wrap:anywhere]">{localizedSeoTitle}</span>
          </nav>
          <ScrollReveal width="100%">
            <div className="content-panel reading-panel overflow-hidden p-0">
              <div className="aspect-[16/9] bg-gray-100">
                <ArticleVisual post={post} />
              </div>
            </div>
          </ScrollReveal>
        </section>

        <section className="site-container mt-12">
          <ScrollReveal width="100%">
            <article id="article" className="content-panel reading-panel scroll-mt-28 [overflow-wrap:anywhere]">
              <GuideCheck slug={slug} locale={locale} key={slug} />
              <div className="prose prose-gray mx-auto max-w-[74ch]">
                {renderContent(localizedContent, locale)}
                {resources.map((resource) => (
                  <Link
                    key={resource.href}
                    href={resource.href}
                    onClick={() => trackEvent(resource.event, {
                      article: slug,
                      target: resource.href,
                      ...(study && "action" in resource && {
                        case_study: study.slug, service: study.service, locale, action: resource.action,
                      }),
                    })}
                    className="mt-4 flex min-h-11 items-center gap-3 font-semibold text-gray-950 underline decoration-gray-400 underline-offset-4 hover:text-gray-600"
                  >
                    {resource.label}
                    <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0" />
                  </Link>
                ))}
              </div>

              <aside
                aria-label="About the author"
                className="mx-auto mt-10 max-w-[74ch] rounded-2xl border border-gray-200 bg-[var(--surface-paper)] px-6 py-6"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--brand-accent)]">
                  About the author
                </p>
                <h2 className="mt-2 text-xl font-bold font-heading text-gray-950">
                  <Link href="/about" className="hover:underline">
                    {author.name}
                  </Link>
                </h2>
                <p className="mt-3 max-w-3xl text-sm leading-6 text-gray-600">
                  Founder of BI Solutions Group and a data scientist and AI developer with 9+ years of experience across business intelligence, applied AI, data strategy, and analytics engineering.
                </p>
              </aside>

              <div className="mx-auto mt-10 max-w-[74ch] border-t border-gray-200 pt-6">
                <div className="flex flex-wrap items-center gap-2">
                  {localizedTags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-gray-200 bg-[var(--surface-paper)] px-3 py-1 text-sm font-medium text-gray-700"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-4">
                  <span className="inline-flex items-center gap-2 text-sm text-gray-600">
                    <Share2 className="h-4 w-4" />
                    Share article
                  </span>
                  <a
                    href={`https://twitter.com/intent/tweet?text=${shareText}&url=${shareUrl}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Share this article on X"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[var(--surface-paper)] text-gray-900 transition-colors hover:bg-black hover:text-white"
                  >
                    <Twitter className="h-4 w-4" />
                  </a>
                  <a
                    href={`https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Share this article on LinkedIn"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[var(--surface-paper)] text-gray-900 transition-colors hover:bg-black hover:text-white"
                  >
                    <Linkedin className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </article>
          </ScrollReveal>
        </section>

        {relatedPosts.length > 0 ? (
          <section className="mx-auto mt-20 max-w-5xl px-6 md:mt-24 md:px-12">
            <ScrollReveal className="max-w-3xl" width="100%">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--brand-accent)]">
                Related articles
              </p>
              <h2 className="section-title mt-4 text-gray-950">
                {labels.related}
              </h2>
            </ScrollReveal>

            <div className="mt-10 grid auto-rows-fr gap-6 md:grid-cols-2">
              {relatedPosts.map((relatedPost, index) => (
                <ScrollReveal key={relatedPost.slug} delay={index * 0.08} width="100%">
                  <Link href={`/blog/${relatedPost.slug}`} className="group block h-full">
                    <article className="surface-card surface-card--interactive flex h-full flex-col overflow-hidden">
                      <div className="aspect-[16/10] overflow-hidden bg-gray-100">
                        <ArticleVisual
                          post={relatedPost}
                          className="transition-transform duration-700 group-hover:scale-105"
                        />
                      </div>
                      <div className="px-6 py-6">
                        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--brand-accent)]">
                          {relatedPost.category}
                        </p>
                        <h3 className="card-title mt-3 text-gray-950 transition-colors group-hover:text-gray-700">
                          {relatedPost.title}
                        </h3>
                      </div>
                    </article>
                  </Link>
                </ScrollReveal>
              ))}
            </div>
          </section>
        ) : null}

        <section className="site-container section-gap">
          <ScrollReveal width="100%">
            <div className="content-panel border-black bg-black text-white">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#f2bd2f]">
                Need help applying this?
              </p>
              <div className="mt-4 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                <div className="max-w-3xl">
                  <h2 className="section-title">
                    {labels.contact}
                  </h2>
                  <p className="mt-4 text-lg leading-relaxed text-gray-300">
                    {labels.brief}
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <Button asChild className="h-auto min-h-11 max-w-full whitespace-normal rounded-full bg-white px-6 py-3 text-center text-black hover:bg-gray-100">
                    <Link
                      href={`/start-a-project?${projectParams}`}
                      onClick={() => trackEvent("article_to_contact", { article: slug, service: guide?.service })}
                    >
                      {guideAction(slug, locale) ?? t.nav.startProject}
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                  {relatedService && (
                    <Button asChild variant="outline" className="h-auto min-h-11 max-w-full whitespace-normal rounded-full border-gray-600 bg-transparent px-6 py-3 text-center text-white hover:bg-white/10 hover:text-white">
                      <Link
                        href={relatedService.href}
                        onClick={() => trackEvent("article_to_service", { article: slug, target: relatedService.href })}
                      >
                        {relatedService[locale]}
                      </Link>
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </ScrollReveal>
        </section>
      </main>

      <Footer />
    </div>
  );
}
