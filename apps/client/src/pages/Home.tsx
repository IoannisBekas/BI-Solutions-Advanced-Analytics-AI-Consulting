import { ArrowRight } from "lucide-react";
import { Link } from "wouter";

import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { CinematicHero } from "@/components/sections/CinematicHero";
import { ConsultingExamples } from "@/components/sections/ConsultingExamples";
import { ReviewsSection } from "@/components/sections/ReviewsSection";
import { Seo } from "@/components/seo/Seo";
import { Button } from "@/components/ui/button";
import { useLocale } from "@/i18n/LocaleProvider";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { trackEvent } from "@/lib/analytics";
import { LOCALE_TAGS, pathForLocale } from "@/i18n/config";
import { consultancy, founder, organizationId } from "@/components/seo/consultancy";
import { CANONICAL_SITE_ORIGIN } from "@/lib/site";

const nextSteps = {
  en: { founder: "Meet Ioannis Bekas", example: "Power BI for Risenfire in Canada", bi: "Power BI consulting", ai: "AI workflow automation" },
  el: { founder: "Γνωρίστε τον Ιωάννη Μπέκα", example: "Power BI για τη Risenfire στον Καναδά", bi: "Συμβουλευτική Power BI", ai: "Αυτοματισμοί με AI" },
  de: { founder: "Ioannis Bekas kennenlernen", example: "Power BI für Risenfire in Kanada", bi: "Power BI-Beratung", ai: "KI-Automatisierung" },
};

export default function Home() {
  const { t, locale } = useLocale();
  const links = nextSteps[locale];
  return (
    <div
      className="min-h-screen bg-background font-sans text-foreground"
      data-hero-overlay="true"
    >
      <Seo
        title={t.home.seoTitle}
        description={t.home.seoDescription}
        path="/"
        structuredData={[
          {
            "@context": "https://schema.org",
            "@type": "WebSite",
            "@id": "https://www.bisolutions.group/#website",
            name: "BI Solutions Group",
            url: "https://www.bisolutions.group/",
            inLanguage: Object.values(LOCALE_TAGS),
            publisher: { "@id": organizationId },
            about: ["Power BI consulting", "semantic modeling", "AI workflow automation"],
          },
          {
            "@context": "https://schema.org",
            ...consultancy(locale),
            description: t.home.seoDescription,
            makesOffer: [
              [links.bi, "/services/power-bi-consulting"],
              [links.ai, "/services/ai-automation"],
            ].map(([name, path]) => {
              const url = CANONICAL_SITE_ORIGIN + pathForLocale(path, locale);
              return {
                "@type": "Offer",
                itemOffered: { "@type": "Service", "@id": url + "#service", name, url },
              };
            }),
          },
          { "@context": "https://schema.org", ...founder(locale) },
        ]}
      />
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        {/* Keep the sticky hero scoped to its own stage so it releases before
            the rest of the homepage content. */}
        <div className="cinematic-hero-stage">
          <CinematicHero />
        </div>

        <ConsultingExamples />
        <ReviewsSection />

        <section className="section-space bg-[var(--surface-paper)]">
          <div className="site-container">
            <ScrollReveal width="100%">
              <div className="content-panel border-black bg-black text-white">
                <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
                  <div className="max-w-3xl">
                    <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gray-300">
                      {t.nav.startProject}
                    </p>
                    <h2 className="section-title mt-4">
                      What are you trying to improve?
                    </h2>
                    <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-base text-gray-300">
                      {[
                        [links.bi, "/services/power-bi-consulting"],
                        [links.ai, "/services/ai-automation"],
                        [links.example, "/case-studies/risenfire-workforce-reporting"],
                        [links.founder, "/about"],
                      ].map(([label, href]) => (
                        <Link key={href} href={href} className="inline-flex min-h-10 items-center underline decoration-white/40 underline-offset-4 hover:text-white">{label}</Link>
                      ))}
                    </div>
                  </div>
                  <Button
                    asChild
                    className="h-12 rounded-full bg-white px-7 text-base text-black hover:bg-gray-200"
                  >
                    <Link
                      href="/start-a-project?source=homepage&context=final"
                      onClick={() =>
                        trackEvent("contact_cta_click", {
                          placement: "homepage_final",
                          target: "/start-a-project",
                        })
                      }
                    >
                      {t.nav.startProject}
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
