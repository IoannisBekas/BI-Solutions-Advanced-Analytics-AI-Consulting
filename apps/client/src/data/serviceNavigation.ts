import { ArrowUpRight, BarChart3, Bot, Database, Files, Globe, GraduationCap } from "lucide-react";
import type { Locale } from "@/i18n/config";

const serviceLinks = [
  {
    name: "All services",
    href: "/services",
    description: "See every capability on one page.",
    icon: ArrowUpRight,
  },
  {
    name: "Business Intelligence & Power BI",
    href: "/services/power-bi-consulting",
    description: "Bring sales, costs and performance into one set of reports.",
    icon: BarChart3,
  },
  {
    name: "AI Consulting & Automation",
    href: "/services/ai-automation",
    description: "Automate repetitive tasks and flag exceptions for review.",
    icon: Bot,
  },
  {
    name: "Data Strategy & Cloud",
    href: "/services#data-strategy-governance",
    description: "Connect your data sources and control who can use them.",
    icon: Database,
  },
  {
    name: "Web & Search Visibility",
    href: "/services#website-app-development",
    description: "Build websites and apps that people can find and use.",
    icon: Globe,
  },
  {
    name: "Content Operations & Digital Products",
    href: "/services#content-operations-automation",
    description: "Turn existing material into courses, guides and campaigns.",
    icon: Files,
  },
  {
    name: "Enablement & Mentorship",
    href: "/services#data-career-enablement-mentorship",
    description: "Learn new skills through team workshops or one-to-one coaching.",
    icon: GraduationCap,
  },
] as const;

const serviceLinkCopy: Record<
  Locale,
  ReadonlyArray<{ name: string; description: string }>
> = {
  en: serviceLinks,
  el: [
    { name: "Όλες οι υπηρεσίες", description: "Δείτε όλες τις δυνατότητες σε μία σελίδα." },
    { name: "Business Intelligence & Power BI", description: "Δείτε πωλήσεις, κόστος και απόδοση σε κοινές αναφορές." },
    { name: "Συμβουλευτική AI & αυτοματοποίηση", description: "Αυτοματοποιήστε εργασίες και ελέγξτε μόνο τις εξαιρέσεις." },
    { name: "Στρατηγική δεδομένων & cloud", description: "Συνδέστε τις πηγές δεδομένων και ορίστε ποιος έχει πρόσβαση." },
    { name: "Ιστοσελίδες και SEO", description: "Δημιουργήστε ιστοσελίδες και εφαρμογές που βρίσκουν εύκολα οι πελάτες σας." },
    { name: "Περιεχόμενο και ψηφιακά προϊόντα", description: "Αξιοποιήστε το υλικό σας σε μαθήματα, οδηγούς και καμπάνιες." },
    { name: "Εκπαίδευση & mentoring", description: "Αναπτύξτε δεξιότητες με ομαδικά εργαστήρια ή ατομική καθοδήγηση." },
  ],
  de: [
    { name: "Alle Leistungen", description: "Alle Kompetenzen auf einer Seite ansehen." },
    { name: "Business Intelligence & Power BI", description: "Behalten Sie Umsatz, Kosten und Leistung in gemeinsamen Berichten im Blick." },
    { name: "KI-Beratung & Automatisierung", description: "Automatisieren Sie Routineaufgaben und prüfen Sie gezielt Ausnahmen." },
    { name: "Datenstrategie & Cloud", description: "Verbinden Sie Datenquellen und regeln Sie den Zugriff." },
    { name: "Web & Suchsichtbarkeit", description: "Entwickeln Sie Websites und Apps, die Kunden leicht finden und nutzen." },
    { name: "Content Operations & digitale Produkte", description: "Erstellen Sie Kurse, Leitfäden und Kampagnen aus vorhandenen Inhalten." },
    { name: "Schulungen & Mentoring", description: "Vertiefen Sie Ihr Wissen in Teamworkshops oder im Einzelcoaching." },
  ],
};

/** The first entry opens the catalogue. The remaining six are peer services. */
export function servicesForLocale(locale: Locale) {
  return serviceLinks.map((item, index) => ({
    ...item,
    ...serviceLinkCopy[locale][index],
  }));
}
