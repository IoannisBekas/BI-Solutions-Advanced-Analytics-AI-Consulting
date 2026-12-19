import type { Locale } from "@/i18n/config";
import { portfolioProjects, type PortfolioCopy, type PortfolioProject } from "./portfolio";

// Describe the interface in search results, including the scope of demos and concepts.
const topics: Record<string, [string, string, string]> = {
  "e-synergo": ["Therapy centre website", "Ιστοσελίδα κέντρου θεραπειών", "Website für ein Therapiezentrum"],
  "stavros-flamouridis": ["Psychology practice website", "Ιστοσελίδα ψυχολόγου", "Website einer Psychologiepraxis"],
  "boutique-pilates-wellness": ["Class booking website", "Ιστοσελίδα κρατήσεων μαθημάτων", "Website für Kursbuchungen"],
  "dental-clinic": ["Dental practice website", "Ιστοσελίδα οδοντιατρείου", "Website für eine Zahnarztpraxis"],
  "patty-gang": ["Burger menu and WhatsApp orders", "Μενού και παραγγελίες μέσω WhatsApp", "Speisekarte und WhatsApp-Bestellungen"],
  "kids-from-the-block": ["Piraeus café website", "Ιστοσελίδα καφέ στον Πειραιά", "Café-Website in Piräus"],
  "meat-the-block": ["Butcher and grill website", "Ιστοσελίδα κρεοπωλείου και ψητοπωλείου", "Website für Metzgerei und Grill"],
  "kalamaki-club": ["Mobile restaurant menu", "Μενού ψητοπωλείου για κινητά", "Mobile Speisekarte"],
  "bubbletale": ["Illustrated bubble tea website", "Εικονογραφημένη ιστοσελίδα για bubble tea", "Illustrierte Bubble-Tea-Website"],
  "bark-n-groom": ["Pet grooming website", "Ιστοσελίδα περιποίησης κατοικιδίων", "Website für Tierpflege"],
  "blade-and-comb": ["Barber booking website", "Ιστοσελίδα κρατήσεων για κουρείο", "Website für Friseurtermine"],
  "real-estate-dubai": ["Property search demo", "Δείγμα αναζήτησης ακινήτων", "Immobiliensuche als Demo"],
  "kalokairi-boutique-residence": ["Direct booking website", "Ιστοσελίδα απευθείας κρατήσεων", "Website für Direktbuchungen"],
  "studios-kalliopi": ["Accommodation website", "Ιστοσελίδα καταλύματος", "Website für Ferienwohnungen"],
  "summer-sail": ["Bilingual yacht charter website", "Δίγλωσση ιστοσελίδα ναύλωσης σκαφών", "Zweisprachige Website für Yachtcharter"],
  "gnv-hellas": ["Multilingual B2B website", "Πολύγλωσση εταιρική ιστοσελίδα", "Mehrsprachige B2B-Website"],
  "accounting-website-template": ["Multilingual demo", "Πολύγλωσσο δείγμα για λογιστές", "Mehrsprachige Demo für Buchhaltung"],
  "margin-apparel": ["Fashion ecommerce concept", "Σχεδιαστική πρόταση e-shop μόδας", "Konzept für einen Mode-Onlineshop"],
  "vanta-motors": ["Used car inventory", "Κατάλογος μεταχειρισμένων", "Gebrauchtwagenkatalog"],
  "niki-gigourtaki-coaching": ["Online coaching website", "Ιστοσελίδα online coaching", "Website für Online-Coaching"],
  "return-lab": ["Interactive finance courses", "Διαδραστικά μαθήματα χρηματοοικονομικών", "Interaktive Finanzkurse"],
  "everywatch-market-dashboard": ["Watch market simulation", "Προσομοίωση αγοράς ρολογιών", "Simulation des Uhrenmarkts"],
  "opendoor-telemetry": ["Real estate analytics", "Ανάλυση αγοράς ακινήτων", "Immobilienmarktanalyse"],
  "subscription-bizops-dashboard": ["SaaS retention demo", "Ανάλυση διατήρησης συνδρομητών", "Demo zur Kundenbindung bei SaaS"],
  "paroli-direct-ordering": ["Restaurant ordering website", "Ιστοσελίδα παραγγελιών εστιατορίου", "Bestellwebsite für Restaurants"],
};

