import { Link, useRoute } from "wouter";
import type { ReactNode } from "react";
import {
  ArrowLeft,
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
import { ArticleVisual } from "@/components/blog/ArticleVisual";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { ResourcePageHero } from "@/components/sections/ResourcePageHero";
import { Button } from "@/components/ui/button";
import {
  getBlogPostBySlug,
  getRelatedPosts,
  isBlogPostIndexable,
} from "@/data/blogData";
import { CANONICAL_SITE_ORIGIN, getPublicSiteOrigin, withPublicSiteOrigin, withSiteBase } from "@/lib/site";
import { trackEvent } from "@/lib/analytics";
import { useLocale } from "@/i18n/LocaleProvider";
import { translatePageCopy } from "@/i18n/localizeDocument";
import { LOCALE_TAGS, localePrefix, type Locale } from "@/i18n/config";

const ARTICLE_AUTHOR = {
  name: "Ioannis Bekas",
  profileUrl: "/about",
  schemaId: "https://www.bisolutions.group/about#ioannis-bekas",
  bio: "Founder of BI Solutions Group and a data scientist and AI developer with 9+ years of experience across business intelligence, applied AI, data strategy, and analytics engineering.",
};

function getRelatedService(category: string, locale: Locale) {
  if (category.includes("BI")) {
    return {
      href: "/services/power-bi-consulting",
      label: locale === "el" ? "Συμβουλευτική Power BI" : locale === "de" ? "Power BI-Beratung entdecken" : "Explore BI & Power BI services",
    };
  }

  if (category.includes("AI") || category.includes("MLOps")) {
    return {
      href: "/services/ai-automation",
      label: locale === "el" ? "Αυτοματοποίηση ροών εργασίας με AI" : locale === "de" ? "KI-Beratung entdecken" : "Explore AI consulting",
    };
  }

  if (category.includes("Web")) {
    return {
      href: "/services#website-app-development",
      label: "Explore web development & search visibility",
    };
  }

  return {
    href: "/services#data-strategy-governance",
    label: "Explore data strategy services",
  };
}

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
  ["business-intelligence-semantic-modeling", "/services/power-bi-consulting"],
  ["power-bi-consulting", "/services/power-bi-consulting"],
  ["ai-automation-consulting", "/services/ai-automation"],
  ["ai-consulting-greece", "/services/ai-automation"],
  ["ai-automation", "/services/ai-automation"],
]);

