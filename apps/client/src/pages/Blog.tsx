import { useMemo, useRef, useState } from "react";
import { Link } from "wouter";
import {
  ArrowRight,
  Calendar,
  Clock,
  Search,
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
  featuredBlogPost,
  prominentBlogPosts,
  secondaryBlogPosts,
  visibleBlogPosts,
} from "@/data/blogData";
import { trackEvent } from "@/lib/analytics";
import { useLocale } from "@/i18n/LocaleProvider";
import { translatePageCopy } from "@/i18n/localizeDocument";
import { LOCALE_TAGS, pathForLocale } from "@/i18n/config";
import { CANONICAL_SITE_ORIGIN } from "@/lib/site";
import { organizationId } from "@/components/seo/consultancy";
import { searchableArticle } from "@/components/blog/articleSearch";
import { matchesSearch, searchTerms } from "@/lib/search";

const guides = {
  en: {
    title: "Power BI Troubleshooting & AI Workflow Guides",
    heading: "Practical guides to Power BI and AI workflows",
    documents: "Check an invoice mismatch",
    description: "Start with a report that disagrees with Excel, a DAX measure that counts sales twice or an invoice that needs review. Try a check with your team.",
    featured: "Why do Excel and Power BI show different totals?",
    contact: "Which decision is your team trying to make?",
    brief: "Tell us what you do today and where the numbers, tools or handoffs cause problems. We can help you choose the first change to test.",
  },
  el: {
    title: "Οδηγοί Power BI, ανάλυσης δεδομένων και AI",
    heading: "Πρακτικοί οδηγοί για Power BI και ροές με AI",
    documents: "Έλεγχος απόκλισης τιμολογίου",
    description: "Πώς να ορίσετε δείκτες KPI, να ελέγξετε ένα μοντέλο Power BI και να αυτοματοποιήσετε την επεξεργασία εγγράφων με AI. Πρακτικοί οδηγοί του Ιωάννη Μπέκα.",
    featured: "Γιατί διαφέρουν τα σύνολα του Excel και του Power BI;",
    contact: "Ποια απόφαση θέλει να πάρει η ομάδα σας;",
    brief: "Πείτε μας πώς εργάζεστε σήμερα και πού συναντάτε προβλήματα με αριθμούς, εργαλεία ή τη συνεργασία των ομάδων. Θα σας βοηθήσουμε να επιλέξετε ποια αλλαγή αξίζει να δοκιμάσετε πρώτη.",
  },
  de: {
    title: "Power BI und KI in der Praxis | BI-Ratgeber",
    heading: "Praxisleitfäden zu Power BI und KI-Workflows",
    documents: "Rechnungsabweichung prüfen",
    description: "KPIs definieren, semantische Modelle in Power BI prüfen und Dokumente mit KI verarbeiten. Praxisbeispiele und Checklisten von Ioannis Bekas.",
    featured: "Warum zeigen Excel und Power BI unterschiedliche Summen?",
    contact: "Welche Entscheidung steht für Ihr Team an?",
    brief: "Beschreiben Sie, wie Sie heute arbeiten und wo Zahlen, Werkzeuge oder Übergaben Probleme verursachen. Wir helfen Ihnen bei der Auswahl der ersten Änderung, die Sie testen können.",
  },
};

const resultCopy = {
  en: { heading: "Results", one: "article", many: "articles", matching: (query: string) => ` matching “${query}”`, topic: (topic: string) => ` in ${topic}` },
  el: { heading: "Αποτελέσματα", one: "άρθρο", many: "άρθρα", matching: (query: string) => ` για «${query}»`, topic: (topic: string) => ` στην ενότητα «${topic}»` },
  de: { heading: "Ergebnisse", one: "Beitrag", many: "Beiträge", matching: (query: string) => ` zu „${query}“`, topic: (topic: string) => ` im Bereich „${topic}“` },
};

const topicFilters = [
  "All",
  "BI & reporting",
  "AI workflows",
  "Data strategy",
  "Web applications",
] as const;

type TopicFilter = (typeof topicFilters)[number];

