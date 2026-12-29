import { ArrowRight } from "lucide-react";
import { Link } from "wouter";

import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { CinematicHero, ProjectIntentForm } from "@/components/sections/CinematicHero";
import { HomeServices } from "@/components/sections/HomeServices";
import { servicesForLocale } from "@/data/serviceNavigation";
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
  en: { heading: "Bring one example", note: "Tell us which report, decision or task keeps slowing you down. Leave out confidential records. We’ll suggest a first step by email.", founder: "Meet Ioannis Bekas", projects: "Browse projects" },
  el: { heading: "Δώστε μας ένα παράδειγμα", note: "Πείτε μας ποια αναφορά ή εργασία σας καθυστερεί, χωρίς εμπιστευτικά στοιχεία. Θα σας προτείνουμε ένα πρώτο βήμα με email.", founder: "Γνωρίστε τον Ιωάννη Μπέκα", projects: "Δείτε τα έργα μας" },
  de: { heading: "Schildern Sie uns ein Beispiel", note: "Welcher Bericht oder Arbeitsschritt kostet Sie Zeit? Lassen Sie vertrauliche Daten weg. Wir schlagen Ihnen per E-Mail einen ersten Schritt vor.", founder: "Ioannis Bekas kennenlernen", projects: "Projekte ansehen" },
};

export default function Home() {
  const { t, locale } = useLocale();
  const links = nextSteps[locale];
  const services = servicesForLocale(locale).slice(1);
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
            about: services.map(service => service.name),
          },
          {
            "@context": "https://schema.org",
            ...consultancy(locale),
            description: t.home.seoDescription,
            makesOffer: services.map(({ name, href: path }) => {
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

        <HomeServices services={services} />
        <ReviewsSection />

        <section className="section-space bg-[var(--surface-paper)]">
          <div className="site-container">
            <ScrollReveal width="100%">
              <div className="content-panel border-black bg-black text-white">
                <div className="flex flex-col items-center text-center">
                  <div className="max-w-3xl">
                    <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gray-300">
                      {t.nav.startProject}
                    </p>
                    <h2 className="section-title mt-4">
                      {links.heading}
                    </h2>
                    <div className="mt-5 flex flex-wrap justify-center gap-x-6 gap-y-2 text-base text-gray-300">
                      {[
                        [t.services.seeAll, "/services"],
                        [links.projects, "/projects"],
                        [links.founder, "/about"],
                      ].map(([label, href]) => (
                        <Link key={href} href={href} className="inline-flex min-h-10 items-center underline decoration-white/40 underline-offset-4 hover:text-white">{label}</Link>
                      ))}
                    </div>
                  </div>
                  <p className="mt-5 max-w-xl leading-relaxed text-gray-300">{links.note}</p>
                  <ProjectIntentForm />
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
