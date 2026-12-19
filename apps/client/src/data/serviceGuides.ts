import type { Locale } from "@/i18n/config";

type ServiceGuide = { href: string; label: Record<Locale, string> };

// Each guide answers the decision a visitor faces in this part of the catalogue.
export const serviceGuides: Record<string, ServiceGuide> = {
  "business-intelligence-semantic-modeling": {
    href: "/case-studies/risenfire-workforce-reporting",
    label: { en: "Workforce reporting at Risenfire", el: "Αναφορές διαθεσιμότητας προσωπικού στη Risenfire", de: "Kapazitätsplanung bei Risenfire" },
  },
  "ai-strategy-readiness": {
    href: "/blog/data-strategy-before-ai-better-foundations",
    label: { en: "What to check before investing in AI", el: "Τι να ελέγξετε πριν επενδύσετε στην AI", de: "Was Sie vor einer KI-Investition prüfen sollten" },
  },
  "ai-automation-consulting": {
    href: "/blog/ai-document-workflows-professional-services",
    label: { en: "How document review works with AI", el: "Πώς λειτουργεί ο έλεγχος εγγράφων με AI", de: "Dokumente mit KI prüfen" },
  },
  "generative-ai-llm-consulting": {
    href: "/blog/prompt-workflow-design-business-teams",
    label: { en: "From a prompt to a repeatable process", el: "Από ένα prompt σε επαναλήψιμη διαδικασία", de: "Vom Prompt zum festen Ablauf" },
  },
  "predictive-analytics-machine-learning": {
    href: "/blog/predictive-analytics-forecasting-mistakes",
    label: { en: "Common forecasting mistakes", el: "Συνηθισμένα λάθη στις προβλέψεις", de: "Häufige Fehler bei Prognosen" },
  },
  "ai-governance-literacy-adoption": {
    href: "/blog/ai-assistant-governance-company-policy",
    label: { en: "What an AI policy should cover", el: "Τι να συμπεριλάβετε στην πολιτική χρήσης AI", de: "Was in eine KI-Richtlinie gehört" },
  },
  "mlops-model-monitoring": {
    href: "/blog/model-monitoring-ai-workflows",
    label: { en: "What to monitor after an AI launch", el: "Τι να παρακολουθείτε μετά την έναρξη λειτουργίας ενός μοντέλου AI", de: "KI-Workflows im Betrieb prüfen" },
  },
  "ai-business-intelligence": {
    href: "/blog/kpi-dictionary-business-intelligence",
    label: { en: "How to define shared KPIs", el: "Πώς να ορίσετε κοινούς δείκτες KPI", de: "Kennzahlen einheitlich definieren" },
  },
  "data-strategy-governance": {
    href: "/blog/cloud-data-warehouse-vs-spreadsheets",
    label: { en: "When to move beyond spreadsheets", el: "Πότε αξίζει να περάσετε από το Excel σε αποθήκη δεδομένων", de: "Wann sich ein Data Warehouse lohnt" },
  },
  "website-app-development": {
    href: "/blog/internal-tools-vs-saas-build-buy",
    label: { en: "When to build a custom application", el: "Πότε αξίζει να αναπτύξετε δική σας εφαρμογή", de: "Wann sich eine eigene Anwendung lohnt" },
  },
  "content-operations-automation": {
    href: "/blog/website-web-app-development-greece-business-needs",
    label: { en: "Planning a business website or app", el: "Σχεδιασμός εταιρικής ιστοσελίδας ή εφαρμογής", de: "Eine Website oder App für Ihr Unternehmen planen" },
  },
  "data-career-enablement-mentorship": {
    href: "/blog/ai-literacy-teams-adopt-ai-without-operational-risk",
    label: { en: "How to introduce AI to your team", el: "Πώς να ξεκινήσει η ομάδα σας να χρησιμοποιεί AI", de: "KI im Team einführen" },
  },
};
