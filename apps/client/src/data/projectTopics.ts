import type { Locale } from "@/i18n/config";
import type { PortfolioProject } from "./portfolio";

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

export function projectEnquiry(project: PortfolioProject) {
  const dashboard = project.category === "web-apps-dashboards" && project.slug !== "return-lab";
  const need = dashboard ? "business-intelligence" : "web-app";
  return {
    need,
    service: dashboard ? "/services/power-bi-consulting" : "/services#website-app-development",
    guide: dashboard ? "/blog/dashboard-requirements-before-power-bi-build" : "/blog/website-web-app-development-greece-business-needs",
    href: `/start-a-project?need=${need}&source=projects&context=${project.slug}`,
  };
}
