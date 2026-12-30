import type { Locale } from "@/i18n/config";
import { text } from "./engineering";

const review = text("Public review", "Δημόσια αξιολόγηση", "Öffentliche Bewertung");
const internal = text("In-house project", "Εσωτερικό έργο", "Eigenes Projekt");
const demo = text("Independent demo", "Ανεξάρτητο δείγμα", "Unabhängige Demo");

export const caseGallery: Record<string, {
  title: Record<Locale, string>;
  summary: Record<Locale, string>;
  label: Record<Locale, string>;
}> = {
  "risenfire-workforce-reporting": {
    title: text("Risenfire capacity planning", "Διαθέσιμες ώρες στη Risenfire", "Personalplanung bei Risenfire"),
    summary: text(
      "We built a report that compares each team member’s scheduled hours with their available time.",
      "Δημιουργήσαμε μια αναφορά που συγκρίνει τις προγραμματισμένες ώρες κάθε εργαζομένου με τις διαθέσιμες.",
      "Unser Bericht stellt für jedes Teammitglied die geplanten und die verfügbaren Stunden gegenüber.",
    ),
    label: text("Client project", "Έργο πελάτη", "Kundenprojekt"),
  },
  "accounting-firm-automation": {
    title: text("Accounting automation", "Αυτοματισμοί σε λογιστικό γραφείο", "Automatisierung in der Buchhaltung"),
    summary: text(
      "Read the firm’s review, then try a separate exercise with three fictional invoices.",
      "Διαβάστε την αξιολόγηση του γραφείου και δοκιμάστε μια ξεχωριστή άσκηση με τρία υποθετικά τιμολόγια.",
      "Lesen Sie die Bewertung der Kanzlei und prüfen Sie in einer separaten Übung drei fiktive Rechnungen.",
    ),
    label: review,
  },
  "survey-data-reporting": {
    title: text("Survey reporting", "Αναφορές από ερωτηματολόγια", "Auswertung von Umfragen"),
    summary: text(
      "Ioannis helped design surveys, collect responses and automate reports for tracking project progress.",
      "Ο Ιωάννης συνέβαλε στον σχεδιασμό ερωτηματολογίων, στη συλλογή απαντήσεων και στην αυτοματοποίηση αναφορών προόδου.",
      "Ioannis half bei der Umfrageplanung, organisierte die Datenerfassung und automatisierte Berichte zum Projektfortschritt.",
    ),
    label: review,
  },
  "multilingual-enquiry-journey": {
    title: text("Multilingual enquiry forms", "Πολύγλωσσες φόρμες επικοινωνίας", "Mehrsprachige Anfrageformulare"),
    summary: text(
      "We tested all 18 combinations of service and language on our enquiry form.",
      "Δοκιμάσαμε τη φόρμα επικοινωνίας μας και στους 18 συνδυασμούς υπηρεσίας και γλώσσας.",
      "Für sechs Leistungen und drei Sprachen prüften wir, ob das Anfrageformular die Auswahl übernimmt.",
    ),
    label: internal,
  },
  "ai-learning-products": {
    title: text("AI practice packs", "Πακέτα ασκήσεων AI", "Übungspakete für KI"),
    summary: text(
      "We created previews for 16 exercise packs and linked each to English and Greek PDFs.",
      "Δημιουργήσαμε προεπισκοπήσεις για 16 πακέτα ασκήσεων και συνδέσαμε καθένα με PDF στα ελληνικά και αγγλικά.",
      "Wir erstellten für 16 Übungspakete jeweils eine Vorschau und verlinkten die englischen und griechischen PDFs.",
    ),
    label: internal,
  },
  "data-analysis-mentoring": {
    title: text("Data analysis mentoring", "Καθοδήγηση στην ανάλυση δεδομένων", "Mentoring zur Datenanalyse"),
    summary: text(
      "A learner describes getting help setting up models for a study of hospital efficiency.",
      "Ένας εκπαιδευόμενος περιγράφει πώς τον βοήθησε η καθοδήγηση στη μοντελοποίηση της αποδοτικότητας νοσοκομείων.",
      "Ein Teilnehmer beschreibt, wie ihm das Mentoring beim Modellieren der Effizienz von Krankenhäusern half.",
    ),
    label: review,
  },
  "unicef-audit-compliance": {
    title: text("Audit follow-up", "Παρακολούθηση συστάσεων ελέγχου", "Nachverfolgung von Prüfempfehlungen"),
    summary: text(
      "Use sample data to compare audit ratings and see which recommendations remain open.",
      "Συγκρίνετε αποτελέσματα ελέγχων με υποθετικά δεδομένα και δείτε ποιες συστάσεις παραμένουν σε εκκρεμότητα.",
      "Vergleichen Sie anhand fiktiver Daten die Prüfergebnisse und sehen Sie, welche Empfehlungen noch offen sind.",
    ),
    label: demo,
  },
  "iaea-scientific-analysis": {
    title: text("Water sample analysis", "Ανάλυση δειγμάτων νερού", "Analyse von Wasserproben"),
    summary: text(
      "Compare isotope concentrations, temperature and pH across regions and dates using sample laboratory measurements.",
      "Συγκρίνετε συγκεντρώσεις ισοτόπων, θερμοκρασία και pH ανά περιοχή και ημερομηνία με ενδεικτικές εργαστηριακές μετρήσεις.",
      "Vergleichen Sie anhand exemplarischer Laborwerte Isotopenkonzentrationen, Temperatur und pH-Wert nach Region und Datum.",
    ),
    label: demo,
  },
  "ifc-talent-strategy": {
    title: text("Recruitment analysis", "Ανάλυση προσλήψεων", "Analyse von Bewerbungen"),
    summary: text(
      "Explore hiring stages with fictional applications, then inspect one candidate’s interview and assessment details.",
      "Εξετάστε υποθετικές αιτήσεις ανά στάδιο πρόσληψης και δείτε τα στοιχεία συνέντευξης και αξιολόγησης ενός υποψηφίου.",
      "Vergleichen Sie die Auswahlstufen anhand fiktiver Bewerbungen und prüfen Sie anschließend Gesprächsdetails und Bewertungen.",
    ),
    label: demo,
  },
};
