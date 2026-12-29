import type { Locale } from "@/i18n/config";
import type { ServiceDetail, ServiceExampleLink } from "./serviceDetails";
import { projectBriefFor } from "@/lib/projectBrief";

type Copy = Record<Locale, string>;

// Each example points to published work or a review that describes that work.
// The numerical illustrations in the answers are separate from client results.
export const serviceExamples: Record<string, Copy & { href: string }> = {
  "power-bi-consulting": {
    href: "/case-studies/risenfire-workforce-reporting",
    en: "See how Risenfire reports staff capacity",
    el: "Πώς παρακολουθεί η Risenfire τη διαθεσιμότητα της ομάδας της",
    de: "So plant Risenfire die Personalkapazität",
  },
  "ai-automation": {
    href: "https://maps.app.goo.gl/dRfe4tXaRSymdoxz5",
    en: "Read an accounting firm’s review of our automation work",
    el: "Διαβάστε την αξιολόγηση ενός λογιστικού γραφείου για τους αυτοματισμούς μας",
    de: "Lesen Sie die Bewertung einer Kanzlei zu unserer Automatisierungsarbeit",
  },
  "data-strategy-cloud": {
    href: "/blog/data-quality-checklist-analytics-projects",
    en: "Check data quality before and after a join",
    el: "Ελέγξτε την ποιότητα των δεδομένων πριν και μετά τη συνένωση",
    de: "Datenqualität vor und nach einem Join prüfen",
  },
  "web-development-seo": {
    href: "/projects/e-synergo",
    en: "Follow a parent’s enquiry on e-synergo",
    el: "Δείτε πώς επικοινωνούν οι γονείς μέσω του e-synergo",
    de: "So stellen Eltern eine Anfrage über e-synergo",
  },
  "content-operations-digital-products": {
    href: "/blog/prompt-workflow-design-business-teams",
    en: "Build a drafting and review process",
    el: "Οργανώστε τη σύνταξη και τον έλεγχο του υλικού",
    de: "Entwürfe erstellen und prüfen lassen",
  },
  "training-mentorship": {
    href: "https://maps.app.goo.gl/571qzc3kzVF6F3Eu8",
    en: "Read a learner’s review of data analysis mentoring",
    el: "Διαβάστε αξιολόγηση για το mentoring στην ανάλυση δεδομένων",
    de: "Erfahrungsbericht zum Mentoring in der Datenanalyse lesen",
  },
};

