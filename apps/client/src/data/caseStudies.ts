import iaeaDashboard from "@/assets/dashboards/iaea_dashboard.webp";
import ifcDashboard from "@/assets/dashboards/ifc_dashboard.webp";
import unicefDashboard from "@/assets/dashboards/unicef_dashboard.webp";
import { LOCALES, type Locale } from "@/i18n/config";

export interface CaseStudySnapshotItem {
  label: string;
  value: string;
}

interface CaseStudyCopy {
  title: string;
  cardTitle: string;
  seoTitle: string;
  seoDescription: string;
  relationship: string;
  relationshipNote: string;
  summary: string;
  introduction?: string;
  challenge: string;
  image: string;
  imageAlt: string;
  snapshot: CaseStudySnapshotItem[];
  constraints: string[];
  approach: string[];
  delivered: string[];
  outcomes: string[];
  evidenceLabel: string;
  evidenceCtaLabel?: string;
  evidenceDescription: string;
  relatedService: {
    label: string;
    href: string;
  };
}

export interface CaseStudy extends CaseStudyCopy {
  slug: string;
  imageWidth: number;
  imageHeight: number;
  evidenceSource?: "github" | "linkedin";
  evidenceHref: string;
  dashboardHref?: string;
  client?: string;
  translatedLocales?: readonly Locale[];
  translations?: Record<Exclude<Locale, "en">, CaseStudyCopy>;
}

