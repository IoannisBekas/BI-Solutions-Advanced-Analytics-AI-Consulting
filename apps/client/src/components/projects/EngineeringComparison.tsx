import React from "react";
import { Link } from "wouter";
import { text, type Slug, type Study } from "@/data/engineering";
import type { Locale } from "@/i18n/config";

const headings = {
  "ai-engineering": text(
    "How can you check an AI result?",
    "Πώς ελέγχετε το αποτέλεσμα ενός μοντέλου AI;",
    "Wie lässt sich ein KI-Ergebnis prüfen?",
  ),
  "forward-deployed-engineering": text(
    "What should a team check before acting on a report?",
    "Τι χρειάζεται να ελέγξει η ομάδα πριν πάρει μια απόφαση;",
    "Was sollte ein Team vor einer Entscheidung im Bericht prüfen?",
  ),
  "data-engineering": text(
    "Which costs and balances belong in the calculation?",
    "Ποια κόστη και υπόλοιπα μπαίνουν στον υπολογισμό;",
    "Welche Kosten und Salden gehören in die Rechnung?",
  ),
};

// Each guide links directly to the worked example in the corresponding study.
export const engineeringChecks: Partial<Record<Slug, Record<Locale, string>>> = {
  "climate-evidence-engine": text(
    "Trace a company’s climate pledge to the table that names its baseline year and the emissions it covers.",
    "Βρείτε στον πίνακα της εταιρείας το έτος βάσης και τις κατηγορίες εκπομπών που καλύπτει η κλιματική της δέσμευση.",
    "Prüfen Sie in der Originaltabelle eines Unternehmens, welches Basisjahr und welche Emissionen für sein Klimaziel gelten.",
  ),
  "ai-early-warning-systems": text(
    "Keep the storm probability at 45% and change the alert threshold. Which part of the decision comes from the model?",
    "Κρατήστε την πιθανότητα καταιγίδας στο 45% και αλλάξτε το όριο προειδοποίησης. Ποιο μέρος της απόφασης προκύπτει από το μοντέλο;",
    "Halten Sie die Sturmwahrscheinlichkeit bei 45 % und ändern Sie die Warnschwelle. Welcher Teil der Entscheidung stammt vom Modell?",
  ),
  mathimatikos: text(
    "Substitute both candidate roots into the original equation in Mathimatikos. Which one appeared only after squaring both sides?",
    "Στο Mathimatikos δοκιμάστε και τις δύο υποψήφιες ρίζες στην αρχική εξίσωση. Ποια εμφανίστηκε μόνο μετά την ύψωση στο τετράγωνο;",
    "Setzen Sie in Mathimatikos beide Kandidaten in die Ausgangsgleichung ein. Beim Quadrieren entsteht eine Scheinlösung.",
  ),
  "humanitarian-intelligence": text(
    "In the Sudan prototype, a missing food security measure affects the score. Check the weight of the substitute value before comparing countries.",
    "Στο πρωτότυπο για το Σουδάν λείπει ένας δείκτης επισιτιστικής ασφάλειας. Πριν συγκρίνετε χώρες, ελέγξτε τη βαρύτητα της τιμής που τον αντικαθιστά.",
    "Im Prototyp fehlt für den Sudan eine Kennzahl zur Ernährungssicherheit. Prüfen Sie vor dem Ländervergleich, wie stark der Ersatzwert zählt.",
  ),
  "power-bi-ai-assistant": text(
    "Review the sample Power BI model. The sales measures specify a currency format. How should the report display the order count?",
    "Στο δείγμα Power BI τα μέτρα πωλήσεων έχουν μορφή νομίσματος. Με ποια μορφή πρέπει να εμφανίζεται το πλήθος των παραγγελιών;",
    "Im Power-BI-Beispielmodell haben die Umsatzkennzahlen ein Währungsformat. Wie sollte der Bericht die Anzahl der Bestellungen anzeigen?",
  ),
  "risenfire-workforce-reporting": text(
    "In the Risenfire example, compare each person’s available hours with unfinished work before promising a delivery date.",
    "Στο παράδειγμα της Risenfire συγκρίνετε τις διαθέσιμες ώρες κάθε ατόμου με τις εκκρεμείς εργασίες πριν δεσμευτείτε για ημερομηνία παράδοσης.",
    "Vergleichen Sie im Risenfire-Beispiel die freien Stunden jeder Person mit den offenen Aufgaben, bevor Sie einen Liefertermin zusagen.",
  ),
  "opendoor-telemetry": text(
    "Reconcile Opendoor’s June 2026 disclosure with its debt tables. Including a separate long-term balance changes the estimated share of credit used.",
    "Συγκρίνετε τη δημοσίευση της Opendoor για τον Ιούνιο του 2026 με τους πίνακες δανεισμού. Ένα ξεχωριστό μακροπρόθεσμο υπόλοιπο αλλάζει την εκτίμηση για τη χρήση των πιστωτικών ορίων.",
    "Gleichen Sie Opendoors Angaben für Juni 2026 mit den Kredittabellen ab. Ein separat ausgewiesener langfristiger Saldo verändert die geschätzte Kreditauslastung.",
  ),
  "subscription-bizops-dashboard": text(
    "In the August simulation, free accounts generated about 22% of GPU costs. Check what happens when you divide the entire bill by paying subscribers.",
    "Στην προσομοίωση του Αυγούστου οι δωρεάν λογαριασμοί ευθύνονται για περίπου το 22% του κόστους GPU. Τι αλλάζει αν διαιρέσετε όλο το ποσό με τον αριθμό των συνδρομητών;",
    "In der August-Simulation entfielen rund 22 % der GPU-Kosten auf Gratiszugänge. Was passiert, wenn Sie die Gesamtkosten durch die Zahl der zahlenden Abonnenten teilen?",
  ),
};

export function EngineeringComparison({ studies, locale }: { studies: Study[]; locale: Locale }) {
  const examples = studies.filter(study => engineeringChecks[study.slug]);
  if (!examples.length) return null;
  return (
    <section className="projects-section__intro mb-8" translate="no" aria-labelledby="engineering-comparison">
      <h2 className="section-title text-gray-950" id="engineering-comparison">
        {headings[examples[0].group.slug][locale]}
      </h2>
      <ul className={`mt-4 grid gap-x-6 gap-y-3 ${examples.length === 2 ? "md:grid-cols-2" : "lg:grid-cols-3"}`}>
        {examples.map(study => (
          <li key={study.slug}>
            <Link href={study.path + "#example"} className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4">
              {study.copy[locale].example[0]}
            </Link>
            <p className="text-sm leading-relaxed text-gray-600">{engineeringChecks[study.slug]?.[locale]}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