function sanitizeHref(value: string, locale: Locale) {
  try {
    const siteOrigin = getPublicSiteOrigin();
    const parsed = new URL(value, siteOrigin);
    if (parsed.protocol === "http:" || parsed.protocol === "https:" || parsed.protocol === "mailto:") {
      if ((parsed.origin === siteOrigin || parsed.origin === CANONICAL_SITE_ORIGIN) &&
          /^\/(?:blog|case-studies)\//.test(parsed.pathname)) {
        return withSiteBase(localePrefix(locale) + parsed.pathname + parsed.search + parsed.hash);
      }
      const serviceMatch = parsed.pathname.match(/^\/services\/([^/]+)\/?$/);
      if (serviceMatch && (parsed.origin === siteOrigin || parsed.origin === CANONICAL_SITE_ORIGIN)) {
        const detail = serviceDetailPaths.get(serviceMatch[1]);
        if (detail) return withSiteBase(localePrefix(locale) + detail + parsed.search + parsed.hash);

        const serviceAnchors: Record<string, string> = {
          "ai-consulting-greece": "advanced-analytics-ai",
          "digital-transformation-cloud-migration": "data-strategy-governance",
          "ai-literacy-change-management": "ai-governance-literacy-adoption",
          "mlops-productionization": "mlops-model-monitoring",
          "website-web-app-development": "website-app-development",
        };
        const anchor = serviceAnchors[serviceMatch[1]] ?? serviceMatch[1];
        return withSiteBase(`${localePrefix(locale)}/services#${anchor}`);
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

  return sections.map((section, index) => {
    if (section.startsWith("## ")) {
      return (
        <h2
          key={index}
          className="article-heading mt-10 text-gray-950"
        >
          {section.replace("## ", "")}
        </h2>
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
  const { locale } = useLocale();
  const [, params] = useRoute("/blog/:slug");
  const slug = params?.slug || "";
  const post = getBlogPostBySlug(slug);
  const relatedPosts = getRelatedPosts(slug, 2);

  if (!post) {
    return (
      <div className="resource-page min-h-screen bg-[var(--surface-paper)] font-sans text-foreground" data-hero-overlay="true">
        <Navbar />
        <main className="pb-20">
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
  const shareUrl = withPublicSiteOrigin(`${localePrefix(locale)}/blog/${post.slug}`);
  const relatedService = getRelatedService(post.category, locale);
  const robots = isBlogPostIndexable(post.slug) ? "index,follow" : "noindex,follow";
  const localizedTitle = translatePageCopy(post.title, locale);
  const localizedSeoTitle = translatePageCopy(post.seoTitle ?? post.title, locale);
  const localizedExcerpt = translatePageCopy(post.excerpt, locale);
  const localizedCategory = translatePageCopy(post.category, locale);
  const localizedTags = post.tags.map((tag) => translatePageCopy(tag, locale));
  const localizedContent = localizeArticleContent(post.content, locale);
  const localizedPathPrefix = localePrefix(locale);
  const shareText = encodeURIComponent(localizedTitle);
  const articleWordCount = localizedContent
    .replace(/<[^>]+>/g, " ")
    .split(/\s+/)
    .filter(Boolean).length;
  const structuredImageUrl = post.featuredImage.startsWith("data:")
    ? "https://www.bisolutions.group/bi-solutions-logo.png"
    : post.featuredImage.startsWith("http")
      ? post.featuredImage
      : `https://www.bisolutions.group${
          post.featuredImage.startsWith("/") ? post.featuredImage : `/${post.featuredImage}`
        }`;
  const publisherSchema = {
    "@type": "Organization",
    "@id": "https://www.bisolutions.group/#organization",
    name: "BI Solutions Group",
    url: "https://www.bisolutions.group",
    logo: {
      "@type": "ImageObject",
      url: "https://www.bisolutions.group/bi-solutions-logo.png",
    },
  };
  const articleStructuredData = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: localizedTitle,
    description: localizedExcerpt,
    image: structuredImageUrl,
    author: {
      "@type": "Person",
      "@id": ARTICLE_AUTHOR.schemaId,
      name: ARTICLE_AUTHOR.name,
      url: `https://www.bisolutions.group${localizedPathPrefix}${ARTICLE_AUTHOR.profileUrl}`,
      jobTitle: "Data Scientist & AI Developer",
      worksFor: {
        "@id": "https://www.bisolutions.group/#organization",
      },
    },
    publisher: publisherSchema,
    datePublished: toSchemaDate(post.date),
    dateModified: toSchemaDate(post.updatedDate || post.date),
    articleSection: localizedCategory,
    keywords: localizedTags.join(", "),
    wordCount: articleWordCount,
    inLanguage: LOCALE_TAGS[locale],
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `https://www.bisolutions.group${localizedPathPrefix}/blog/${post.slug}`,
    },
  };
  return (
    <div className="resource-page min-h-screen bg-[var(--surface-paper)] font-sans text-foreground" data-hero-overlay="true">
      <Seo
        title={localizedSeoTitle}
        description={localizedExcerpt}
        path={`/blog/${post.slug}`}
        image={post.featuredImage}
        type="article"
        robots={robots}
        structuredData={articleStructuredData}
      />
      <Navbar />

      <main className="pb-20">
        <ResourcePageHero
          eyebrow={localizedCategory}
          title={localizedTitle}
          description={localizedExcerpt}
          className="resource-page-hero--article"
          footer={
            <div className="flex flex-col items-center gap-6">
              <Link
                href="/blog"
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/30 px-5 py-3 text-sm font-medium text-white/80 transition-colors hover:border-white/60 hover:bg-white/10 hover:text-white"
              >
                <ArrowLeft aria-hidden="true" className="h-4 w-4" />
                Back to blog
              </Link>
              <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-3 text-sm text-white/75">
                <span className="inline-flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  Published {post.date}
                </span>
                {post.updatedDate ? (
                  <span className="inline-flex items-center gap-1">
                    <RefreshCw className="h-4 w-4" />
                    Updated {post.updatedDate}
                  </span>
                ) : null}
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  {post.readTime}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Tag className="h-4 w-4" />
                  By {ARTICLE_AUTHOR.name}
                </span>
              </div>
            </div>
          }
        />

        <section className="site-container pt-10 md:pt-14">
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
            <article className="content-panel reading-panel [overflow-wrap:anywhere]">
              <div className="prose prose-gray mx-auto max-w-[74ch]">
                {renderContent(localizedContent, locale)}
              </div>

              <aside
                aria-label="About the author"
                className="mx-auto mt-10 max-w-[74ch] rounded-2xl border border-gray-200 bg-[var(--surface-paper)] px-6 py-6"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--brand-accent)]">
                  About the author
                </p>
                <h2 className="mt-2 text-xl font-bold font-heading text-gray-950">
                  <Link href={ARTICLE_AUTHOR.profileUrl} className="hover:underline">
                    {ARTICLE_AUTHOR.name}
                  </Link>
                </h2>
                <p className="mt-3 max-w-3xl text-sm leading-6 text-gray-600">
                  {ARTICLE_AUTHOR.bio}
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
                Continue with adjacent reads.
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
                    Move from the article into a scoped analytics or AI engagement.
                  </h2>
                  <p className="mt-4 text-lg leading-relaxed text-gray-300">
                    We can turn the idea into architecture, a reporting workflow,
                    a product surface, or an implementation plan tailored to
                    your operating environment.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <Button asChild className="h-auto min-h-11 max-w-full whitespace-normal rounded-full bg-white px-6 py-3 text-center text-black hover:bg-gray-100">
                    <Link
                      href={`/start-a-project?source=insight&article=${encodeURIComponent(post.slug)}`}
                      onClick={() => trackEvent("article_to_contact", { article: post.slug })}
                    >
                      Start a project
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                  <Button asChild variant="outline" className="h-auto min-h-11 max-w-full whitespace-normal rounded-full border-gray-600 bg-transparent px-6 py-3 text-center text-white hover:bg-white/10 hover:text-white">
                    <a
                      href={`${localizedPathPrefix}${relatedService.href}`}
                      onClick={() => trackEvent("article_to_service", { article: post.slug, target: relatedService.href })}
                    >
                      {relatedService.label}
                    </a>
                  </Button>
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