function getPostTopic(category: string): Exclude<TopicFilter, "All"> {
  if (category.includes("BI")) return "BI & reporting";
  if (category.includes("AI") || category.includes("MLOps")) return "AI workflows";
  if (category.includes("Web")) return "Web applications";
  return "Data strategy";
}

export default function Blog() {
  const { locale } = useLocale();
  const searchInput = useRef<HTMLInputElement>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTopic, setActiveTopic] = useState<TopicFilter>("All");
  const query = searchTerms(searchQuery);
  const labels = resultCopy[locale];
  const blogUrl = CANONICAL_SITE_ORIGIN + pathForLocale("/blog", locale);
  const index = useMemo(() => visibleBlogPosts.map((post) => ({
    post, words: searchableArticle(post, locale), topic: getPostTopic(post.category),
  })), [locale]);

  const filteredPosts = index
    .filter(({ words, topic }) =>
      (activeTopic === "All" || topic === activeTopic) && matchesSearch(words, query),
    )
    .map(({ post }) => post);

  const isFiltering = searchQuery.trim().length > 0 || activeTopic !== "All";
  const featuredPost = featuredBlogPost ?? prominentBlogPosts[0];
  const otherPosts = prominentBlogPosts.filter(
    (post) => post.slug !== featuredPost?.slug,
  );

  return (
    <div className="resource-page min-h-screen bg-[var(--surface-paper)] font-sans text-foreground" data-hero-overlay="true">
      <Seo
        title={guides[locale].title}
        description={guides[locale].description}
        path="/blog"
        structuredData={{
          "@context": "https://schema.org",
          "@type": "Blog",
          "@id": blogUrl + "#blog",
          name: guides[locale].title,
          description: guides[locale].description,
          url: blogUrl,
          inLanguage: LOCALE_TAGS[locale],
          publisher: { "@id": organizationId },
          mainEntityOfPage: { "@id": blogUrl + "#webpage" },
          blogPost: visibleBlogPosts.map(({ slug }) => ({ "@id": `${blogUrl}/${slug}#article` })),
        }}
      />
      <Navbar />

      <main id="main-content" tabIndex={-1} className="pb-20">
        <ResourcePageHero
          eyebrow="Curated resources"
          title={guides[locale].heading}
          footer={
            <div className="flex flex-wrap items-center justify-center gap-x-7 gap-y-2 text-sm font-semibold">
              <Link href="/blog/power-bi-consulting-dashboards-business-infrastructure" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-5 py-3 text-gray-950">
                {guides[locale].featured} <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
              </Link>
              <Link href="/blog/ai-document-workflows-professional-services" className="inline-flex min-h-11 items-center gap-2 hover:underline">
                {guides[locale].documents} <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          }
          description={guides[locale].description}
        />

        <section className="site-container pb-14 pt-10 md:pb-20 md:pt-14">
          <div className="max-w-2xl">
            <label htmlFor="insights-search" className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--brand-accent)]">
              Search articles
            </label>
            <div className="relative mt-3">
              <Search aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-500" />
              <input
                ref={searchInput}
                id="insights-search"
                type="search"
                placeholder="Search articles, topics, and workflows..."
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                className="h-14 w-full rounded-full border border-gray-300 bg-white pl-12 pr-6 text-base text-gray-950 placeholder:text-gray-500 outline-none transition-all focus:border-transparent focus:ring-2 focus:ring-black"
              />
            </div>
          </div>
          <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Filter insights by topic">
            {topicFilters.map((topic) => (
              <button
                key={topic}
                type="button"
                aria-pressed={activeTopic === topic}
                onClick={() => {
                  setActiveTopic(topic);
                  trackEvent("insights_filter_click", { topic });
                }}
                className={`min-h-11 rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                  activeTopic === topic
                    ? "border-[#f2bd2f] bg-[#f2bd2f] text-gray-950"
                    : "border-gray-300 bg-transparent text-gray-700 hover:border-gray-500 hover:bg-white hover:text-black"
                }`}
              >
                {topic}
              </button>
            ))}
          </div>
        </section>

        {!isFiltering ? (
          <>
            {featuredPost ? (
              <section className="site-container">
                <ScrollReveal className="max-w-3xl" width="100%">
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--brand-accent)]">
                    Featured article
                  </p>
                  <h2 className="section-title mt-4 text-gray-950">
                    {guides[locale].featured}
                  </h2>
                </ScrollReveal>

                <ScrollReveal className="mt-10" width="100%">
                  <Link href={`/blog/${featuredPost.slug}`} className="group block">
                    <article className="surface-card surface-card--interactive overflow-hidden">
                      <div className="grid gap-0 lg:grid-cols-[1.1fr_0.9fr]">
                        <div className="aspect-video overflow-hidden bg-gray-100">
                          <ArticleVisual
                            post={featuredPost}
                            className="transition-transform duration-700 group-hover:scale-105"
                          />
                        </div>

                        <div className="flex flex-col justify-between px-6 py-8 md:px-8">
                          <div>
                            <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500">
                              <span className="rounded-full bg-[var(--brand-accent)] px-3 py-1 text-xs font-semibold text-white">
                                Featured
                              </span>
                              <span className="inline-flex items-center gap-1">
                                <Calendar className="h-4 w-4" />
                                {featuredPost.date}
                              </span>
                              <span className="inline-flex items-center gap-1">
                                <Clock className="h-4 w-4" />
                                {featuredPost.readTime}
                              </span>
                            </div>
                            <h3 className="card-title mt-5 text-gray-950 transition-colors group-hover:text-gray-700">
                              {featuredPost.title}
                            </h3>
                            <p className="mt-5 text-base leading-relaxed text-gray-600">
                              {featuredPost.excerpt}
                            </p>
                          </div>

                          <div className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-black">
                            Read article
                            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                          </div>
                        </div>
                      </div>
                    </article>
                  </Link>
                </ScrollReveal>
              </section>
            ) : null}

            {otherPosts.length > 0 ? (
              <section className="site-container section-gap">
                <ScrollReveal className="max-w-3xl" width="100%">
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--brand-accent)]">
                    More articles
                  </p>
                  <h2 className="section-title mt-4 text-gray-950">
                    Explore the decisions behind better reporting, AI, and digital delivery.
                  </h2>
                </ScrollReveal>

                <div className="card-grid mt-10">
                  {otherPosts.map((post, index) => (
                    <ScrollReveal key={post.slug} delay={index * 0.06} width="100%">
                      <Link href={`/blog/${post.slug}`} className="group block h-full">
                        <article className="surface-card surface-card--interactive flex h-full flex-col overflow-hidden">
                          <div className="aspect-video overflow-hidden bg-gray-100">
                            <ArticleVisual
                              post={post}
                              className="transition-transform duration-700 group-hover:scale-105"
                            />
                          </div>
                          <div className="card-padding flex flex-1 flex-col">
                            <div className="flex flex-wrap items-center gap-3 text-xs text-gray-600">
                              <span className="inline-flex items-center gap-1 text-[var(--brand-accent)]">
                                <Tag className="h-3 w-3" />
                                {post.category}
                              </span>
                              <span>{post.readTime}</span>
                            </div>
                            <h3 className="card-title mt-4 text-gray-950 transition-colors group-hover:text-gray-700">
                              {post.title}
                            </h3>
                            <p className="mt-4 flex-1 text-base leading-relaxed text-gray-600">
                              {post.excerpt}
                            </p>
                            <div className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-black">
                              Open article
                              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                            </div>
                          </div>
                        </article>
                      </Link>
                    </ScrollReveal>
                  ))}
                </div>
              </section>
            ) : null}

            {secondaryBlogPosts.length > 0 ? (
              <section className="site-container section-gap">
                <ScrollReveal className="max-w-3xl" width="100%">
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--brand-accent)]">
                    Specialist resources
                  </p>
                  <h2 className="section-title mt-4 text-gray-950">
                    Deeper guides for teams planning AI, analytics, and delivery work.
                  </h2>
                </ScrollReveal>

                <div className="card-grid mt-10">
                  {secondaryBlogPosts.map((post, index) => (
                    <ScrollReveal key={post.slug} delay={index * 0.04} width="100%">
                      <Link href={`/blog/${post.slug}`} className="group block h-full">
                        <article className="surface-card surface-card--interactive flex h-full flex-col card-padding">
                          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--brand-accent)]">
                            {post.category}
                          </p>
                          <h3 className="card-title mt-4 text-gray-950 transition-colors group-hover:text-gray-700">
                            {post.title}
                          </h3>
                          <p className="mt-3 flex-1 text-base leading-relaxed text-gray-600">
                            {post.excerpt}
                          </p>
                          <div className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-black">
                            Open article
                            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                          </div>
                        </article>
                      </Link>
                    </ScrollReveal>
                  ))}
                </div>
              </section>
            ) : null}
          </>
        ) : (
          <section className="site-container">
            <ScrollReveal className="max-w-3xl" width="100%">
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--brand-accent)]">
                  {labels.heading}
                </p>
                <h2 aria-live="polite" aria-atomic="true" className="section-title mt-4 text-gray-950 [overflow-wrap:anywhere]">
                  {filteredPosts.length} {filteredPosts.length === 1 ? labels.one : labels.many}
                  {searchQuery.trim() ? labels.matching(searchQuery.trim()) : ""}
                  {activeTopic !== "All" ? labels.topic(translatePageCopy(activeTopic, locale)) : ""}
                </h2>
            </ScrollReveal>

            {filteredPosts.length > 0 ? (
              <div className="card-grid mt-10">
                {filteredPosts.map((post, index) => (
                  <ScrollReveal key={post.slug} delay={index * 0.06} width="100%">
                    <Link href={`/blog/${post.slug}`} className="group block h-full">
                      <article className="surface-card surface-card--interactive flex h-full flex-col overflow-hidden">
                        <div className="aspect-video overflow-hidden bg-gray-100">
                          <ArticleVisual
                            post={post}
                            className="transition-transform duration-700 group-hover:scale-105"
                          />
                        </div>
                        <div className="card-padding flex flex-1 flex-col">
                          <div className="flex flex-wrap items-center gap-3 text-xs text-gray-600">
                            <span className="inline-flex items-center gap-1 text-[var(--brand-accent)]">
                              <Tag className="h-3 w-3" />
                              {post.category}
                            </span>
                            <span className="inline-flex items-center gap-1">
                              <Calendar className="h-3 w-3" />
                              {post.date}
                            </span>
                          </div>
                          <h3 className="card-title mt-4 text-gray-950 transition-colors group-hover:text-gray-700">
                            {post.title}
                          </h3>
                          <p className="mt-4 flex-1 text-base leading-relaxed text-gray-600">
                            {post.excerpt}
                          </p>
                        </div>
                      </article>
                    </Link>
                  </ScrollReveal>
                ))}
              </div>
            ) : (
              <ScrollReveal className="mt-10" width="100%">
                <div className="content-panel text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#f2bd2f]/20">
                    <Search className="h-6 w-6 text-[var(--brand-accent)]" />
                  </div>
                  <h3 className="card-title mt-5 text-gray-950">
                    No articles found
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-gray-600">
                    Try a broader keyword or clear the search to return to the full list.
                  </p>
                  <button
                    onClick={() => {
                      setSearchQuery("");
                      setActiveTopic("All");
                      searchInput.current?.focus();
                    }}
                    className="mt-6 inline-flex rounded-full bg-black px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-gray-800"
                  >
                    Clear search
                  </button>
                </div>
              </ScrollReveal>
            )}
          </section>
        )}

        <section className="site-container section-gap">
          <ScrollReveal width="100%">
            <div className="content-panel border-black bg-black text-white">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#f2bd2f]">
                Want to discuss the practical side?
              </p>
              <div className="mt-4 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                <div className="max-w-3xl">
                  <h2 className="section-title">
                    {guides[locale].contact}
                  </h2>
                  <p className="mt-4 text-lg leading-relaxed text-gray-300">
                    {guides[locale].brief}
                  </p>
                </div>
                <Button asChild className="rounded-full bg-white px-8 text-black hover:bg-gray-100">
                  <Link
                    href="/start-a-project?source=insights"
                    onClick={() => trackEvent("insights_cta_click", { placement: "footer" })}
                  >
                    Start a project
                    <ArrowRight className="ml-2 h-4 w-4" />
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
