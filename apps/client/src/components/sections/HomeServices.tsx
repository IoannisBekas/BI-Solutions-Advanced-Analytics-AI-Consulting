import { ArrowRight, ArrowUpRight } from "lucide-react";
import { biOverview, type servicesForLocale } from "@/data/serviceNavigation";
import { useLocale, useLocalizedHref } from "@/i18n/LocaleProvider";
import { trackEvent } from "@/lib/analytics";

const focus = {
  en: {
    heading: "Which problem are you working on?",
    reports: "Business intelligence",
    reportText: "Connect sales, costs and operations so your team can see which products earn a margin and where costs are rising.",
    reportLink: "Explore BI services",
    workflow: "AI and automation",
    workflowText: "Route incoming requests, extract details from documents and flag exceptions for someone on your team to review.",
    workflowLink: "Explore AI services",
    proof: "Can the team take on another job?",
    proofText: (tool: React.ReactNode) => <>For Risenfire in Ontario, Ioannis connected scheduled work in Dataverse with available staff hours in {tool}. The owner can check capacity before promising a date.</>,
    proofLink: "Try the capacity worksheet",
  },
  el: {
    heading: "Τι θέλετε να αντιμετωπίσετε;",
    reports: "Επιχειρηματική ευφυΐα",
    reportText: "Συνδυάστε πωλήσεις και κόστη για να δείτε ποια προϊόντα αποφέρουν κέρδος και πού αυξάνονται τα έξοδα.",
    reportLink: "Υπηρεσίες BI",
    workflow: "AI και αυτοματισμοί",
    workflowText: "Ταξινομήστε εισερχόμενα αιτήματα, αντλήστε στοιχεία από έγγραφα και προωθήστε τις εξαιρέσεις στην ομάδα σας για έλεγχο.",
    workflowLink: "Υπηρεσίες AI",
    proof: "Μπορεί η ομάδα να αναλάβει άλλο ένα έργο;",
    proofText: (tool: React.ReactNode) => <>Για τη Risenfire στο Οντάριο, ο Ιωάννης συνέδεσε τις εργασίες του Dataverse με τις διαθέσιμες ώρες προσωπικού στο {tool}. Ο ιδιοκτήτης ελέγχει τον φόρτο πριν δώσει ημερομηνία.</>,
    proofLink: "Δοκιμάστε το φύλλο υπολογισμού",
  },
  de: {
    heading: "Was möchten Sie lösen?",
    reports: "Business Intelligence",
    reportText: "Führen Sie Verkaufszahlen und Kosten zusammen. So sieht Ihr Team, welche Produkte rentabel sind und wo die Ausgaben steigen.",
    reportLink: "Zur BI-Beratung",
    workflow: "KI und Automatisierung",
    workflowText: "Sortieren Sie Anfragen, lesen Sie Daten aus Dokumenten aus und leiten Sie Sonderfälle zur Prüfung an Ihr Team weiter.",
    workflowLink: "Zur KI-Beratung",
    proof: "Hat das Team Platz für einen weiteren Auftrag?",
    proofText: (tool: React.ReactNode) => <>Für Risenfire in Ontario hat Ioannis geplante Arbeit aus Dataverse mit den verfügbaren Personalstunden in {tool} verbunden. Der Inhaber kann die Auslastung vor einer Terminzusage prüfen.</>,
    proofLink: "Kapazität im Arbeitsblatt prüfen",
  },
};

const heading = {
  en: "Other services",
  el: "Άλλες υπηρεσίες",
  de: "Weitere Leistungen",
};

export function HomeServices({ services }: { services: ReturnType<typeof servicesForLocale> }) {
  const { t, locale } = useLocale();
  const localizedHref = useLocalizedHref();

  const copy = focus[locale];
  const biService = "/services/power-bi-consulting";
  const choices = [
    [copy.reports, copy.reportText, copy.reportLink, biOverview],
    [copy.workflow, copy.workflowText, copy.workflowLink, "/services/ai-automation"],
  ];
  return (
    <section className="bg-[var(--surface-paper)] py-12 md:py-16" aria-labelledby="home-services-title">
      <div className="site-container">
        <h2 id="home-services-title" className="section-title">{copy.heading}</h2>
        <div className="mt-8 grid gap-8 md:grid-cols-2 md:gap-16">
          {choices.map(([title, detail, label, href]) => (
            <div key={href} className="flex flex-col items-start border-t border-black/25 pt-6">
              <h3 className="text-2xl font-semibold tracking-tight">{title}</h3>
              <p className="mt-3 max-w-lg flex-1 leading-relaxed text-gray-700">{detail}</p>
              <a href={localizedHref(href)} onClick={() => trackEvent("homepage_service_click", { locale, target: href })}
                className="mt-3 inline-flex min-h-11 items-center gap-2 font-semibold text-[var(--brand-accent)] hover:underline">
                {label} <ArrowRight className="size-4" aria-hidden="true" />
              </a>
            </div>
          ))}
        </div>
        <div className="my-12 grid gap-6 rounded-3xl bg-gray-950 p-7 text-white md:grid-cols-[1fr_auto] md:items-center md:p-10">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-semibold tracking-tight">{copy.proof}</h2>
            <p className="mt-3 leading-relaxed text-gray-300">{copy.proofText(<a className="text-white underline underline-offset-4" href={localizedHref(biService)}>Power BI</a>)}</p>
          </div>
          <a href={localizedHref("/case-studies/risenfire-workforce-reporting#worksheet")} className="inline-flex min-h-11 items-center gap-2 font-semibold hover:underline">
            {copy.proofLink} <ArrowRight className="size-4" aria-hidden="true" />
          </a>
        </div>
        <div className="mb-6 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 md:mb-8">
          <h2 className="section-title">{heading[locale]}</h2>
          <a href={localizedHref("/services")} className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold hover:underline">
            {t.services.seeAll} <ArrowRight className="size-4" aria-hidden="true" />
          </a>
        </div>
        <ul className="grid gap-x-9 md:grid-cols-2 xl:grid-cols-4 xl:gap-x-12">
          {services.filter(service => service.href !== biService && !choices.some(([, , , href]) => href === service.href)).map(({ name, href, icon: Icon, description }) => (
            <li key={href} className="border-t border-black/20">
              <a
                href={localizedHref(href)}
                className="group grid h-full grid-cols-[auto_1fr_auto] content-start items-start gap-x-3 gap-y-2 py-6 hover:text-[var(--brand-accent)] focus-visible:outline-offset-4 md:py-7"
                onClick={() => trackEvent("homepage_service_click", { locale, target: href })}
              >
                <Icon className="mt-0.5 size-5 text-[var(--brand-accent)]" strokeWidth={1.8} aria-hidden="true" />
                <h3 className="text-balance font-heading text-lg font-bold leading-snug tracking-tight">{name}</h3>
                <ArrowUpRight aria-hidden="true" className="mt-1 size-4 text-gray-500 motion-safe:transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5" />
                <p className="col-start-2 col-end-4 max-w-md text-[0.975rem] leading-relaxed text-gray-700">{description}</p>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
