import type { Slug } from "./index";
import type { Locale } from "@/i18n/config";

export const workflows: Record<Slug, Record<Locale, [string, string, string, string]>> = {
  "climate-evidence-engine": {
    en: ["PDF reports", "Layout & OCR", "Hybrid retrieval", "Evidence packets"],
    el: ["Εκθέσεις PDF", "Διάταξη και OCR", "Υβριδική αναζήτηση", "Σύνολα τεκμηρίων"],
    de: ["PDF-Berichte", "Layout und OCR", "Hybride Suche", "Belegsammlungen"],
  },
  "ai-early-warning-systems": {
    en: ["Weather data", "3 hazard models", "Error analysis", "Risk estimates"],
    el: ["Δεδομένα καιρού", "3 μοντέλα κινδύνου", "Ανάλυση σφαλμάτων", "Εκτιμήσεις κινδύνου"],
    de: ["Wetterdaten", "3 Gefahrenmodelle", "Fehleranalyse", "Risikoschätzungen"],
  },
  "quantus-ai-research": {
    en: ["Ticker & prices", "Risk simulation", "LLM output checks", "Research report"],
    el: ["Σύμβολο και τιμές", "Προσομοίωση κινδύνου", "Έλεγχος σχολίων AI", "Έκθεση ανάλυσης"],
    de: ["Kürzel und Kurse", "Risikosimulation", "KI-Text prüfen", "Analysebericht"],
  },
  "mathimatikos": {
    en: ["Equation photo", "Review OCR text", "Gemini solver", "Solution steps"],
    el: ["Φωτογραφία άσκησης", "Έλεγχος OCR", "Επίλυση με Gemini", "Βήματα λύσης"],
    de: ["Foto der Gleichung", "OCR-Text prüfen", "Mit Gemini lösen", "Lösungsschritte"],
  },
  "humanitarian-intelligence": {
    en: ["Public indicators", "Normalization", "Missing data flags", "Exposure index"],
    el: ["Δημόσιοι δείκτες", "Κανονικοποίηση", "Επισήμανση κενών", "Δείκτης έκθεσης"],
    de: ["Öffentliche Daten", "Normierung", "Lücken markieren", "Expositionsindex"],
  },
  "betterprompt": {
    en: ["Draft prompt", "Intent analysis", "Model selection", "Revised prompt"],
    el: ["Αρχική οδηγία", "Ανάλυση πρόθεσης", "Επιλογή μοντέλου", "Νέα διατύπωση"],
    de: ["Prompt-Entwurf", "Absicht erkennen", "Modellauswahl", "Neuer Prompt"],
  },
  "power-bi-ai-assistant": {
    en: ["TMDL export", "Schema parsing", "Relationship checks", "Model warnings"],
    el: ["Εξαγωγή TMDL", "Ανάλυση σχήματος", "Έλεγχος σχέσεων", "Προειδοποιήσεις"],
    de: ["TMDL-Export", "Schema auslesen", "Beziehungen prüfen", "Modellwarnungen"],
  },
  "opendoor-telemetry": {
    en: ["SEC & Redfin", "PostgreSQL tables", "SQL comparisons", "Market snapshot"],
    el: ["SEC και Redfin", "Πίνακες PostgreSQL", "Συγκρίσεις SQL", "Εικόνα αγοράς"],
    de: ["SEC und Redfin", "PostgreSQL-Tabellen", "SQL-Vergleiche", "Marktüberblick"],
  },
  "subscription-bizops-dashboard": {
    en: ["Simulated usage", "GPU cost allocation", "Cost reconciliation", "Margin analysis"],
    el: ["Προσομοίωση χρήσης", "Κατανομή κόστους GPU", "Συμφωνία κόστους", "Ανάλυση περιθωρίου"],
    de: ["Simulierte Nutzung", "GPU-Kosten zuordnen", "Kostenabgleich", "Margenanalyse"],
  },
  "risenfire-workforce-reporting": {
    en: ["Dataverse records", "Power BI model", "Scheduled refresh", "Staff availability"],
    el: ["Εγγραφές Dataverse", "Μοντέλο Power BI", "Τακτική ανανέωση", "Διαθέσιμες ώρες"],
    de: ["Dataverse-Daten", "Power-BI-Modell", "Geplantes Update", "Freie Stunden"],
  },
};
