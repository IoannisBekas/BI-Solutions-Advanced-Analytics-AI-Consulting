import { ArrowRight, Check, RotateCcw } from "lucide-react";
import { useState, type ReactNode } from "react";
import type { Locale } from "@/i18n/config";

const copy = {
  en: {
    title: "Test one invoice format",
    scope: "Choose approved examples with verified totals. We compare missed fields, exception counts and review time with your manual process. You receive a prototype review queue and an error log. Payment approval stays with your team.",
    demo: "Example · Fictional data",
    rule: "A difference puts the invoice on hold. Only the finance approver can release a match.",
    order: "Order PO-42", invoice: "Invoice INV-17", difference: "Difference", log: "Review log",
    held: "Invoice €50 over order. Accounts payable requests a correction.",
    corrected: "Revised invoice matches. Finance approval pending.",
    approved: "Finance approved the corrected invoice. No payment made.",
    actions: ["Check revised invoice", "Simulate finance approval", "Reset example"],
  },
  el: {
    title: "Δοκιμή σε έναν τύπο τιμολογίου",
    scope: "Επιλέξτε εγκεκριμένα δείγματα με επιβεβαιωμένα ποσά. Συγκρίνουμε τις παραλείψεις πεδίων, τον αριθμό αποκλίσεων και τον χρόνο ελέγχου με τη χειροκίνητη διαδικασία. Παραλαμβάνετε ένα πρωτότυπο με λίστα ελέγχου και αρχείο σφαλμάτων. Η ομάδα σας εγκρίνει τις πληρωμές.",
    demo: "Παράδειγμα · Πλασματικά στοιχεία",
    rule: "Αν τα ποσά διαφέρουν, το τιμολόγιο μένει σε αναμονή. Μόνο ο υπεύθυνος του οικονομικού τμήματος μπορεί να το εγκρίνει αφού συμφωνήσουν τα ποσά.",
    order: "Παραγγελία PO-42", invoice: "Τιμολόγιο INV-17", difference: "Διαφορά", log: "Ιστορικό ελέγχου",
    held: "Υπέρβαση κατά 50 €. Το λογιστήριο ζητά διόρθωση.",
    corrected: "Τα ποσά συμφωνούν. Εκκρεμεί η έγκριση.",
    approved: "Ο υπεύθυνος ενέκρινε το διορθωμένο τιμολόγιο. Δεν έγινε πληρωμή.",
    actions: ["Έλεγχος διόρθωσης", "Προσομοίωση έγκρισης", "Επαναφορά παραδείγματος"],
  },
  de: {
    title: "Ein Rechnungsformat testen",
    scope: "Wählen Sie freigegebene Belege mit geprüften Summen. Wir vergleichen fehlende Felder, Abweichungen und Prüfzeit mit Ihrem manuellen Ablauf. Sie erhalten einen Prototyp für die Prüfwarteschlange und ein Fehlerprotokoll. Die Zahlungsfreigabe bleibt bei Ihrem Team.",
    demo: "Rechenbeispiel · Fiktive Daten",
    rule: "Bei einer Differenz bleibt die Rechnung gesperrt. Stimmen die Beträge überein, kann die zuständige Person im Finanzteam sie freigeben.",
    order: "Bestellung PO-42", invoice: "Rechnung INV-17", difference: "Differenz", log: "Prüfprotokoll",
    held: "Rechnung 50 € zu hoch. Die Buchhaltung fordert eine Korrektur an.",
    corrected: "Beträge stimmen überein. Freigabe steht aus.",
    approved: "Finanzteam hat die korrigierte Rechnung freigegeben. Keine Zahlung erfolgt.",
    actions: ["Korrektur prüfen", "Freigabe simulieren", "Zurücksetzen"],
  },
};

// Only a corrected document reaches the human approval step. No submitted data or payments.
export function InvoiceCheck({ locale, children }: { locale: Locale; children: ReactNode }) {
  const [step, setStep] = useState<0 | 1 | 2>(0);
  const c = copy[locale];
  const order = 1200;
  const invoice = step === 0 ? 1250 : order;
  const money = new Intl.NumberFormat(locale === "en" ? "en-IE" : locale, {
    style: "currency", currency: "EUR", maximumFractionDigits: 0,
  });
  const Icon = step === 2 ? RotateCcw : step === 1 ? Check : ArrowRight;
  return (
    <section id="invoice-check" aria-labelledby="invoice-title" className="mb-12 grid scroll-mt-28 gap-5 [overflow-wrap:anywhere] lg:grid-cols-[0.85fr_1.15fr] lg:gap-x-16">
      <h2 id="invoice-title" className="section-title lg:col-start-1 lg:row-start-1 lg:self-end">{c.title}</h2>
      <div className="rounded-2xl border border-gray-950/20 bg-white/70 p-5 sm:p-7 lg:col-start-2 lg:row-span-2 lg:row-start-1">
        <p className="text-xs font-semibold uppercase tracking-widest text-gray-600">{c.demo}</p>
        <p className="mt-3 text-sm leading-relaxed text-gray-700">{c.rule}</p>
        <dl className="my-5 grid gap-2 border-y border-gray-950/15 py-4 sm:grid-cols-3">
          {([[c.order, order], [c.invoice, invoice], [c.difference, invoice - order]] as const).map(([label, amount]) => (
            <div key={label} className="flex items-center justify-between gap-2 sm:block">
              <dt className="text-sm text-gray-600">{label}</dt>
              <dd className="font-heading text-lg font-bold tabular-nums tracking-tight sm:mt-1 sm:text-2xl">{money.format(amount)}</dd>
            </div>
          ))}
        </dl>
        <button type="button" className="mb-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-gray-950 px-5 py-2 text-sm font-semibold text-white hover:bg-gray-800"
          onClick={() => setStep(step === 0 ? 1 : step === 1 ? 2 : 0)}>
          {c.actions[step]} <Icon aria-hidden="true" className="size-4 shrink-0" />
        </button>
        <h3 className="text-sm font-bold">{c.log}</h3>
        <ol aria-live="polite" className="mt-2 space-y-1 text-sm leading-relaxed">
          {[c.held, c.corrected, c.approved].slice(0, step + 1).map((entry, index) => (
            <li className={index === step ? "flex gap-3" : "flex gap-3 text-gray-600"} key={entry}>
              <span className="shrink-0 font-mono text-xs leading-relaxed" aria-hidden="true">0{index + 1}</span>{entry}
            </li>
          ))}
        </ol>
      </div>
      <div className="lg:col-start-1 lg:row-start-2">
        <p className="max-w-xl leading-relaxed text-gray-700">{c.scope}</p>
        {children}
      </div>
    </section>
  );
}