const risenfireTranslations: Record<Exclude<Locale, "en">, CaseStudyCopy> = {
  el: {
    title: "Φόρτος εργασίας και διαθεσιμότητα προσωπικού στο Power BI για τη Risenfire",
    cardTitle: "Αναφορές προσωπικού για τη Risenfire",
    seoTitle: "Αναφορές προσωπικού με Power BI για τη Risenfire στον Καναδά",
    seoDescription: "Η BI Solutions Group συνέδεσε το Dataverse με το Power BI για τη Risenfire στο Οντάριο του Καναδά, με αναφορές για τη διαθεσιμότητα προσωπικού και τον φόρτο ανά έργο.",
    relationship: "Έργο πελάτη · Risenfire, Καναδάς",
    relationshipNote: "Η Risenfire δραστηριοποιείται στην πυροπροστασία και την πυρόσβεση στο Orangeville του Οντάριο. Η μελέτη βασίζεται αποκλειστικά στη δημόσια ανάρτηση του ιδρυτή της BI Solutions Group. Το διάγραμμα απεικονίζει τη ροή δεδομένων. Το dashboard και τα δεδομένα του πελάτη παραμένουν ιδιωτικά.",
    summary: "Ποιοι εργαζόμενοι έχουν διαθέσιμες ώρες και σε ποια έργα έχουν ήδη αναλάβει εργασίες; Για τη Risenfire στον Καναδά, η BI Solutions Group συνέδεσε το Microsoft Dataverse με το Power BI ώστε η ομάδα να βλέπει τα δύο στοιχεία στην ίδια αναφορά.",
    challenge: "Η Risenfire χρειαζόταν να συγκρίνει τις ώρες που είχαν ήδη κατανεμηθεί με τις διαθέσιμες ώρες κάθε εργαζομένου. Στόχος ήταν να αντικαταστήσει τη χειροκίνητη παρακολούθηση με μια αναφορά που ανανεώνεται αυτόματα σε τακτά διαστήματα.",
    image: "/assets/case-studies/risenfire-workflow-el.svg",
    imageAlt: "Διάγραμμα της ροής από το Dataverse στο σημασιολογικό μοντέλο του Power BI και στις αναφορές προσωπικού της Risenfire",
    snapshot: [
      { label: "Πελάτης", value: "Risenfire · Orangeville, Οντάριο, Καναδάς" },
      { label: "Κλάδος", value: "Πυροπροστασία και πυρόσβεση" },
      { label: "Πλατφόρμα", value: "Power BI Service και Dataverse" },
      { label: "Αντικείμενο", value: "Διαθεσιμότητα προσωπικού και φόρτος ανά έργο" },
    ],
    constraints: [
      "Να φαίνονται μαζί οι διαθέσιμες ώρες, οι προγραμματισμένες εργασίες και ο φόρτος ανά έργο.",
      "Να μπορεί η ομάδα να ελέγχει την πηγή των δεδομένων και την κατάσταση της ανανέωσης.",
      "Να μπορεί η διοίκηση να συμβουλεύεται την αναφορά και από κινητό.",
    ],
    approach: [
      "Σχεδιάσαμε το σημασιολογικό μοντέλο του Power BI και το συνδέσαμε με το Microsoft Dataverse, γνωστό παλαιότερα ως Common Data Service.",
      "Ελέγξαμε τα δεδομένα, ρυθμίσαμε την προγραμματισμένη ανανέωση και εξετάσαμε τη διαδρομή των δεδομένων στο Power BI Service.",
      "Συνδυάσαμε τις αναθέσεις, τις διαθέσιμες ώρες και τις εκκρεμείς εργασίες με τα στοιχεία κάθε έργου.",
    ],
    delivered: [
      "Dashboard στο Power BI για τον φόρτο εργασίας και τη διαθεσιμότητα του προσωπικού.",
      "Σημασιολογικό μοντέλο με σύνδεση στο Dataverse και προγραμματισμένη ανανέωση.",
      "Αναφορές ανά έργο σχεδιασμένες για τη διοίκηση και για χρήση από κινητό.",
    ],
    outcomes: [
      "Η ομάδα μπορεί να συγκρίνει τις ώρες που έχουν ανατεθεί σε κάθε εργαζόμενο με τις ώρες που παραμένουν διαθέσιμες.",
      "Η ανάλυση ανά έργο δείχνει ποιες εργασίες έχουν προγραμματιστεί και πόση δουλειά απομένει.",
      "Η ένδειξη ανανέωσης επιτρέπει στους χρήστες να ελέγχουν αν τα στοιχεία είναι ενημερωμένα.",
    ],
    evidenceLabel: "Διαβάστε την ανάρτηση στο LinkedIn",
    evidenceCtaLabel: "Το έργο στο LinkedIn",
    evidenceDescription: "Ο Ιωάννης Μπέκας, ιδρυτής της BI Solutions Group, περιγράφει την υλοποίηση από την πλευρά του συμβούλου. Η ανάρτηση δεν αποτελεί ανεξάρτητη αξιολόγηση του έργου.",
    relatedService: { label: "Συμβουλευτική Power BI", href: "/services/power-bi-consulting" },
  },
  de: {
    title: "Personalplanung und Auslastung mit Power BI bei Risenfire",
    cardTitle: "Personalplanung bei Risenfire",
    seoTitle: "Power BI für die Personalplanung bei Risenfire in Kanada",
    seoDescription: "BI Solutions Group verknüpfte Dataverse und Power BI für Risenfire in Ontario, Kanada. Ein Dashboard zeigt freie Stunden und die Auslastung je Projekt.",
    relationship: "Kundenprojekt · Risenfire, Kanada",
    relationshipNote: "Risenfire ist ein Unternehmen für Brandschutz und Brandbekämpfung in Orangeville, Ontario. Die Fallstudie stützt sich ausschließlich auf den öffentlichen LinkedIn-Beitrag des Gründers der BI Solutions Group. Die Grafik zeigt den Datenfluss. Das Kundendashboard und die zugrunde liegenden Daten bleiben vertraulich.",
    summary: "Wer hat noch freie Kapazitäten und welche Projekte binden bereits Arbeitszeit? BI Solutions Group hat Microsoft Dataverse für das kanadische Unternehmen Risenfire mit Power BI verbunden. So lassen sich beide Fragen in einem Bericht beantworten.",
    challenge: "Risenfire wollte die bereits verplanten Stunden mit den freien Kapazitäten der einzelnen Mitarbeitenden abgleichen. Ein regelmäßig aktualisierter Bericht sollte die manuelle Erfassung der Auslastung ablösen.",
    image: "/assets/case-studies/risenfire-workflow-de.svg",
    imageAlt: "Datenfluss von Dataverse über ein semantisches Power-BI-Modell bis zum Personalbericht für Risenfire",
    snapshot: [
      { label: "Kunde", value: "Risenfire · Orangeville, Ontario, Kanada" },
      { label: "Branche", value: "Brandschutz und Brandbekämpfung" },
      { label: "Plattform", value: "Power BI Service und Dataverse" },
      { label: "Schwerpunkt", value: "Verfügbarkeit der Mitarbeitenden und Auslastung je Projekt" },
    ],
    constraints: [
      "Freie Stunden, geplante Einsätze und die Auslastung je Projekt in einer Ansicht zusammenführen.",
      "Die Datenquelle und den Aktualisierungsstatus nachvollziehbar machen.",
      "Den Bericht für die Geschäftsleitung auch auf mobilen Geräten gut lesbar gestalten.",
    ],
    approach: [
      "Wir entwickelten ein semantisches Modell in Power BI und banden Microsoft Dataverse, früher Common Data Service, als Datenquelle an.",
      "Wir prüften die Daten, richteten die geplante Aktualisierung ein und kontrollierten die Datenherkunft im Power BI Service.",
      "Wir verknüpften die zugewiesenen Stunden, freie Kapazitäten und den verbleibenden Aufwand mit den jeweiligen Projekten.",
    ],
    delivered: [
      "Ein Power-BI-Dashboard für Auslastung und Personalverfügbarkeit.",
      "Ein semantisches Modell mit Dataverse-Anbindung und geplanter Aktualisierung.",
      "Berichte zu Kapazitäten und Projekten für die Geschäftsleitung, auch für die mobile Nutzung konzipiert.",
    ],
    outcomes: [
      "Das Team kann für jede Person die verplanten und noch verfügbaren Stunden vergleichen.",
      "Die Projektansicht zeigt die geplanten Einsätze und den verbleibenden Arbeitsaufwand.",
      "Am Aktualisierungsstatus können die Nutzerinnen und Nutzer ablesen, ob die Daten aktuell sind.",
    ],
    evidenceLabel: "Beitrag auf LinkedIn lesen",
    evidenceCtaLabel: "Projekt auf LinkedIn",
    evidenceDescription: "Ioannis Bekas, Gründer der BI Solutions Group, beschreibt die Umsetzung aus Sicht der Beratung. Eine unabhängige Bewertung liegt dem Beitrag nicht zugrunde.",
    relatedService: { label: "Power-BI-Beratung", href: "/services/power-bi-consulting" },
  },
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "risenfire-workforce-reporting",
    client: "Risenfire",
    title: "Power BI workforce and capacity reporting for Risenfire",
    cardTitle: "Risenfire workforce & capacity reporting",
    seoTitle: "Power BI workforce reporting for Risenfire in Canada",
    seoDescription: "BI Solutions Group connected Microsoft Dataverse to Power BI for Risenfire in Ontario, Canada, to show staff availability and workload by project.",
    relationship: "Client project · Public delivery account",
    relationshipNote: "Risenfire is a fire safety and suppression company in Orangeville, Ontario, Canada. This case study is based solely on the public LinkedIn post by the founder of BI Solutions Group. The illustration shows the workflow. The client dashboard and underlying data remain private.",
    summary: "A Power BI workload and availability dashboard connecting operational data from Common Data Service / Dataverse to a centralized reporting layer for team capacity, scheduled work, and project workload.",
    introduction: "Who has hours available, and which projects are taking up the rest of the team’s time? BI Solutions Group connected Microsoft Dataverse to Power BI for Risenfire in Canada so the team could answer both questions in one report.",
    challenge: "Risenfire needed to compare each worker’s assigned hours with their remaining availability and see which projects accounted for the workload. The aim was to replace manual tracking with regularly refreshed reports.",
    image: "/assets/case-studies/risenfire-workflow.svg",
    imageWidth: 1200,
    imageHeight: 675,
    imageAlt: "Workflow illustration of Dataverse operational data feeding a Power BI semantic model and workforce reporting for Risenfire; not a dashboard screenshot",
    snapshot: [
      { label: "Client", value: "Risenfire · Orangeville, Ontario, Canada" },
      { label: "Sector context", value: "Fire safety and suppression" },
      { label: "Platform", value: "Power BI Service and Dataverse" },
      { label: "Reporting focus", value: "Worker availability and project capacity" },
    ],
    constraints: [
      "Bring availability, scheduled work, and project workload into one reporting view.",
      "Keep operational reporting connected to its data source and refresh status.",
      "Make the reporting usable for executive review and mobile access.",
    ],
    approach: [
      "We designed a Power BI semantic model and connected it to Microsoft Dataverse, formerly known as Common Data Service.",
      "We validated the data, configured scheduled refresh and reviewed data lineage in Power BI Service.",
      "We linked assigned hours, availability and remaining work to the corresponding projects.",
    ],
    delivered: [
      "A Power BI dashboard showing staff workload and availability.",
      "Dataverse connectivity, a semantic model, and scheduled refresh configuration.",
      "Capacity and project reports designed for executive review and mobile access.",
    ],
    outcomes: [
      "The team can compare assigned and available hours for each worker.",
      "The project view shows scheduled work and how much work remains.",
      "The refresh status lets users check whether the figures are up to date.",
    ],
    evidenceLabel: "Read the post on LinkedIn",
    evidenceSource: "linkedin",
    evidenceCtaLabel: "Project on LinkedIn",
    evidenceHref: "https://www.linkedin.com/posts/ioannisbekas_heres-what-we-managed-to-do-with-dave-parfitt-activity-7482097945606062080-MgQz",
    evidenceDescription: "Ioannis Bekas, founder of BI Solutions Group, describes the implementation from the consultant’s perspective. The post is a first-party account of the work.",
    translatedLocales: LOCALES,
    translations: risenfireTranslations,
    relatedService: { label: "Power BI consulting", href: "/services/power-bi-consulting" },
  },
  {
    slug: "unicef-audit-compliance",
    title: "A clearer way to explore country-office audit risk and implementation",
    cardTitle: "UNICEF-style audit compliance dashboard",
    seoTitle: "Audit Compliance Power BI Case Study",
    seoDescription:
      "An independent Power BI analysis showing how audit ratings, risks, expenditure, and recommendation progress fit into one reporting flow.",
    relationship: "Independent portfolio analysis",
    relationshipNote:
      "This demonstration was created independently with mock data. It was not commissioned by, affiliated with, or endorsed by UNICEF.",
    summary:
      "A four-page Power BI demonstration that brings audit ratings, country risk, expenditure, and recommendation implementation into one navigable reporting experience.",
    challenge:
      "Country-office audit reporting spans several audiences and questions: where risk is concentrated, how audit ratings vary, and whether recommendations are being implemented. The portfolio brief was to make those questions explorable without losing the detail behind each office.",
    image: unicefDashboard,
    imageWidth: 1024,
    imageHeight: 569,
    imageAlt:
      "Independent Power BI demonstration of a country-office audit compliance dashboard",
    snapshot: [
      { label: "Sector context", value: "International development and audit" },
      { label: "Role", value: "Independent dashboard design and development" },
      { label: "Format", value: "Four-page interactive Power BI report" },
      { label: "Data", value: "Synthetic demonstration dataset" },
    ],
    constraints: [
      "Separate high-level oversight from the detail required to investigate one office.",
      "Represent audit ratings, expenditure, geography, and implementation status in a coherent flow.",
      "Use synthetic data while preserving a realistic reporting structure.",
    ],
    approach: [
      "Started with the decisions each audience would need to make, then separated overview, risk, and implementation views.",
      "Used consistent year, status, and observation-group filters so questions can carry across report pages.",
      "Connected map views with detailed tables to keep geographic patterns traceable to underlying records.",
    ],
    delivered: [
      "An executive landing page with audit-result summaries and a global office map.",
      "An audit overview with rating, expenditure, status, and country-level detail.",
      "A geographic risk map aligned with the same filter context.",
      "An implementation tracker for recommendations made, completed, and outstanding.",
    ],
    outcomes: [
      "A single demonstration flow for moving from portfolio-level audit status to country-office detail.",
      "Clear separation between audit outcomes, mapped risk, and recommendation follow-through.",
      "A reusable example of how Power BI can support governance and compliance reporting.",
    ],
    evidenceLabel: "View the project notes on GitHub",
    evidenceHref:
      "https://github.com/IoannisBekas/PowerBI-Dashboards/blob/main/UNICEF%20OIAI%20Country-Office%20Audit%20Reports.md",
    dashboardHref:
      "https://app.powerbi.com/view?r=eyJrIjoiMjI5NDc0MzItZjFjOC00YTBjLWI2ZDMtMzZjOGEzNWUzNDQ1IiwidCI6IjkyZTRkODIxLTQ0ZGYtNGFkYS04MGI1LWQyZjFkYzliMWZlNSIsImMiOjl9",
    evidenceDescription:
      "The public project notes document the report pages, filters, mock-data status, and interactive demonstration.",
    relatedService: {
      label: "Business Intelligence & Power BI",
      href: "/services#business-intelligence-semantic-modeling",
    },
  },
  {
    slug: "iaea-scientific-analysis",
    title: "Global laboratory measurements made comparable across place and time",
    cardTitle: "IAEA-style scientific analysis dashboard",
    seoTitle: "Scientific Analysis Power BI Case Study",
    seoDescription:
      "An independent Power BI portfolio analysis showing a global water laboratory monitoring experience across regions, dates, water types, and isotope measures.",
    relationship: "Independent portfolio analysis",
    relationshipNote:
      "This demonstration was created independently with representative laboratory data. It was not commissioned by, affiliated with, or endorsed by the IAEA.",
    summary:
      "An interactive monitoring concept for comparing isotope concentration, temperature, pH, and measurement context across laboratories, regions, and time periods.",
    challenge:
      "Scientific monitoring data becomes difficult to compare when laboratories, geographies, dates, water types, and measurement dimensions all need to remain visible. The portfolio brief was to create a compact view that supports both global scanning and specific comparisons.",
    image: iaeaDashboard,
    imageWidth: 1024,
    imageHeight: 544,
    imageAlt:
      "Independent Power BI demonstration of a global water laboratory analysis dashboard",
    snapshot: [
      { label: "Sector context", value: "Scientific and environmental monitoring" },
      { label: "Role", value: "Independent dashboard design and development" },
      { label: "Format", value: "Interactive Power BI monitoring view" },
      { label: "Data", value: "Representative demonstration measurements" },
    ],
    constraints: [
      "Preserve the context of region, country, date, water type, isotope, and measurement accuracy.",
      "Make time-series behavior readable without hiding the current pH and temperature context.",
      "Fit a broad monitoring workflow into one focused analytical interface.",
    ],
    approach: [
      "Organized the interface around comparison dimensions that a scientific user would repeatedly change.",
      "Paired filterable time-series charts with current summary measures for faster orientation.",
      "Kept region and country selection explicit so global patterns remain connected to local observations.",
    ],
    delivered: [
      "Region and country filters spanning Africa, the Americas, Asia, and Europe.",
      "Date, water-type, isotope-type, and measurement-accuracy controls.",
      "Time-series views for isotope concentration and temperature.",
      "A current average pH indicator and an integrated feedback entry point.",
    ],
    outcomes: [
      "A coherent demonstration of global-to-local laboratory monitoring in Power BI.",
      "Comparable views across location, time, water type, and measurement context.",
      "A reusable reporting pattern for environmental, scientific, and quality-control datasets.",
    ],
    evidenceLabel: "View the project notes on GitHub",
    evidenceHref:
      "https://github.com/IoannisBekas/PowerBI-Dashboards/blob/main/IAEA%20-%20Global%20Water%20Analysis%20Laboratory%20Network.md",
    dashboardHref:
      "https://app.powerbi.com/view?r=eyJrIjoiMzQ0ODJiOWMtNmZlMS00ZGY3LWFmYjktNDQ0MWU4M2FjOTNhIiwidCI6IjkyZTRkODIxLTQ0ZGYtNGFkYS04MGI1LWQyZjFkYzliMWZlNSIsImMiOjl9",
    evidenceDescription:
      "The public project notes document the filters, measurements, representative-data status, and interactive demonstration.",
    relatedService: {
      label: "Business Intelligence & Power BI",
      href: "/services#business-intelligence-semantic-modeling",
    },
  },
  {
    slug: "ifc-talent-strategy",
    title: "Recruitment data connected from application funnel to candidate detail",
    cardTitle: "IFC-style talent analytics dashboard",
    seoTitle: "Talent Analytics Power BI Case Study",
    seoDescription:
      "An independent Power BI analysis showing how recruitment activity, funnel stages, sources, and applicant detail work together.",
    relationship: "Independent portfolio analysis",
    relationshipNote:
      "This demonstration was created independently with fully synthetic data. It was not commissioned by, affiliated with, or endorsed by IFC or the World Bank Group.",
    summary:
      "A two-page Power BI demonstration connecting global recruitment activity and funnel analysis with drill-through applicant, role, interview, and hiring detail.",
    challenge:
      "Recruitment reporting must serve several levels at once: leadership needs a global funnel view, while recruiters and hiring managers need to inspect an individual application. The portfolio brief was to connect both without turning the dashboard into a dense data table.",
    image: ifcDashboard,
    imageWidth: 1024,
    imageHeight: 578,
    imageAlt:
      "Independent Power BI demonstration of a global talent acquisition dashboard",
    snapshot: [
      { label: "Sector context", value: "Global talent acquisition" },
      { label: "Role", value: "Independent dashboard design and development" },
      { label: "Format", value: "Two-page interactive Power BI report" },
      { label: "Data", value: "Fully synthetic demonstration dataset" },
    ],
    constraints: [
      "Connect leadership-level recruitment activity with record-level applicant investigation.",
      "Keep source, location, diversity, qualifications, and funnel status available for comparison.",
      "Model realistic recruitment logic without using personal or organizational data.",
    ],
    approach: [
      "Structured the first page around the application funnel and the dimensions that influence it.",
      "Used a dedicated drill-through page to protect readability while preserving applicant detail.",
      "Grouped candidate, job, interview, and hiring information into a consistent review flow.",
    ],
    delivered: [
      "A global application funnel from applied through screened, interviewed, and hired.",
      "Breakdowns for candidate source, gender, education, referral, relocation, and location.",
      "A drill-through applicant view with experience, salary, assessment, and feedback context.",
      "Role metadata covering recruiter, department, grade, and employment type.",
    ],
    outcomes: [
      "A clear demonstration of how strategic workforce indicators and operational applicant detail can coexist.",
      "A traceable path from funnel patterns to the underlying candidate and role context.",
      "A reusable Power BI pattern for recruitment, workforce planning, and talent intelligence.",
    ],
    evidenceLabel: "View the project notes on GitHub",
    evidenceHref:
      "https://github.com/IoannisBekas/PowerBI-Dashboards/blob/main/World%20Bank%20HR%20Dashboard.md",
    dashboardHref:
      "https://app.powerbi.com/view?r=eyJrIjoiNzJhZTc4NDMtNzliOS00Y2U0LWI1ZmItYzNkYjFkNTJjNzI5IiwidCI6IjkyZTRkODIxLTQ0ZGYtNGFkYS04MGI1LWQyZjFkYzliMWZlNSIsImMiOjl9",
    evidenceDescription:
      "The public project notes document the report pages, recruitment logic, synthetic-data status, and interactive demonstration.",
    relatedService: {
      label: "Business Intelligence & Power BI",
      href: "/services#business-intelligence-semantic-modeling",
    },
  },
];

export function getCaseStudyBySlug(slug: string, locale: Locale = "en"): CaseStudy | undefined {
  const study = caseStudies.find((item) => item.slug === slug);
  if (!study || locale === "en" || !study.translations) return study;
  const translation = study.translations[locale];
  return { ...study, ...translation, introduction: translation.introduction };
}
