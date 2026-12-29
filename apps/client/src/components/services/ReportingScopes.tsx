import type { ReactNode } from "react";
import type { Locale } from "@/i18n/config";

const scopes = {
  en: {
    review: "Review one report",
    input: "Name a slow action or one disputed measure. Agree access and the expected result with the report owner.",
    output: "Get a findings sheet with evidence, ranked fixes and a retest plan. We quote implementation separately.",
    dashboard: "Build a first dashboard",
    decision: "Choose one recurring decision, one owner and a small source extract. For example, can you accept another job next week?",
    handoff: "We build a working view, define the KPI and name the refresh owner. Your team signs off on a test against the source before expanding the dashboard.",
  },
  el: {
    review: "Έλεγχος μίας αναφοράς",
    input: "Περιγράψτε μία αργή ενέργεια ή έναν υπολογισμό που αμφισβητείτε. Μαζί με τον υπεύθυνο της αναφοράς συμφωνούμε στην πρόσβαση και το αναμενόμενο αποτέλεσμα.",
    output: "Παραλαμβάνετε τεκμηριωμένα ευρήματα, προτάσεις διόρθωσης κατά προτεραιότητα και σχέδιο επανελέγχου. Η υλοποίηση κοστολογείται χωριστά.",
    dashboard: "Το πρώτο σας dashboard",
    decision: "Επιλέξτε μία απόφαση που παίρνετε τακτικά, έναν υπεύθυνο και ένα μικρό δείγμα δεδομένων. Για παράδειγμα, μπορείτε να αναλάβετε άλλο ένα έργο την επόμενη εβδομάδα;",
    handoff: "Δημιουργούμε μια λειτουργική προβολή και ορίζουμε τον δείκτη και τον υπεύθυνο ανανέωσης. Η ομάδα σας ελέγχει τα αποτελέσματα με βάση την πηγή και τα εγκρίνει πριν από την επέκταση.",
  },
  de: {
    review: "Einen Bericht prüfen",
    input: "Nennen Sie einen langsamen Schritt oder eine strittige Kennzahl. Legen Sie mit der verantwortlichen Person Zugriffsrechte und Sollwert fest.",
    output: "Sie erhalten dokumentierte Befunde, priorisierte Korrekturen und einen Plan für den erneuten Test. Die Umsetzung bieten wir separat an.",
    dashboard: "Das erste Dashboard entwickeln",
    decision: "Wählen Sie eine wiederkehrende Entscheidung, eine verantwortliche Person und einen kleinen Datenauszug. Etwa die Frage, ob nächste Woche noch ein Auftrag möglich ist.",
    handoff: "Wir erstellen eine nutzbare Ansicht, definieren die Kennzahl und klären die Zuständigkeit für die Aktualisierung. Vor dem Ausbau prüft Ihr Team die Werte an der Quelle und gibt das Ergebnis frei.",
  },
};

export function ReportingScopes({ locale, reviewLink, dashboardLink }: {
  locale: Locale; reviewLink: ReactNode; dashboardLink: ReactNode;
}) {
  const c = scopes[locale];
  return (
    <div className="mb-12 grid gap-6 [overflow-wrap:anywhere] md:grid-cols-2 md:gap-10">
      {([
        ["report-review", c.review, c.input, c.output, reviewLink],
        ["first-dashboard", c.dashboard, c.decision, c.handoff, dashboardLink],
      ] as const).map(([id, title, input, output, link]) => (
        <section key={id} id={id} className="flex scroll-mt-28 flex-col items-start">
          <h2 className="card-title">{title}</h2>
          <p className="mt-3 text-base leading-relaxed text-gray-700">{input}</p>
          <p className="mb-auto mt-3 text-base leading-relaxed text-gray-700">{output}</p>
          {link}
        </section>
      ))}
    </div>
  );
}

// The performance audit is an English-only specialist service.
export function SampleReview({ children }: { children: ReactNode }) {
  return (
    <section id="sample-review" aria-labelledby="sample-title" className="scroll-mt-28 rounded-2xl bg-gray-950 p-6 text-white [overflow-wrap:anywhere] md:p-8">
      <p className="text-xs font-semibold uppercase tracking-widest text-white/75">Sample finding · Fictional data</p>
      <h2 id="sample-title" className="mt-3 font-heading text-2xl font-bold tracking-tight">June sales by customer</h2>
      <p className="mt-2 text-sm leading-relaxed text-white/80">Switch the month from May to June. With the data already loaded, three runs on the same device take 6.1, 6.2 and 6.4 seconds.</p>
      <dl className="mt-5 grid grid-cols-2 gap-3 border-y border-white/25 py-4">
        <div><dt className="text-xs text-white/75">Median wait</dt><dd className="mt-1 text-2xl font-semibold tabular-nums">6.2 s</dd></div>
        <div><dt className="text-xs text-white/75">Source total</dt><dd className="mt-1 text-2xl font-semibold tabular-nums">€42,800</dd></div>
      </dl>
      <ol className="mt-5 space-y-3 text-sm leading-relaxed text-white/85">
        <li><strong className="text-white">1. Isolate the slow visual.</strong> In the middle run, the customer table spends 5.4 seconds on a DAX query. Test replacing the line-by-line calculation with a sum of stored amounts.</li>
        <li><strong className="text-white">2. Protect the total.</strong> Check how the stored amounts treat credits and rounding before replacing the measure.</li>
        <li><strong className="text-white">3. Retest.</strong> Repeat the same three runs. Compare medians, reconcile June to €42,800 and check one customer with a credit.</li>
      </ol>
      <p className="mt-4 border-t border-white/25 pt-4 text-sm leading-relaxed text-white/75">The audit ends with the findings and test plan. Code changes and a live retest need a separate quote.</p>
      {children}
    </section>
  );
}
