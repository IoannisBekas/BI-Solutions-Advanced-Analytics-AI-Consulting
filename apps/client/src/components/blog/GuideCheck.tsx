import { useState } from "react";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { withSiteBase } from "@/lib/site";
import { trackEvent } from "@/lib/analytics";

const sales = "semantic-modeling-power-bi-clean-models";
const dashboard = "dashboard-requirements-before-power-bi-build";
const invoices = "ai-document-workflows-professional-services";
const reconciliation = "power-bi-consulting-dashboards-business-infrastructure";

type Check = { title: string; detail: string; href: string; label: string };
const checks: Record<string, Record<Locale, Check>> = {
  [sales]: {
    en: { title: "Test a product filter", detail: "Order A contains €60 of coffee and €40 of tea. Order B contains €50 of coffee. The order total repeats for every product. Sum the line amounts instead.", href: "/services/power-bi-consulting#buyer-question", label: "See how we check a sales total" },
    el: { title: "Δοκιμάστε ένα φίλτρο προϊόντος", detail: "Η παραγγελία Α έχει καφέ 60 € και τσάι 40 €. Η Β έχει καφέ 50 €. Το σύνολο παραγγελίας επαναλαμβάνεται ανά προϊόν. Αθροίστε τις αξίες των γραμμών.", href: "/services/power-bi-consulting#buyer-question", label: "Δείτε πώς ελέγχουμε τις πωλήσεις" },
    de: { title: "Produktfilter testen", detail: "Auftrag A enthält Kaffee für 60 € und Tee für 40 €. Auftrag B enthält Kaffee für 50 €. Die Auftragssumme steht in jeder Zeile. Addieren Sie die Positionsbeträge.", href: "/services/power-bi-consulting#buyer-question", label: "So prüfen wir Ihre Umsatzsumme" },
  },
  [dashboard]: {
    en: { title: "A test for the monthly close", detail: "The finance lead wants to release March sales. Agree to use posting date, exclude tax and deduct credits. For €7,200 of invoices and a €300 credit posted in March, expect €6,900. An April credit must leave March unchanged. Record who checks the ledger after refresh.", href: "/case-studies/risenfire-workforce-reporting#worksheet", label: "Try the capacity worksheet" },
    el: { title: "Δοκιμή για το κλείσιμο του μήνα", detail: "Το οικονομικό τμήμα θέλει τις πωλήσεις Μαρτίου. Χρησιμοποιήστε την ημερομηνία καταχώρισης, χωρίς ΦΠΑ, και αφαιρέστε τα πιστωτικά. Με τιμολόγια 7.200 € και πιστωτικό 300 € τον Μάρτιο αναμένετε 6.900 €. Πιστωτικό Απριλίου δεν αλλάζει τον Μάρτιο. Ορίστε ποιος ελέγχει το καθολικό μετά την ανανέωση.", href: "/case-studies/risenfire-workforce-reporting#worksheet", label: "Δοκιμάστε το φύλλο υπολογισμού φόρτου" },
    de: { title: "Abnahmetest für den Monatsabschluss", detail: "Das Controlling will den Märzumsatz freigeben. Maßgeblich ist das Buchungsdatum. Rechnen Sie netto und ziehen Sie Gutschriften ab. Bei 7.200 € Rechnungsbetrag und 300 € Gutschrift im März erwarten Sie 6.900 €. Eine Gutschrift im April darf den März nicht ändern. Legen Sie fest, wer nach der Aktualisierung mit dem Hauptbuch abgleicht.", href: "/case-studies/risenfire-workforce-reporting#worksheet", label: "Arbeitsblatt zur Kapazitätsplanung testen" },
  },
  [invoices]: {
    en: { title: "Review log for invoice INV-17", detail: "Invoice €1,250. Purchase order PO-42 €1,200. The €50 difference puts the invoice on hold. Accounts payable requests a correction. Record both versions and the reviewer’s decision. A corrected match still needs finance approval.", href: "/services/ai-automation#invoice-check", label: "Run the invoice check" },
    el: { title: "Ιστορικό ελέγχου του τιμολογίου INV-17", detail: "Τιμολόγιο 1.250 €. Παραγγελία PO-42 αξίας 1.200 €. Η διαφορά των 50 € σταματά τη διαδικασία. Το λογιστήριο ζητά διόρθωση. Καταγράψτε τις δύο εκδόσεις και την απόφαση του ελεγκτή. Ακόμη και αν τα ποσά συμφωνούν, απαιτείται έγκριση.", href: "/services/ai-automation#invoice-check", label: "Δοκιμάστε τον έλεγχο τιμολογίου" },
    de: { title: "Prüfprotokoll für Rechnung INV-17", detail: "Rechnung 1.250 €. Bestellung PO-42 über 1.200 €. Die Abweichung von 50 € sperrt die Rechnung. Die Buchhaltung fordert eine Korrektur an. Halten Sie beide Fassungen und die Entscheidung fest. Auch nach der Korrektur muss das Finanzteam die Rechnung freigeben.", href: "/services/ai-automation#invoice-check", label: "Rechnungsprüfung testen" },
  },
};

