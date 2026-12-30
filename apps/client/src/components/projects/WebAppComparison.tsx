import React from "react";
import { Link } from "wouter";
import type { Locale } from "@/i18n/config";

// Keep the search text and the visible comparisons in sync.
export const webAppExamples: Record<string, { name: string } & Record<Locale, string>> = {
  "return-lab": {
    name: "Return Lab",
    en: "Test a finance formula. Change one input in a simulation and compare the result with a worked example.",
    el: "Δοκιμάστε έναν χρηματοοικονομικό τύπο. Αλλάξτε μία τιμή στην προσομοίωση και συγκρίνετε το αποτέλεσμα με ένα λυμένο παράδειγμα.",
    de: "Prüfen Sie eine Finanzformel. Ändern Sie einen Wert in der Simulation und vergleichen Sie das Ergebnis mit einer Musterrechnung.",
  },
  "everywatch-market-dashboard": {
    name: "EveryWatch",
    en: "Compare watch sales across channels. The demo uses 300 synthetic listings. Only closed listings count toward the sell-through rate.",
    el: "Συγκρίνετε τις πωλήσεις ρολογιών ανά κανάλι σε 300 συνθετικές αγγελίες. Το ποσοστό πώλησης υπολογίζεται μόνο για τις αγγελίες που έχουν κλείσει.",
    de: "Vergleichen Sie die Vertriebskanäle für Uhren anhand von 300 synthetischen Inseraten. Nur abgeschlossene Inserate zählen für die Verkaufsquote.",
  },
  "opendoor-telemetry": {
    name: "Opendoor",
    en: "Compare borrowing capacity with the time homes spend on the market. The analysis combines SEC filings, Redfin data and daily property listings.",
    el: "Συγκρίνετε τα περιθώρια δανεισμού με τη διάρκεια παραμονής των κατοικιών στην αγορά. Η ανάλυση συνδυάζει δημοσιεύσεις της SEC, δεδομένα της Redfin και καθημερινές αγγελίες.",
    de: "Vergleichen Sie den Kreditspielraum mit der Angebotsdauer von Häusern. Die Analyse verbindet SEC-Berichte, Redfin-Daten und tägliche Immobilienangebote.",
  },
  "subscription-bizops-dashboard": {
    name: "Subscription BizOps",
    en: "Trace the GPU bill back to free and paid accounts. Simulated subscriptions and assumed usage costs show how each group affects margin.",
    el: "Δείτε πώς κατανέμεται το κόστος GPU μεταξύ δωρεάν λογαριασμών και συνδρομητών. Η προσομοίωση χρησιμοποιεί υποθετικά κόστη χρήσης για να δείξει την επίδραση κάθε ομάδας στο περιθώριο κέρδους.",
    de: "Schlüsseln Sie die GPU-Kosten nach Gratiszugängen und Abos auf. Simulierte Abos und angenommene Nutzungskosten zeigen, wie jede Gruppe die Marge beeinflusst.",
  },
};

const headings = {
  en: "Which question do you want to explore?",
  el: "Ποιο ερώτημα θέλετε να εξετάσετε;",
  de: "Welche Frage möchten Sie untersuchen?",
};

const dataLinks = {
  en: "Explore the data engineering behind Opendoor and Subscription BizOps",
  el: "Πώς οργανώθηκαν τα δεδομένα για τα έργα Opendoor και Subscription BizOps",
  de: "Wie die Daten für Opendoor und Subscription BizOps aufbereitet wurden",
};

export function WebAppComparison({ locale, headingId }: { locale: Locale; headingId: string }) {
  const linkStyle = "inline-flex min-h-11 items-center font-semibold underline underline-offset-4";
  return (
    <div className="projects-section__intro mb-8" translate="no">
      <h2 className="section-title text-gray-950" id={headingId}>{headings[locale]}</h2>
      <dl className="mt-4 grid gap-x-6 gap-y-3 sm:grid-cols-2 xl:grid-cols-4">
        {Object.entries(webAppExamples).map(([slug, example]) => (
          <div key={slug}>
            <dt><Link href={`/projects/${slug}`} className={linkStyle}>{example.name}</Link></dt>
            <dd className="text-sm leading-relaxed text-gray-600">{example[locale]}</dd>
          </div>
        ))}
      </dl>
      <Link href="/projects/category/data-engineering" className={`mt-4 text-sm ${linkStyle}`}>
        {dataLinks[locale]}
      </Link>
    </div>
  );
}
