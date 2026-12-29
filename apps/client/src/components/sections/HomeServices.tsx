import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { servicesForLocale } from "@/data/serviceNavigation";
import { useLocale, useLocalizedHref } from "@/i18n/LocaleProvider";
import { trackEvent } from "@/lib/analytics";

const focus = {
  en: {
    heading: "Which problem are you working on?",
    reports: "Build or repair a dashboard",
    reportText: "Trace a disputed total, find a slow calculation or design a first report around a decision your team makes every week.",
    reportLink: "Explore Power BI consulting",
    workflow: "Test an AI workflow",
    workflowText: "Follow an invoice that doesn’t match the purchase order. See what the reviewer checks before deciding whether to approve it.",
    workflowLink: "Explore AI consulting in Greece",
    proof: "Can the team take on another job?",
    proofText: "For Risenfire in Ontario, Ioannis connected scheduled work in Dataverse with available staff hours in Power BI. The owner can check capacity before promising a date.",
    proofLink: "Try the capacity worksheet",
  },
  el: {
    heading: "Τι θέλετε να αντιμετωπίσετε;",
    reports: "Δημιουργία ή διόρθωση αναφοράς",
    reportText: "Εντοπίστε γιατί διαφέρει ένα σύνολο, βρείτε ποιος υπολογισμός αργεί ή σχεδιάστε μια αναφορά για μια απόφαση που παίρνετε κάθε εβδομάδα.",
    reportLink: "Συμβουλευτική Power BI",
    workflow: "Δοκιμή μιας ροής με AI",
    workflowText: "Δείτε τι συμβαίνει όταν το τιμολόγιο διαφέρει από την παραγγελία και τι ελέγχει ο υπεύθυνος πριν από την έγκριση.",
    workflowLink: "Συμβουλευτική AI στην Ελλάδα",
    proof: "Μπορεί η ομάδα να αναλάβει άλλο ένα έργο;",
    proofText: "Για τη Risenfire στο Οντάριο, ο Ιωάννης συνέδεσε τις εργασίες του Dataverse με τις διαθέσιμες ώρες προσωπικού στο Power BI. Ο ιδιοκτήτης ελέγχει τον φόρτο πριν δώσει ημερομηνία.",
    proofLink: "Δοκιμάστε το φύλλο υπολογισμού",
  },
  de: {
    heading: "Was möchten Sie lösen?",
    reports: "Ein Dashboard erstellen oder korrigieren",
    reportText: "Klären Sie eine Differenz, finden Sie eine langsame Berechnung oder planen Sie Ihren ersten Bericht für eine wöchentliche Entscheidung.",
    reportLink: "Zur Power BI-Beratung",
    workflow: "Einen KI-Ablauf testen",
    workflowText: "Eine Rechnung weicht von der Bestellung ab. Sehen Sie, wie der Fall zur Prüfung gelangt und wer über die Freigabe entscheidet.",
    workflowLink: "Zur KI-Beratung",
    proof: "Hat das Team Platz für einen weiteren Auftrag?",
    proofText: "Für Risenfire in Ontario hat Ioannis geplante Arbeit aus Dataverse mit den verfügbaren Personalstunden in Power BI verbunden. Der Inhaber kann die Auslastung vor einer Terminzusage prüfen.",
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
  const choices = [
    [copy.reports, copy.reportText, copy.reportLink, "/services/power-bi-consulting"],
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
            <p className="mt-3 leading-relaxed text-gray-300">{copy.proofText}</p>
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
          {services.filter(service => !choices.some(([, , , href]) => href === service.href)).map(({ name, href, icon: Icon, description }) => (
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
