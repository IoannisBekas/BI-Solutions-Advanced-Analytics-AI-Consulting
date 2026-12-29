import type { Locale } from "@/i18n/config";
import { climate } from "./climate";
import { field } from "./field";
import { products } from "./products";
import { analytics } from "./analytics";
import type { StudyCopy } from "./types";

export const text = (en: string, el: string, de: string) => ({ en, el, de });
export const disciplines = [
  {
    slug: "ai-engineering",
    name: text("AI Engineering", "Μηχανική AI", "KI-Engineering"),
    description: text(
      "How Ioannis Bekas built document retrieval, financial research and tutoring tools, and tested models for three natural hazards.",
      "Πώς ο Ιωάννης Μπέκας ανέπτυξε εργαλεία αναζήτησης σε έγγραφα, οικονομικής έρευνας και διδασκαλίας και δοκίμασε μοντέλα για τρεις φυσικούς κινδύνους.",
      "Wie Ioannis Bekas KI für Dokumentensuche, Finanzanalysen und Lernhilfen einsetzt und Modelle für drei Naturgefahren prüft."
    ),
  },
  {
    slug: "forward-deployed-engineering",
    name: text("Forward Deployed Engineering", "Τεχνολογία στο πεδίο (FDE)", "Entwicklung vor Ort (FDE)"),
    description: text(
      "How field teams and analysts use data to monitor crises, plan staff time and investigate Power BI models in their own working environments.",
      "Πώς οι ομάδες και οι αναλυτές χρησιμοποιούν δεδομένα για την παρακολούθηση κρίσεων, τον προγραμματισμό εργασιών και τον έλεγχο μοντέλων Power BI.",
      "Wie Einsatzteams und Analysten mit ihren eigenen Werkzeugen Krisen beobachten, Kapazitäten planen und Power-BI-Modelle untersuchen."
    ),
  },
  {
    slug: "data-engineering",
    name: text("Data Engineering & AI Economics", "Δεδομένα και κόστος AI", "Data Engineering & KI-Kosten"),
    description: text(
      "Explore a PostgreSQL pipeline for US housing research and a simulation that links GPU workloads to subscription revenue and margins.",
      "Δείτε πώς μια βάση PostgreSQL στηρίζει την έρευνα για την αμερικανική αγορά κατοικίας και πώς το κόστος GPU επηρεάζει τα έσοδα από συνδρομές.",
      "Eine PostgreSQL-Pipeline für den US-Immobilienmarkt und eine Simulation, die GPU-Kosten mit Aboerlösen und Margen verbindet."
    ),
  },
] as const;