const labels = {
  en: { csv: "Download the sales worksheet (CSV)", demo: "Illustration · Fictional data", filters: ["All items", "Coffee", "Tea"], totals: ["Repeated order totals", "Net sales by line"], compare: "Buy software or build a workflow?", criteria: ["Run the same documents through each option. Count missing fields, false matches and exceptions.", "For 1,000 invoices a month, 8% exceptions and 6 minutes per review, allow 8 hours for exceptions alone.", "Compare licence and integration costs with build and maintenance costs. Choose a standard tool if it meets the checks. Test custom rules when exceptions or approval paths still require rework."], model: "Get help checking my model", totalsCta: "Ask about a reporting discrepancy", pilot: "Discuss an invoice pilot" },
  el: { csv: "Κατεβάστε το φύλλο πωλήσεων (CSV)", demo: "Παράδειγμα με πλασματικά δεδομένα", filters: ["Όλα", "Καφές", "Τσάι"], totals: ["Σύνολα με επαναλήψεις", "Καθαρή αξία ανά γραμμή"], compare: "Έτοιμο λογισμικό ή ειδική ροή;", criteria: ["Δοκιμάστε τα ίδια έγγραφα και στις δύο λύσεις. Μετρήστε κενά πεδία, λάθος αντιστοιχίσεις και εξαιρέσεις.", "Για 1.000 τιμολόγια τον μήνα με 8% εξαιρέσεις και 6 λεπτά ανά έλεγχο, χρειάζονται 8 ώρες μόνο για εξαιρέσεις.", "Συγκρίνετε άδειες και διασύνδεση με ανάπτυξη και συντήρηση. Επιλέξτε έτοιμο εργαλείο αν καλύπτει τους ελέγχους. Δοκιμάστε ειδικούς κανόνες όπου οι εξαιρέσεις ή οι εγκρίσεις απαιτούν επιπλέον εργασία."], model: "Ζητήστε έλεγχο του μοντέλου", totalsCta: "Ρωτήστε για μια απόκλιση", pilot: "Συζητήστε μια πιλοτική εφαρμογή" },
  de: { csv: "Umsatz-Arbeitsblatt herunterladen (CSV)", demo: "Beispiel mit fiktiven Daten", filters: ["Alle Artikel", "Kaffee", "Tee"], totals: ["Wiederholte Summen", "Nettoumsatz nach Position"], compare: "Standardsoftware oder eigene Lösung?", criteria: ["Testen Sie dieselben Belege. Zählen Sie fehlende Felder, falsche Zuordnungen und Ausnahmefälle.", "Bei 1.000 Rechnungen pro Monat, 8 % Ausnahmen und 6 Minuten je Prüfung fallen allein dafür 8 Stunden an.", "Vergleichen Sie Lizenzen und Integration mit Entwicklung und Wartung. Reicht die Standardlösung aus, nutzen Sie sie. Testen Sie eigene Regeln, wenn Ausnahmen oder Freigaben Nacharbeit verursachen."], model: "Mein Datenmodell prüfen lassen", totalsCta: "Differenz im Bericht klären", pilot: "Pilotprojekt besprechen" },
};

export function guideAction(slug: string, locale: Locale) {
  const c = labels[locale];
  if (slug === sales) return c.model;
  if (slug === invoices) return c.pilot;
  if (slug === reconciliation || slug === dashboard) return c.totalsCta;
}

const lines = [
  { product: 1, order: 100, amount: 60 },
  { product: 2, order: 100, amount: 40 },
  { product: 1, order: 50, amount: 50 },
];

export function GuideCheck({ slug, locale }: { slug: string; locale: Locale }) {
  const [filter, setFilter] = useState(0);
  const check = checks[slug]?.[locale];
  if (!check) return null;
  const c = labels[locale];
  const rows = lines.filter(row => !filter || row.product === filter);
  const amounts = [rows.reduce((sum, r) => sum + r.order, 0), rows.reduce((sum, r) => sum + r.amount, 0)];
  return (
    <aside className="mx-auto mb-10 max-w-[74ch] rounded-2xl bg-gray-50 p-5 sm:p-8" translate="no">
      <p className="text-xs font-semibold uppercase tracking-widest text-gray-600">{c.demo}</p>
      <h2 className="mt-3 text-2xl font-semibold">{check.title}</h2>
      <p className="mt-3 leading-relaxed text-gray-700">{check.detail}</p>
      {slug === sales && <>
        <div className="my-4 flex flex-wrap gap-2">
          {c.filters.map((name, i) => <button key={i} type="button" aria-pressed={i === filter}
            onClick={() => setFilter(i)}
            className="min-h-11 rounded-full border border-gray-300 px-4 text-sm aria-pressed:bg-gray-950 aria-pressed:text-white">{name}</button>)}
        </div>
        <dl aria-live="polite" aria-atomic="true" className="grid grid-cols-2 gap-3 border-y py-4">
          {c.totals.map((name, i) => <div key={i} className="flex flex-col justify-between"><dt className="text-sm">{name}</dt>
            <dd className="mt-1 text-2xl font-semibold tabular-nums">{locale === "en" ? "€" + amounts[i] : amounts[i] + " €"}</dd></div>)}
        </dl>
        <a download href={withSiteBase("/worksheets/reconciliation/sales-" + locale + ".csv")}
          className="mt-2 inline-flex min-h-11 items-center text-sm font-semibold underline underline-offset-4"
          onClick={() => trackEvent("article_to_example", { article: slug, target: "sales_worksheet", locale })}>{c.csv}</a>
        <br />
      </>}
      {slug === invoices && <details className="mt-4 border-y py-4">
        <summary className="cursor-pointer font-semibold">{c.compare}</summary>
        <ol className="mt-3 list-decimal space-y-3 pl-5 text-gray-700">{c.criteria.map(item => <li key={item}>{item}</li>)}</ol>
      </details>}
      <Link href={check.href} className="mt-4 inline-flex min-h-11 items-center gap-2 font-semibold underline underline-offset-4"
        onClick={() => trackEvent(slug === dashboard ? "article_to_example" : "article_to_service", { article: slug, target: check.href })}>
        {check.label} <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
      </Link>
    </aside>
  );
}
