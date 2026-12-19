import { ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { useLocale } from "@/i18n/LocaleProvider";
import { trackEvent } from "@/lib/analytics";

const examples = [
  {
    service: "/services/power-bi-consulting",
    example: "/case-studies/risenfire-workforce-reporting",
    en: {
      service: "Power BI consulting",
      question: "Can we take on another project?",
      answer: "Compare available hours with work already assigned, then check which weeks are overbooked. For Risenfire in Canada, Ioannis connected Microsoft Dataverse to Power BI so the team could see its remaining capacity.",
      link: "See the Risenfire report breakdown",
    },
    el: {
      service: "Συμβουλευτική Power BI",
      question: "Μπορούμε να αναλάβουμε άλλο ένα έργο;",
      answer: "Συγκρίνετε τις διαθέσιμες ώρες με όσες έχουν ήδη δεσμευτεί και δείτε ποιες εβδομάδες είναι υπερφορτωμένες. Για τη Risenfire στον Καναδά, ο Ιωάννης συνέδεσε το Microsoft Dataverse με το Power BI ώστε η ομάδα να βλέπει πόσες ώρες απομένουν.",
      link: "Δείτε πώς σχεδιάστηκε η αναφορά της Risenfire",
    },
    de: {
      service: "Power BI-Beratung",
      question: "Haben wir Zeit für ein weiteres Projekt?",
      answer: "Vergleichen Sie verfügbare und bereits verplante Stunden. So erkennen Sie überbuchte Wochen. Für Risenfire in Kanada hat Ioannis Microsoft Dataverse mit Power BI verbunden, damit das Team seine freien Kapazitäten sieht.",
      link: "So funktioniert der Bericht für Risenfire",
    },
  },
  {
    service: "/services/ai-automation",
    example: "/blog/ai-document-workflows-professional-services",
    en: {
      service: "AI workflow automation",
      question: "Which documents need a human check?",
      answer: "Start with one document type, such as an invoice. Let AI extract the supplier, date and total. Check those fields against the purchase order and route missing or conflicting values to a reviewer before approval.",
      link: "Plan a document review workflow",
    },
    el: {
      service: "Αυτοματοποίηση με AI",
      question: "Ποια έγγραφα χρειάζονται ανθρώπινο έλεγχο;",
      answer: "Ξεκινήστε με ένα είδος εγγράφου, όπως το τιμολόγιο. Η AI εξάγει τον προμηθευτή, την ημερομηνία και το ποσό. Η εφαρμογή συγκρίνει τα πεδία με την παραγγελία και στέλνει τυχόν ελλείψεις ή διαφορές για έλεγχο πριν από την έγκριση.",
      link: "Σχεδιάστε τη ροή ελέγχου εγγράφων",
    },
    de: {
      service: "KI-Automatisierung",
      question: "Welche Dokumente muss jemand prüfen?",
      answer: "Beginnen Sie mit einem Dokumenttyp, etwa Rechnungen. Die KI liest Lieferant, Datum und Betrag aus. Der Abgleich mit der Bestellung zeigt, wo Angaben fehlen oder abweichen. Diese Fälle prüft ein Mensch vor der Freigabe.",
      link: "Dokumentenprüfung mit KI planen",
    },
  },
];

export function ConsultingExamples() {
  const { locale } = useLocale();
  return (
    <section className="bg-[var(--surface-paper)] py-14 md:py-20" aria-label={{
      en: "Reporting and automation examples",
      el: "Παραδείγματα αναφορών και αυτοματισμών",
      de: "Beispiele für Berichte und Automatisierung",
    }[locale]}>
      <div className="site-container grid gap-10 md:grid-cols-2 md:gap-16">
        {examples.map((item) => {
          const copy = item[locale];
          return (
            <article key={item.service} className="flex flex-col items-start border-t border-black/20 pt-5">
              <Link href={item.service} className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[var(--brand-accent)] hover:underline">
                {copy.service} <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <h2 className="article-heading mt-3 text-balance">{copy.question}</h2>
              <p className="mb-5 mt-4 max-w-xl leading-relaxed text-gray-700">{copy.answer}</p>
              <Link
                href={item.example}
                className="mt-auto inline-flex min-h-11 items-center font-semibold underline decoration-black/30 underline-offset-4 hover:decoration-current"
                onClick={() => trackEvent("homepage_example_click", { target: item.example })}
              >
                {copy.link}
              </Link>
            </article>
          );
        })}
      </div>
    </section>
  );
}