const copy = { ...climate, ...products, ...field, ...analytics };
export type Slug = keyof typeof copy;
const [ai, fde, data] = disciplines;
const repo = "https://github.com/IoannisBekas/";
const source = repo + "BI-Solutions-Advanced-Analytics-AI-Consulting/tree/main/apps/";
const writeup = (slug: string) => "https://ioannisbekas.github.io/ioannis-Bekas-mascot/projects/" + slug + ".html";
export const sourceNames = {
  account: text("Founder’s project account", "Η περιγραφή του ιδρυτή", "Projektbericht des Gründers"),
  paper: text("Technical notes", "Τεχνική ανάλυση", "Technische Details"),
  product: text("Open workspace", "Άνοιγμα εφαρμογής", "Anwendung öffnen"),
  demo: text("Open dashboard", "Άνοιγμα αναφοράς", "Dashboard öffnen"),
  math: text("Visit Mathimatikos", "Δείτε το Mathimatikos", "Mathimatikos öffnen"),
  code: text("Source code", "Πηγαίος κώδικας", "Quellcode"),
  sample: text("Model examples", "Ενδεικτικά μοντέλα", "Modellbeispiele"),
  talk: text("GP2025 presentation", "Παρουσίαση GP2025", "Vortrag auf der GP2025"),
  draft: text("Prototype and methodology", "Πρωτότυπο και μεθοδολογία", "Prototyp und Methodik"),
};
const stat = (value: string, en: string, el: string, de: string) => ({value, label: text(en,el,de)});
type Entry = {
  slug: Slug;
  group: (typeof disciplines)[number];
  service: "ai-automation" | "power-bi-consulting" | "data-strategy-cloud";
  stack: string[];
  links: [keyof typeof sourceNames, string][];
  metrics: ReturnType<typeof stat>[];
  related: [Slug, Slug];
};
export const risenfire = "risenfire-workforce-reporting";
const catalogue: Entry[] = [
  {
    slug: "climate-evidence-engine", group: ai, service: "ai-automation",
    stack: ["Python", "Hybrid RAG", "LLM-as-judge", "PyMuPDF", "EasyOCR", "BM25", "MiniLM", "ClimateBERT"],
    links: [["paper", writeup("climate-evidence-engine")]],
    metrics: [
      stat("392", "Companies scored", "Εταιρείες", "Bewertete Unternehmen"),
      stat("15", "Climate indicators", "Κλιματικοί δείκτες", "Klimaindikatoren"),
      stat("5,880", "Diagnostic records", "Εγγραφές αξιολόγησης", "Diagnosedatensätze"),
    ],
    related: ["quantus-ai-research", "humanitarian-intelligence"],
  },
  {
    slug: "ai-early-warning-systems", group: ai, service: "ai-automation",
    stack: ["Python", "TensorFlow", "Keras", "LSTM", "Scikit-learn", "Spark", "PostgreSQL", "Power BI"],
    links: [["sample", repo + "Disaster-Risk-Reduction-Projects"], ["talk", "https://www.youtube.com/live/_gxzUT5FB54?t=32160"], ["paper", writeup("early-warning-systems")]],
    metrics: [
      stat("3", "Hazard models", "Μοντέλα κινδύνου", "Gefahrenmodelle"),
      stat("7", "Days in the storm outlook", "Ημέρες πρόβλεψης καταιγίδας", "Tage Sturmprognose"),
      stat("4", "Weeks in the drought outlook", "Εβδομάδες πρόβλεψης ξηρασίας", "Wochen Dürreprognose"),
    ],
    related: ["humanitarian-intelligence", "climate-evidence-engine"],
  },
  {
    slug: "quantus-ai-research", group: ai, service: "ai-automation",
    stack: ["Python", "FastAPI", "Claude", "Gemini", "React", "TypeScript", "Node.js", "SQLite"],
    links: [["product", "https://www.bisolutions.group/quantus/workspace/"], ["code", source+"quantus"]],
    metrics: [
      stat("4", "Asset classes", "Κατηγορίες ενεργητικού", "Anlageklassen"),
      stat("10,000", "Simulated returns per risk estimate", "Προσομοιώσεις ανά εκτίμηση κινδύνου", "Simulationen pro Risikoschätzung"),
      stat("84", "Automated tests passed", "Επιτυχείς αυτοματοποιημένοι έλεγχοι", "Bestandene automatisierte Tests"),
    ],
    related: ["opendoor-telemetry", "climate-evidence-engine"],
  },
  {
    slug: "mathimatikos", group: ai, service: "ai-automation",
    stack: ["Gemini", "TypeScript", "OCR", "Node.js", "PostgreSQL", "Redis", "Zod", "LaTeX", "SVG"],
    links: [["math", "https://mathimatikos.xyz/"], ["paper", writeup("mathimatikos")]],
    metrics: [
      stat("2", "Evaluation languages", "Γλώσσες αξιολόγησης", "Testsprachen"),
      stat("29", "Distinct test cases", "Διαφορετικά σενάρια δοκιμής", "Unterschiedliche Testfälle"),
      stat("58", "Evaluation prompts", "Ερωτήματα αξιολόγησης", "Testanfragen"),
    ],
    related: ["betterprompt","ai-early-warning-systems"],
  },
  {
    slug: "humanitarian-intelligence", group: fde, service: "data-strategy-cloud",
    stack: ["Python", "MapLibre", "Chart.js", "ETL", "JavaScript", "GIS"],
    links: [["draft", repo + "un-women-iran-us-shock-dashboard"], ["paper", writeup("humanitarian-dashboards")]],
    metrics: [
      stat("9", "Exposure components", "Συνιστώσες έκθεσης", "Indexkomponenten"),
      stat("28", "Countries in the prototype", "Χώρες στο πρωτότυπο", "Länder im Prototyp"),
      stat("22", "Countries with comparable prices", "Χώρες με συγκρίσιμες τιμές", "Länder mit vergleichbaren Preisen"),
    ],
    related: ["ai-early-warning-systems", risenfire],
  },
  {
    slug: "betterprompt", group: ai, service: "ai-automation",
    stack: ["Chrome MV3", "Gemini", "Anthropic", "Node.js", "Express", "JavaScript", "Supabase", "Railway"],
    links: [["paper", writeup("betterprompt")]],
    metrics: [
      stat("4", "Prompt categories", "Κατηγορίες αιτημάτων", "Prompt-Kategorien"),
      stat("8", "Supported AI tools", "Εργαλεία AI", "Unterstützte KI-Tools"),
      stat("2", "Model providers", "Πάροχοι μοντέλων", "Modellanbieter"),
    ],
    related: ["mathimatikos","power-bi-ai-assistant"],
  },
  {
    slug: "power-bi-ai-assistant", group: fde, service: "power-bi-consulting",
    stack: ["TMDL", "DAX", "Claude", "Power BI", "TypeScript", "React", "Node.js"],
    links: [["product", "https://www.bisolutions.group/power-bi-solutions/workspace/"], ["code", source+"powerbi-solutions"]],
    metrics: [
      stat("25", "Tables in the test model", "Πίνακες δοκιμής", "Tabellen im Testmodell"),
      stat("500", "Columns", "Στήλες", "Spalten"),
      stat("80", "DAX measures", "Μέτρα DAX", "DAX-Measures"),
    ],
    related: [risenfire, "betterprompt"],
  },
  {
    slug: "opendoor-telemetry", group: data, service: "data-strategy-cloud",
    stack: ["PostgreSQL", "Python", "SEC EDGAR", "Redfin", "Polars", "Pandas", "SQL"],
    links: [["demo", "https://ioannisbekas.github.io/opendoor-telemetry/"], ["code", repo+"opendoor-telemetry"]],
    metrics: [
      stat("3,534", "Listings in the snapshot", "Αγγελίες στο δείγμα", "Erfasste Inserate"),
      stat("7", "Parsing exceptions", "Σφάλματα ανάλυσης", "Auslesefehler"),
      stat("11", "SQL views", "Προβολές SQL", "SQL-Ansichten"),
    ],
    related: ["subscription-bizops-dashboard", "quantus-ai-research"],
  },
  {
    slug: "subscription-bizops-dashboard", group: data, service: "power-bi-consulting",
    stack: ["Python", "Pandas", "GPU", "NumPy", "XlsxWriter", "JavaScript", "SVG"],
    links: [["demo","https://ioannisbekas.github.io/subscription-bizops-dashboard/"], ["code", repo+"subscription-bizops-dashboard"]],
    metrics: [
      stat("35", "Linked tables", "Συνδεδεμένοι πίνακες", "Verknüpfte Tabellen"),
      stat("810,938", "Synthetic rows", "Συνθετικές εγγραφές", "Simulierte Datensätze"),
      stat("11", "Reconciliation checks", "Έλεγχοι συμφωνίας", "Abgleichprüfungen"),
    ],
    related: ["opendoor-telemetry","power-bi-ai-assistant"],
  },
  {
    slug: risenfire, group: fde, service: "power-bi-consulting",
    stack: ["Power BI", "Dataverse", "Power BI Service", "Power Platform"],
    links: [["account","https://www.linkedin.com/posts/ioannisbekas_heres-what-we-managed-to-do-with-dave-parfitt-activity-7482097945606062080-MgQz"]],
    metrics: [stat("< 30", "Hours to deliver", "Ώρες υλοποίησης", "Stunden bis zur Übergabe")],
    related: ["power-bi-ai-assistant","humanitarian-intelligence"],
  },
];

export type Study = Entry & {
  copy: Record<Locale, StudyCopy>;
  path: string;
  cover: string;
  social: string;
};
export const studies: Study[] = catalogue.map(entry => {
  const {slug} = entry;
  const screenshot = entry.group === data;
  const cover = screenshot ? `/assets/projects/${slug}/cover.webp` : `/assets/engineering/${slug}.webp`;
  return {
    ...entry,
    path: (slug === risenfire ? "/case-studies/" : "/projects/") + slug,
    copy: copy[slug],
    cover,
    social: screenshot ? `/assets/projects/${slug}/social.webp` : cover,
  };
});

export const findStudy = (slug?: string) => studies.find(study => study.slug === slug);