// Specialist routes are only published in English. Other languages lead to
// the relevant scope or worked example on a localized page.
export function serviceShortcuts(locale: Locale): Record<string, ServiceExampleLink[]> {
  const local = (href: string, en: string, el: string, de: string) => ({ href, label: { en, el, de }[locale] });
  const risenfire = "/case-studies/risenfire-workforce-reporting";
  const invoice = local("#invoice-check", "Try the invoice check", "Δοκιμάστε τον έλεγχο τιμολογίου", "Rechnungsprüfung testen");
  return {
    "power-bi-consulting": [
      ...(locale === "en" ? [
        { href: "/services/power-bi-performance-audit", label: "Performance audit" },
        { href: "/services/dataverse-power-bi-reporting", label: "Dataverse reports" },
      ] : [
        local("#report-review", "Review a report", "Έλεγχος αναφοράς", "Berichtsprüfung"),
        local("/blog/semantic-modeling-power-bi-clean-models", "Model guide", "Οδηγός μοντελοποίησης", "Leitfaden zum Datenmodell"),
      ]),
      local("#first-dashboard", "First dashboard", "Πρώτο dashboard", "Erstes Dashboard"),
    ],
    "ai-automation": [
      invoice,
      ...(locale === "en" ? [{ href: "/services/ai-document-processing", label: "Document pilot" }] : []),
      local("/case-studies/accounting-firm-automation", "Accounting case", "Έργο σε λογιστικό γραφείο", "Fallbeispiel Buchhaltung"),
    ],
    "data-strategy-cloud": locale === "en"
      ? [{ href: "/services/microsoft-fabric-migration", label: "Microsoft Fabric assessment" }]
      : [local("/case-studies/survey-data-reporting", "Survey reporting", "Ανάλυση ερευνών", "Umfragedaten auswerten")],
    "web-development-seo": [
      local("/projects/stavros-flamouridis", "See a first appointment request", "Δείτε το αίτημα για πρώτο ραντεβού", "So funktioniert die erste Terminanfrage"),
    ],
    "training-mentorship": [
      local("/case-studies/data-analysis-mentoring", "See an analyst’s mentoring project", "Παράδειγμα ατομικής καθοδήγησης", "Ein Mentoring-Projekt ansehen"),
    ],
    "content-operations-digital-products": [
      local("/case-studies/ai-learning-products", "How we publish our own learning packs", "Πώς εκδίδουμε το εκπαιδευτικό υλικό μας", "So erstellen wir eigene Lernpakete"),
    ],
    "power-bi-performance-audit": [{ href: "/blog/semantic-modeling-power-bi-clean-models", label: "Semantic model guide" }],
    "dataverse-power-bi-reporting": [
      { href: risenfire, label: "Read the Risenfire case" },
      { href: risenfire + "#worksheet", label: "Try the capacity worksheet" },
    ],
    "microsoft-fabric-migration": [
      { href: "/services/data-strategy-cloud", label: "CRM and ERP integration" },
      { href: "/services/power-bi-performance-audit", label: "Audit a slow report" },
    ],
    "ai-document-processing": [
      invoice,
      { href: "/blog/ai-document-workflows-professional-services", label: "Document workflow guide" },
    ],
  };
}

export const exampleLabels = {
  en: {
    example: "Practical example",
    download: "Download the project brief template (.txt)",
    outline: "What do you want to change?",
    result: "What result would tell you the work is complete?",
    timing: "Who will review the work and when do you need it?",
    privacy: "Keep private data, files and passwords out of your enquiry.",
  },
  el: {
    example: "Πρακτικό παράδειγμα",
    download: "Κατεβάστε το υπόδειγμα περιγραφής έργου (.txt)",
    outline: "Τι θέλετε να αλλάξετε;",
    result: "Με ποιο αποτέλεσμα θα θεωρήσετε το έργο ολοκληρωμένο;",
    timing: "Ποιος θα το ελέγξει και πότε το χρειάζεστε;",
    privacy: "Μην συμπεριλάβετε προσωπικά δεδομένα, αρχεία ή κωδικούς στο αίτημά σας.",
  },
  de: {
    example: "Praxisbeispiel",
    download: "Vorlage für die Projektanfrage herunterladen (.txt)",
    outline: "Was möchten Sie ändern?",
    result: "An welchem Ergebnis erkennen Sie, dass die Arbeit abgeschlossen ist?",
    timing: "Wer prüft das Ergebnis und wann benötigen Sie es?",
    privacy: "Bitte senden Sie keine vertraulichen Daten, Dateien oder Passwörter mit Ihrer Anfrage.",
  },
};

/** Build the worksheet on demand. No visitor data or tracking parameters enter the file. */
export function serviceWorksheet(service: ServiceDetail, locale: Locale, url: string) {
  const copy = exampleLabels[locale];
  const brief = projectBriefFor(service.need, locale);
  return [
    service.title + "  |  BI Solutions Group", url, "",
    copy.privacy, "",
    "1. " + copy.outline, brief?.prompt ?? service.enquiry.brief, "",
    ...(brief ? [copy.example, brief.example, ""] : []),
    "__________________________________________________", "",
    "2. " + copy.result, "__________________________________________________", "",
    "3. " + copy.timing, "__________________________________________________", "",
    service.fees.question, service.fees.answer, "",
    ...service.scopeDrivers.map(item => "[ ] " + item),
    "", service.enquiry.action, url + "#scope",
  ].join("\r\n");
}
