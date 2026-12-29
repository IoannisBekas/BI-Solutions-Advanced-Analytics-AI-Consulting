import { ArrowUpRight } from "lucide-react";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { Seo } from "@/components/seo/Seo";
import { pathForLocale, type Locale } from "@/i18n/config";
import { useLocale } from "@/i18n/LocaleProvider";
import { CANONICAL_SITE_ORIGIN, withSiteBase } from "@/lib/site";

const products = [
  { name: "Power BI Solutions", href: "/power-bi-solutions/workspace/" },
  { name: "Quantus Investing", href: "/quantus/workspace/" },
  { name: "Bonusaki", href: "/bonusaki/demo/" },
] as const;

const copy: Record<Locale, {
  title: string;
  heading: string;
  review: string;
  description: string;
  open: readonly [string, string, string];
  descriptions: readonly [string, string, string];
}> = {
  en: {
    title: "Power BI Model Diagnostics & Other Tools",
    heading: "Explore the Power BI model workspace and other tools",
    review: "See a sample Power BI performance review",
    description: "Inspect a Power BI model for performance or maintenance issues. For a slow report, see how we time the problem and plan a repair.",
    open: ["Inspect a Power BI model", "Open Quantus", "Try the Bonusaki demo"],
    descriptions: [
      "Inspect Power BI semantic models and identify areas to investigate for performance and maintainability.",
      "Research companies and explore market data in a dedicated investment research workspace.",
      "Explore how a small business can offer digital loyalty rewards to returning customers.",
    ],
  },
  el: {
    title: "Διάγνωση μοντέλων Power BI και άλλα εργαλεία",
    heading: "Εργαλεία ελέγχου μοντέλων Power BI και άλλες εφαρμογές",
    review: "Δείτε πώς ελέγχουμε την απόδοση μιας αναφοράς",
    description: "Εξερευνήστε τα εργαλεία μας για επενδυτική έρευνα, διάγνωση μοντέλων Power BI και επιβράβευση πελατών.",
    open: ["Ανοίξτε το Power BI Solutions", "Ανοίξτε το Quantus", "Δοκιμάστε το Bonusaki"],
    descriptions: [
      "Εξετάστε σημασιολογικά μοντέλα Power BI και εντοπίστε σημεία προς διερεύνηση για την απόδοση και τη συντήρησή τους.",
      "Μελετήστε εταιρείες και εξερευνήστε δεδομένα αγορών σε έναν χώρο επενδυτικής έρευνας.",
      "Δείτε πώς μια μικρή επιχείρηση μπορεί να προσφέρει ψηφιακή επιβράβευση στους πελάτες που επιστρέφουν.",
    ],
  },
  de: {
    title: "Power BI-Modelldiagnose und weitere Tools",
    heading: "Power BI-Modelle prüfen und weitere Tools entdecken",
    review: "So prüfen wir die Leistung Ihres Berichts",
    description: "Entdecken Sie unsere Tools für Investmentrecherche, Power-BI-Modelldiagnose und Kundenbindung.",
    open: ["Power BI Solutions öffnen", "Quantus öffnen", "Bonusaki-Demo ausprobieren"],
    descriptions: [
      "Prüfen Sie semantische Power-BI-Modelle auf mögliche Verbesserungen bei Leistung und Wartbarkeit.",
      "Recherchieren Sie Unternehmen und analysieren Sie Marktdaten in einer eigenen Umgebung für Investmentrecherche.",
      "Sehen Sie, wie kleine Unternehmen wiederkehrende Kunden mit einem digitalen Treueprogramm belohnen können.",
    ],
  },
};

export default function ProductsHub() {
  const { locale } = useLocale();
  const page = copy[locale];
  const url = CANONICAL_SITE_ORIGIN + pathForLocale("/tools", locale);

  return (
    <div className="min-h-screen bg-white text-gray-950">
      <Seo
        title={page.title}
        description={page.description}
        path="/tools"
        structuredData={[
          {
            "@type": "CollectionPage",
            mainEntity: { "@id": url + "#tools" },
          },
          {
            "@type": "ItemList",
            "@id": url + "#tools",
            numberOfItems: products.length,
            itemListElement: products.map(({ name, href }, index) => ({
              "@type": "ListItem",
              position: index + 1,
              url: CANONICAL_SITE_ORIGIN + href,
              name,
              description: page.descriptions[index],
            })),
          },
        ]}
      />
      <Navbar />
      <main className="page-main">
        <div className="site-container py-16 sm:py-24">
          <h1 className="page-title max-w-3xl">{page.heading}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-gray-600">{page.description}</p>
          <a href={withSiteBase(locale === "en" ? "/services/power-bi-performance-audit#sample-review" : pathForLocale("/services/power-bi-consulting", locale))}
            className="mt-4 inline-flex min-h-11 items-center gap-2 font-semibold underline underline-offset-4">
            {page.review} <ArrowUpRight aria-hidden="true" className="size-4 shrink-0" />
          </a>
          <ul className="mt-12 grid gap-5 md:grid-cols-3">
            {products.map(({ name, href }, index) => (
              <li key={href} className="flex flex-col rounded-3xl border border-gray-200 bg-gray-50 p-6 sm:p-8">
                <h2 className="text-xl font-semibold tracking-tight">{name}</h2>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-gray-600">{page.descriptions[index]}</p>
                <a
                  href={withSiteBase(href)}
                  className="mt-6 inline-flex min-h-11 w-fit items-center gap-2 rounded-full bg-gray-950 px-4 text-sm font-semibold text-white hover:bg-gray-800 focus-visible:ring-2 focus-visible:ring-gray-900 focus-visible:ring-offset-2"
                >
                  {page.open[index]}
                  <ArrowUpRight aria-hidden="true" className="h-4 w-4 shrink-0" />
                </a>
              </li>
            ))}
          </ul>
          {locale === "en" && (
            <section className="mt-12 border-t border-gray-200 pt-8">
              <h2 className="text-xl font-semibold">Corporate treasury research</h2>
              <p className="mt-2 text-gray-600">Explore company holdings by asset in the investment trackers.</p>
              <ul className="mt-3 flex flex-wrap gap-x-6 text-sm font-semibold">
                {[["Bitcoin", "btc"], ["Solana", "sol"], ["BNB", "bnb"]].map(([label, slug]) => (
                  <li key={slug}><a className="inline-flex min-h-11 items-center gap-1 underline underline-offset-4" href={withSiteBase("/" + slug + "-companies/")}>
                    {label} <ArrowUpRight className="size-4" aria-hidden="true" />
                  </a></li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