export function projectTopic(project: PortfolioProject, locale: Locale) {
  return topics[project.slug]?.[{ en: 0, el: 1, de: 2 }[locale]];
}

const dashboardGuide = {
  href: "/blog/dashboard-requirements-before-power-bi-build",
  en: "Define your dashboard requirements",
  el: "Ορίστε τις απαιτήσεις του dashboard",
  de: "Anforderungen an Ihr Dashboard festlegen",
};

type Guide = PortfolioCopy & { href: string };
export const caseStudyGuides: Record<string, Guide> = {
  "risenfire-workforce-reporting": dashboardGuide,
  "unicef-audit-compliance": {
    href: "/blog/data-governance-gdpr-scale-analytics-control",
    en: "Plan access and ownership for reporting data",
    el: "Ορίστε δικαιώματα πρόσβασης και υπευθύνους για τα δεδομένα των αναφορών",
    de: "Zugriff und Zuständigkeit für Berichtsdaten regeln",
  },
  "iaea-scientific-analysis": {
    href: "/blog/data-quality-checklist-analytics-projects",
    en: "Check data quality before combining measurements",
    el: "Ελέγξτε την ποιότητα των δεδομένων πριν συνδυάσετε μετρήσεις",
    de: "Datenqualität vor dem Zusammenführen von Messwerten prüfen",
  },
  "ifc-talent-strategy": {
    href: "/blog/analytics-roadmap-first-90-days",
    en: "Plan the first 90 days of an analytics project",
    el: "Οργανώστε τις πρώτες 90 ημέρες ενός έργου ανάλυσης δεδομένων",
    de: "Die ersten 90 Tage eines Analyseprojekts planen",
  },
};

const projectPaths = {
  "web-app": {
    service: "/services/web-development-seo",
    guide: {
      href: "/blog/website-web-app-development-greece-business-needs",
      en: "Choose a website or a web app",
      el: "Ιστοσελίδα ή εφαρμογή για την επιχείρησή σας;",
      de: "Website oder Webanwendung wählen",
    },
  },
  "business-intelligence": {
    service: "/services/power-bi-consulting",
    guide: dashboardGuide,
  },
  "data-strategy": {
    service: "/services/data-strategy-cloud",
    guide: {
      href: "/blog/cloud-data-warehouse-vs-spreadsheets",
      en: "When to move reporting from spreadsheets to a data warehouse",
      el: "Πότε να μεταφέρετε τις αναφορές από φύλλα υπολογισμού σε αποθήκη δεδομένων",
      de: "Wann sich der Wechsel von Tabellen zum Data Warehouse lohnt",
    },
  },
  "content-operations": {
    service: "/services/content-operations-digital-products",
    guide: {
      href: "/blog/prompt-workflow-design-business-teams",
      en: "Set review rules for AI-assisted drafts",
      el: "Ορίστε κανόνες ελέγχου για προσχέδια που δημιουργούνται με AI",
      de: "Prüfregeln für KI-gestützte Entwürfe festlegen",
    },
  },
} as const;

export function projectEnquiry(project: PortfolioProject) {
  const need = project.slug === "return-lab" ? "content-operations"
    : project.slug === "opendoor-telemetry" ? "data-strategy"
    : project.category === "web-apps-dashboards" ? "business-intelligence"
    : "web-app";
  return {
    need,
    ...projectPaths[need],
    href: `/start-a-project?need=${need}&source=projects&context=${project.slug}`,
  };
}

// Rotate within each category so later projects also receive detail-page links.
export function relatedProjects(project: PortfolioProject) {
  const group = portfolioProjects.filter((item) => item.category === project.category);
  const index = group.findIndex((item) => item.slug === project.slug);
  return [...group.slice(index + 1), ...group.slice(0, index)].slice(0, 3);
}
