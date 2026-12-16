import { FormEvent, useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { DirectContactPanel } from "@/components/contact/DirectContact";
import { Link } from "wouter";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { Seo } from "@/components/seo/Seo";
import { Button } from "@/components/ui/button";
import { useLocale } from "@/i18n/LocaleProvider";
import { LOCALE_TAGS, localePrefix, type Locale } from "@/i18n/config";
import { trackEvent, trackLeadConversion } from "@/lib/analytics";
import { CONTACT_ENDPOINT, DEFAULT_CONTACT_ENDPOINT, isContactSubmissionAcknowledged } from "@/lib/contact";
import { campaignAttribution } from "@/lib/leadAttribution";
import {
  type BudgetCurrency,
  budgetSymbols,
  formatBudgetRange,
  projectNeedGroups,
  projectNeedOptions,
  projectTimingOptions,
  resolveBudgetCurrency,
  resolveProjectNeed,
  resolveProjectTiming,
} from "@/lib/projectIntent";

const serviceNeedMap: Record<string, FormValues["need"]> = {
  "power-bi-consulting": "business-intelligence",
  "ai-automation": "ai-automation",
  "business-intelligence-semantic-modeling": "business-intelligence",
  "ai-business-intelligence": "business-intelligence",
  "advanced-analytics-ai": "ai-automation",
  "ai-strategy-readiness": "ai-automation",
  "ai-automation-consulting": "ai-automation",
  "generative-ai-llm-consulting": "ai-automation",
  "predictive-analytics-machine-learning": "ai-automation",
  "ai-governance-literacy-adoption": "ai-automation",
  "mlops-model-monitoring": "ai-automation",
  "ai-consulting-greece": "ai-automation",
  "data-strategy-governance": "data-strategy",
  "website-app-development": "web-app",
  "content-operations-automation": "content-operations",
  "data-career-enablement-mentorship": "team-enablement",
};

const budgetOptions = [
  "Not decided yet",
  "Under €5,000",
  "€5,000–€15,000",
  "€15,000–€40,000",
  "€40,000+",
] as const;

type FormValues = {
  name: string;
  email: string;
  company: string;
  need: string;
  description: string;
  timing: string;
  budget: string;
  currency: BudgetCurrency;
  timeZone: string;
  consent: boolean;
};

type SubmissionStatus = "idle" | "submitting" | "success" | "error";

const initialFormValues: FormValues = {
  name: "",
  email: "",
  company: "",
  need: "",
  description: "",
  timing: "",
  budget: "",
  currency: "EUR",
  timeZone: "",
  consent: false,
};

const fieldClassName =
  "form-control mt-2";

const startProjectCopy: Record<Locale, {
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  schemaName: string;
  schemaDescription: string;
  projectEyebrow: string;
  mentorshipEyebrow: string;
  projectTitle: string;
  mentorshipTitle: string;
  introduction: string;
  startingPointTitle: string;
  startingPointBody: string;
  responseTitle: string;
  responseBody: string;
  successTitle: string;
  successBody: string;
  returnHome: string;
  projectFormTitle: string;
  mentorshipFormTitle: string;
  requiredNote: string;
  name: string;
  email: string;
  workEmail: string;
  company: string;
  careerStage: string;
  careerStagePlaceholder: string;
  achievement: string;
  selectNeed: string;
  projectDescription: string;
  careerDescription: string;
  projectPlaceholder: string;
  careerPlaceholder: string;
  timing: string;
  selectTiming: string;
  budget: string;
  optional: string;
  preferNot: string;
  consent: string;
  privacy: string;
  error: string;
  sending: string;
  sendProject: string;
  sendMentorship: string;
  needGroups: Record<string, string>;
  needs: Record<string, string>;
  timings: Record<string, string>;
  budgets: Record<string, string>;
}> = {
  en: {
    seoTitle: "Start a Project",
    seoDescription: "Tell BI Solutions Group about your BI, AI, data, automation, web application, or mentorship need and get a considered next step.",
    keywords: ["hire Power BI consultant", "international AI consultant", "business intelligence project", "international data strategy consultant", "fractional data leadership", "managed analytics support", "content operations consulting", "corporate AI training", "data career mentorship"],
    schemaName: "Start a project with BI Solutions Group",
    schemaDescription: "Share a business intelligence, AI, data strategy, automation, digital product, content operations, managed support, enablement, or mentorship requirement with BI Solutions Group.",
    projectEyebrow: "Start a project",
    mentorshipEyebrow: "Mentorship enquiry",
    projectTitle: "Bring the problem. We’ll clarify the right next step.",
    mentorshipTitle: "Bring your goal. We’ll shape the right next step.",
    introduction: "Share the essentials about your reporting, AI, data, automation, digital product, content operation, team capability, or career goal. Your brief helps make the first conversation focused and useful.",
    startingPointTitle: "A useful starting point",
    startingPointBody: "A business bottleneck, repeated workflow, reporting gap, product idea, or career goal is enough. You do not need a finished technical specification or learning plan.",
    responseTitle: "A considered response",
    responseBody: "The brief is reviewed before the next step is suggested. If the work is not a good fit, that will be made clear as well.",
    successTitle: "We received your brief.",
    successBody: "Thank you for sharing the context. BI Solutions Group will review the request and follow up using the email address you provided.",
    returnHome: "Return to the homepage",
    projectFormTitle: "Tell us about the project",
    mentorshipFormTitle: "Tell us about your career goals",
    requiredNote: "Fields marked with an asterisk are required.",
    name: "Name",
    email: "Email",
    workEmail: "Work email",
    company: "Company",
    careerStage: "Current role or career stage",
    careerStagePlaceholder: "For example: entry level, data analyst, BI developer",
    achievement: "What would you like to achieve?",
    selectNeed: "Select the closest option",
    projectDescription: "Project description",
    careerDescription: "Career goals and support needed",
    projectPlaceholder: "What needs to improve, who will use the result, and what would a useful outcome look like?",
    careerPlaceholder: "What is your current experience, where do you want to go next, and what would you like help with?",
    timing: "Desired timing",
    selectTiming: "Select a timeframe",
    budget: "Budget range",
    optional: "optional",
    preferNot: "Prefer not to say",
    consent: "I agree that BI Solutions Group may use this information to respond to my enquiry. See the",
    privacy: "Privacy Policy",
    error: "We could not send your brief. Please wait a moment and try again.",
    sending: "Sending…",
    sendProject: "Send project brief",
    sendMentorship: "Send mentorship enquiry",
    needGroups: {
      "Build or improve": "Build or improve",
      "Training and career development": "Training and career development",
      "Advisory and ongoing support": "Advisory and ongoing support",
      Other: "Other",
    },
    needs: Object.fromEntries(projectNeedOptions.map((option) => [option.value, option.label])),
    timings: Object.fromEntries(projectTimingOptions.map((option) => [option.value, option.label])),
    budgets: Object.fromEntries(budgetOptions.map((option) => [option, option])),
  },
  el: {
    seoTitle: "Ξεκινήστε ένα έργο",
    seoDescription: "Περιγράψτε στην BI Solutions Group τις ανάγκες σας σε BI, AI, δεδομένα, αυτοματισμούς, διαδικτυακές εφαρμογές ή επαγγελματική καθοδήγηση και βρείτε το επόμενο βήμα.",
    keywords: ["σύμβουλος Power BI", "σύμβουλος τεχνητής νοημοσύνης", "έργο business intelligence", "σύμβουλος στρατηγικής δεδομένων", "διαχειριζόμενη υποστήριξη analytics", "εταιρική εκπαίδευση AI", "mentoring καριέρας δεδομένων"],
    schemaName: "Ξεκινήστε ένα έργο με τη BI Solutions Group",
    schemaDescription: "Περιγράψτε στην BI Solutions Group τις ανάγκες σας σε επιχειρηματική ευφυΐα, AI, στρατηγική δεδομένων, αυτοματισμούς, ψηφιακά προϊόντα, διαχείριση περιεχομένου, υποστήριξη, εκπαίδευση ή επαγγελματική καθοδήγηση.",
    projectEyebrow: "Ξεκινήστε ένα έργο",
    mentorshipEyebrow: "Αίτημα επαγγελματικής καθοδήγησης",
    projectTitle: "Περιγράψτε μας το πρόβλημα. Θα βρούμε το κατάλληλο επόμενο βήμα.",
    mentorshipTitle: "Πείτε μας τον στόχο σας. Θα σχεδιάσουμε το κατάλληλο επόμενο βήμα.",
    introduction: "Περιγράψτε συνοπτικά τις ανάγκες σας σε αναφορές, AI, δεδομένα, αυτοματισμούς, ψηφιακά προϊόντα, διαχείριση περιεχομένου, εκπαίδευση ομάδας ή επαγγελματική εξέλιξη. Έτσι η πρώτη συζήτηση θα είναι στοχευμένη και χρήσιμη.",
    startingPointTitle: "Ένα χρήσιμο σημείο εκκίνησης",
    startingPointBody: "Ένα επιχειρηματικό εμπόδιο, μια επαναλαμβανόμενη διαδικασία, ένα κενό στις αναφορές, μια ιδέα προϊόντος ή ένας στόχος καριέρας αρκεί. Δεν χρειάζεστε ολοκληρωμένες τεχνικές προδιαγραφές ή πλάνο μάθησης.",
    responseTitle: "Μια προσεκτικά μελετημένη απάντηση",
    responseBody: "Η περιγραφή εξετάζεται πριν προταθεί το επόμενο βήμα. Αν το έργο δεν ταιριάζει στις υπηρεσίες μας, θα σας το πούμε ξεκάθαρα.",
    successTitle: "Λάβαμε την περιγραφή σας.",
    successBody: "Ευχαριστούμε για τις πληροφορίες. Η BI Solutions Group θα εξετάσει το αίτημα και θα επικοινωνήσει στη διεύθυνση email που δώσατε.",
    returnHome: "Επιστροφή στην αρχική σελίδα",
    projectFormTitle: "Πείτε μας για το έργο",
    mentorshipFormTitle: "Πείτε μας για τους στόχους καριέρας σας",
    requiredNote: "Τα πεδία με αστερίσκο είναι υποχρεωτικά.",
    name: "Όνομα",
    email: "Email",
    workEmail: "Επαγγελματικό email",
    company: "Εταιρεία",
    careerStage: "Τρέχων ρόλος ή στάδιο καριέρας",
    careerStagePlaceholder: "Για παράδειγμα: αρχικό επίπεδο, data analyst, BI developer",
    achievement: "Τι θα θέλατε να πετύχετε;",
    selectNeed: "Επιλέξτε αυτό που σας ταιριάζει περισσότερο",
    projectDescription: "Περιγραφή έργου",
    careerDescription: "Στόχοι καριέρας και υποστήριξη που χρειάζεστε",
    projectPlaceholder: "Τι χρειάζεται να βελτιωθεί, ποιοι θα χρησιμοποιούν το αποτέλεσμα και πώς θα έμοιαζε ένα χρήσιμο αποτέλεσμα;",
    careerPlaceholder: "Ποια είναι η εμπειρία σας σήμερα, πού θέλετε να φτάσετε και σε τι θα θέλατε βοήθεια;",
    timing: "Επιθυμητό χρονοδιάγραμμα",
    selectTiming: "Επιλέξτε χρονικό ορίζοντα",
    budget: "Εύρος προϋπολογισμού",
    optional: "προαιρετικό",
    preferNot: "Προτιμώ να μην απαντήσω",
    consent: "Συμφωνώ ότι η BI Solutions Group μπορεί να χρησιμοποιήσει αυτές τις πληροφορίες για να απαντήσει στο αίτημά μου. Δείτε την",
    privacy: "Πολιτική απορρήτου",
    error: "Δεν μπορέσαμε να στείλουμε την περιγραφή σας. Περιμένετε λίγο και δοκιμάστε ξανά.",
    sending: "Αποστολή…",
    sendProject: "Αποστολή περιγραφής έργου",
    sendMentorship: "Αποστολή αιτήματος καθοδήγησης",
    needGroups: {
      "Build or improve": "Δημιουργία ή βελτίωση",
      "Training and career development": "Εκπαίδευση και επαγγελματική εξέλιξη",
      "Advisory and ongoing support": "Συμβουλευτική και συνεχής υποστήριξη",
      Other: "Άλλο",
    },
    needs: {
      "business-intelligence": "Επιχειρηματική ευφυΐα και αναφορές",
      "ai-automation": "Ροές AI και αυτοματοποίηση",
      "data-strategy": "Μηχανική δεδομένων και υποδομές cloud",
      "web-app": "Ιστοσελίδα ή διαδικτυακή εφαρμογή",
      "content-operations": "Σύστημα περιεχομένου ή ψηφιακό προϊόν",
      "team-enablement": "Εκπαίδευση και ενδυνάμωση ομάδας",
      "career-mentorship": "Ατομική επαγγελματική καθοδήγηση",
      "advisory-sprint": "Σύντομη φάση διάγνωσης ή στρατηγικού σχεδιασμού",
      "project-implementation": "Έργο υλοποίησης",
      "fractional-leadership": "Εξωτερική ηγεσία δεδομένων και AI μερικής απασχόλησης",
      "managed-operations": "Συνεχής υποστήριξη BI, δεδομένων ή AI",
      "product-walkthrough": "Παρουσίαση προϊόντος",
      "not-sure": "Βοήθεια για να ορίσω τη σωστή προσέγγιση",
    },
    timings: {
      asap: "Το συντομότερο δυνατό",
      "1-3-months": "Σε 1–3 μήνες",
      "3-6-months": "Σε 3–6 μήνες",
      later: "Διερεύνηση για αργότερα",
    },
    budgets: {
      "Not decided yet": "Δεν έχει αποφασιστεί ακόμη",
      "Under €5,000": "Κάτω από 5.000 €",
      "€5,000–€15,000": "5.000–15.000 €",
      "€15,000–€40,000": "15.000–40.000 €",
      "€40,000+": "40.000 € και άνω",
    },
  },
  de: {
    seoTitle: "Projekt starten",
    seoDescription: "Beschreiben Sie BI Solutions Group Ihren Bedarf an BI, KI, Daten, Automatisierung, Webanwendungen oder Mentoring und erhalten Sie einen fundierten nächsten Schritt.",
    keywords: ["Power-BI-Berater beauftragen", "internationaler KI-Berater", "Business-Intelligence-Projekt", "Berater für Datenstrategie", "Managed Analytics Support", "KI-Unternehmenstraining", "Datenkarriere Mentoring"],
    schemaName: "Projekt mit BI Solutions Group starten",
    schemaDescription: "Schildern Sie BI Solutions Group Ihren Bedarf an Business Intelligence, KI, Datenstrategie, Automatisierung, digitalen Produkten, Content-Prozessen, laufendem Support, Weiterbildung oder Mentoring.",
    projectEyebrow: "Projekt starten",
    mentorshipEyebrow: "Mentoring-Anfrage",
    projectTitle: "Schildern Sie uns Ihr Anliegen. Wir klären den passenden nächsten Schritt.",
    mentorshipTitle: "Schildern Sie uns Ihr Ziel. Wir planen den passenden nächsten Schritt.",
    introduction: "Beschreiben Sie kurz Ihr Anliegen zu Reporting, KI, Daten, Automatisierung, digitalen Produkten, Content-Prozessen, Teamentwicklung oder Ihrer Karriere. Ihre Angaben helfen, das erste Gespräch gezielt und nützlich zu gestalten.",
    startingPointTitle: "Ein sinnvoller Ausgangspunkt",
    startingPointBody: "Ein geschäftlicher Engpass, ein wiederkehrender Ablauf, eine Reporting-Lücke, eine Produktidee oder ein Karriereziel genügt. Sie benötigen weder eine fertige technische Spezifikation noch einen vollständigen Lernplan.",
    responseTitle: "Eine fundierte Antwort",
    responseBody: "Das Briefing wird geprüft, bevor der nächste Schritt vorgeschlagen wird. Wenn die Aufgabe nicht zu uns passt, sagen wir das ebenfalls klar.",
    successTitle: "Ihr Briefing ist eingegangen.",
    successBody: "Vielen Dank für den Kontext. BI Solutions Group prüft die Anfrage und meldet sich über die von Ihnen angegebene E-Mail-Adresse.",
    returnHome: "Zurück zur Startseite",
    projectFormTitle: "Erzählen Sie uns von Ihrem Projekt",
    mentorshipFormTitle: "Erzählen Sie uns von Ihren Karrierezielen",
    requiredNote: "Mit einem Sternchen markierte Felder sind Pflichtfelder.",
    name: "Name",
    email: "E-Mail",
    workEmail: "Geschäftliche E-Mail",
    company: "Unternehmen",
    careerStage: "Aktuelle Rolle oder Karrierestufe",
    careerStagePlaceholder: "Zum Beispiel: Berufseinstieg, Data Analyst, BI Developer",
    achievement: "Was möchten Sie erreichen?",
    selectNeed: "Wählen Sie die passendste Option",
    projectDescription: "Projektbeschreibung",
    careerDescription: "Karriereziele und benötigte Unterstützung",
    projectPlaceholder: "Was soll verbessert werden, wer wird das Ergebnis nutzen und wie sähe ein hilfreiches Ergebnis aus?",
    careerPlaceholder: "Welche Erfahrung haben Sie, wohin möchten Sie sich entwickeln und wobei wünschen Sie Unterstützung?",
    timing: "Gewünschter Zeitrahmen",
    selectTiming: "Zeitrahmen auswählen",
    budget: "Budgetrahmen",
    optional: "optional",
    preferNot: "Keine Angabe",
    consent: "Ich stimme zu, dass BI Solutions Group diese Angaben zur Beantwortung meiner Anfrage verwendet. Weitere Informationen finden Sie in unserer",
    privacy: "Datenschutzerklärung",
    error: "Ihr Briefing konnte nicht gesendet werden. Bitte warten Sie einen Moment und versuchen Sie es erneut.",
    sending: "Wird gesendet…",
    sendProject: "Projektbriefing senden",
    sendMentorship: "Mentoring-Anfrage senden",
    needGroups: {
      "Build or improve": "Aufbauen oder verbessern",
      "Training and career development": "Training und Karriereentwicklung",
      "Advisory and ongoing support": "Beratung und laufende Unterstützung",
      Other: "Sonstiges",
    },
    needs: {
      "business-intelligence": "Business Intelligence und Reporting",
      "ai-automation": "KI-Workflows und Automatisierung",
      "data-strategy": "Data Engineering und Cloud-Grundlagen",
      "web-app": "Website oder Webanwendung",
      "content-operations": "Content-System oder digitales Produkt",
      "team-enablement": "Teamschulung und Weiterbildung",
      "career-mentorship": "Individuelles Karriere-Mentoring",
      "advisory-sprint": "Diagnose- oder Roadmap-Sprint",
      "project-implementation": "Umsetzungsprojekt",
      "fractional-leadership": "Externe Daten- und KI-Leitung in Teilzeit",
      "managed-operations": "Managed Support für BI, Daten oder KI",
      "product-walkthrough": "Produktvorstellung",
      "not-sure": "Hilfe bei der Wahl des richtigen Ansatzes",
    },
    timings: {
      asap: "So bald wie möglich",
      "1-3-months": "In 1–3 Monaten",
      "3-6-months": "In 3–6 Monaten",
      later: "Erst einmal sondieren",
    },
    budgets: {
      "Not decided yet": "Noch nicht entschieden",
      "Under €5,000": "Unter 5.000 €",
      "€5,000–€15,000": "5.000–15.000 €",
      "€15,000–€40,000": "15.000–40.000 €",
      "€40,000+": "40.000 €+",
    },
  },
};

const inquiryCopy = {
  en: { currency: "Budget currency", timeZone: "Your time zone", timeZoneHint: "For example: Eastern Time (New York)", budgetHint: "A planning range helps scope the work. It is not a quote or a currency conversion.", reference: "Inquiry reference", optionalDetails: "Optional project details" },
  el: { currency: "Νόμισμα προϋπολογισμού", timeZone: "Η ζώνη ώρας σας", timeZoneHint: "Για παράδειγμα: Αθήνα", budgetHint: "Το ενδεικτικό εύρος βοηθά στον καθορισμό του έργου. Δεν αποτελεί προσφορά ή μετατροπή νομίσματος.", reference: "Κωδικός αιτήματος", optionalDetails: "Προαιρετικές λεπτομέρειες" },
  de: { currency: "Budgetwährung", timeZone: "Ihre Zeitzone", timeZoneHint: "Zum Beispiel: Berlin", budgetHint: "Ein Planungsrahmen hilft bei der Projektabgrenzung. Er ist weder ein Angebot noch eine Währungsumrechnung.", reference: "Anfragereferenz", optionalDetails: "Optionale Projektdetails" },
} as const;

const introRequestCopy = {
  en: {
    title: "Request a short introductory call.",
    body: "Tell us briefly what you’d like to discuss. We’ll respond by email to find a time that works.",
    formTitle: "Your contact details",
    topic: "What would you like to discuss?",
    submit: "Request a call",
    received: "We received your call request.",
  },
  el: {
    title: "Ζητήστε μια σύντομη εισαγωγική κλήση.",
    body: "Πείτε μας σύντομα τι θα θέλατε να συζητήσουμε. Θα επικοινωνήσουμε μέσω email για να βρούμε ώρα που σας βολεύει.",
    formTitle: "Τα στοιχεία επικοινωνίας σας",
    topic: "Τι θα θέλατε να συζητήσουμε;",
    submit: "Ζητήστε κλήση",
    received: "Λάβαμε το αίτημά σας για κλήση.",
  },
  de: {
    title: "Fragen Sie ein kurzes Kennenlerngespräch an.",
    body: "Sagen Sie uns kurz, was Sie besprechen möchten. Wir melden uns per E-Mail mit einem passenden Termin.",
    formTitle: "Ihre Kontaktdaten",
    topic: "Was möchten Sie besprechen?",
    submit: "Gespräch anfragen",
    received: "Ihre Gesprächsanfrage ist eingegangen.",
  },
} as const;

export default function StartProject() {
  const { locale } = useLocale();
  const copy = startProjectCopy[locale];
  const extraCopy = inquiryCopy[locale];
  const introCopy = introRequestCopy[locale];
  const structuredData = useMemo(() => ({
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: copy.schemaName,
    url: `https://www.bisolutions.group${localePrefix(locale)}/start-a-project`,
    description: copy.schemaDescription,
    inLanguage: LOCALE_TAGS[locale],
  }), [copy.schemaDescription, copy.schemaName, locale]);
  const [form, setForm] = useState<FormValues>(initialFormValues);
  const [status, setStatus] = useState<SubmissionStatus>("idle");
  const [market, setMarket] = useState<"US" | "CA" | null>(null);
  const [isIntroRequest, setIsIntroRequest] = useState(false);
  const [inquiryReference, setInquiryReference] = useState("");
  const submission = useRef({ payload: "", id: "" });
  const campaign = useRef<Record<string, string>>({});
  const hasTrackedStart = useRef(false);
  const hasTrackedValidationError = useRef(false);
  const attribution = useRef({ source: "direct", context: "start-project-page" });
  const isMentorship = form.need === "career-mentorship";
  const northAmericanService = locale === "en" && market
    ? form.need === "business-intelligence" ? "Power BI" : form.need === "ai-automation" ? "AI automation" : ""
    : "";

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const requestedMarket = params.get("market")?.toUpperCase();
    if (requestedMarket === "US" || requestedMarket === "CA") setMarket(requestedMarket);
    const currency = resolveBudgetCurrency(params.get("currency"));
    setIsIntroRequest(params.get("meeting") === "intro");
    const service = params.get("service")?.trim().toLowerCase() || "";
    const product = params.get("product")?.trim().toLowerCase() || "";
    const demo = params.get("demo")?.trim().toLowerCase() || "";
    const article = params.get("article")?.trim() || "";
    const matchingNeed = resolveProjectNeed(
      params.get("need") ||
        serviceNeedMap[service] ||
        (product ? "product-walkthrough" : ""),
    );
    const matchingTiming = resolveProjectTiming(params.get("timing"));

    campaign.current = campaignAttribution(window.location.search);
    if (matchingNeed || matchingTiming || currency !== initialFormValues.currency) {
      setForm((current) => ({
        ...current,
        need: matchingNeed?.value ?? current.need,
        timing: matchingTiming?.label ?? current.timing,
        currency,
      }));
    }

    let referrer = "direct";
    if (document.referrer) {
      try {
        referrer = new URL(document.referrer).hostname;
      } catch {
        referrer = "referral";
      }
    }

    const contextParts = [
      service && `service:${service}`,
      product && `product:${product}`,
      demo && `demo:${demo}`,
      article && `article:${article}`,
    ].filter(Boolean);

    attribution.current = {
      source: (params.get("source")?.trim() || referrer).slice(0, 200),
      context: (
        params.get("context")?.trim() ||
        contextParts.join(" | ") ||
        "start-project-page"
      ).slice(0, 300),
    };
  }, []);

  const updateField = <Field extends keyof FormValues>(
    field: Field,
    value: FormValues[Field],
  ) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const trackFormStart = () => {
    if (hasTrackedStart.current) return;
    hasTrackedStart.current = true;
    trackEvent("contact_form_start", {
      source: attribution.current.source,
      context: attribution.current.context,
      selected_need: form.need || undefined,
    });
  };

  const handleInvalid = () => {
    if (hasTrackedValidationError.current) return;
    hasTrackedValidationError.current = true;
    trackEvent("contact_form_error", {
      reason: "validation",
      selected_need: form.need || undefined,
    });
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "submitting") return;
    setStatus("submitting");
    hasTrackedValidationError.current = false;

    const selectedNeed =
      projectNeedOptions.find((option) => option.value === form.need)?.label ??
      (form.need || "Not provided");
    const budget = formatBudgetRange(form.budget, form.currency);
    const message = [
      `Company or career stage: ${form.company.trim() || "Not provided"}`,
      `Enquiry type: ${selectedNeed}`,
      `Desired timing: ${form.timing || "Not provided"}`,
      isMentorship
        ? "Budget range: Not requested"
        : `Budget range: ${budget || "Not provided"} (${form.currency})`,
      `Time zone: ${form.timeZone || "Not provided"}`,
      ...(isIntroRequest ? ["Requested next step: Introductory call"] : []),
      "Privacy consent: Yes",
      "",
      "Enquiry details:",
      form.description,
      "",
      "Submission context:",
      ...(market ? [`Landing market: ${market}`] : []),
      `Source: ${attribution.current.source}`,
      `Context: ${attribution.current.context}`,
      `Page: ${window.location.pathname}`,
      ...Object.entries(campaign.current).map(([key, value]) => `${key}: ${value}`),
    ].join("\n");

    try {
      const subject = isIntroRequest ? `Intro call request — ${selectedNeed}` : `New enquiry — ${selectedNeed}`;
      const inquiry = { name: form.name, email: form.email, subject, message };
      const payload = JSON.stringify(inquiry);
      // Reuse the reference when retrying the same brief after a network failure.
      if (submission.current.payload !== payload) {
        submission.current = { payload, id: crypto.randomUUID() };
      }
      const response = await fetch(CONTACT_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          ...inquiry,
          inquiryId: submission.current.id,
        }),
      });

      const expectedInquiryId = CONTACT_ENDPOINT === DEFAULT_CONTACT_ENDPOINT ? submission.current.id : undefined;
      if (!(await isContactSubmissionAcknowledged(response, CONTACT_ENDPOINT, expectedInquiryId))) {
        throw new Error(`Contact endpoint did not confirm this inquiry (status ${response.status}).`);
      }

      setStatus("success");
      setInquiryReference(submission.current.id);
      trackLeadConversion(submission.current.id);
      trackEvent("contact_form_submit", {
        selected_need: form.need,
        next_step: isIntroRequest ? "intro_call" : "project_brief",
        desired_timing: form.timing,
        budget_range: isMentorship
          ? "not_requested"
          : budget || "not_provided",
        budget_currency: form.currency,
        source: attribution.current.source,
        context: attribution.current.context,
      });
    } catch (error) {
      console.error("Unable to submit project enquiry:", error);
      setStatus("error");
      trackEvent("contact_form_error", {
        reason: "submission",
        selected_need: form.need,
      });
    }
  };

  return (
    <div className="min-h-screen bg-white text-gray-950">
      <Seo
        title={copy.seoTitle}
        description={copy.seoDescription}
        path="/start-a-project"
        keywords={copy.keywords}
        structuredData={structuredData}
      />
      <Navbar />

      <main className="page-main relative overflow-hidden">
        <div className="bi-hero-backdrop pointer-events-none absolute inset-x-0 top-0 h-[34rem]" />
        <div className="site-container relative grid gap-[var(--space-grid)] lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          <section className="lg:sticky lg:top-36 lg:self-start">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-500">
              {isMentorship ? copy.mentorshipEyebrow : copy.projectEyebrow}
            </p>
            <h1 className="page-title mt-6">
              {isIntroRequest ? introCopy.title : northAmericanService ? `Tell us about your ${northAmericanService} project.` : isMentorship
                ? copy.mentorshipTitle
                : copy.projectTitle}
            </h1>
            <p className="body-lead reading-width mt-6 text-gray-600">
              {isIntroRequest ? introCopy.body : northAmericanService ? "Share the problem, your current tools, and what a useful result would look like. Add a planning budget and time zone if you know them. We’ll review the fit and discuss the scope and next steps by email." : copy.introduction}
            </p>

            {!isIntroRequest && !northAmericanService && <div className="mt-10 space-y-4">
              <div className="surface-card card-padding">
                <h2 className="text-base font-semibold">{copy.startingPointTitle}</h2>
                <p className="mt-1 text-sm leading-relaxed text-gray-600">
                  {copy.startingPointBody}
                </p>
              </div>
              <div className="surface-card card-padding">
                <h2 className="text-base font-semibold">{copy.responseTitle}</h2>
                <p className="mt-1 text-sm leading-relaxed text-gray-600">
                  {copy.responseBody}
                </p>
              </div>
            </div>}

          </section>

          <section
            aria-labelledby="project-form-title"
            className="content-panel"
          >
            {status === "success" ? (
              <div
                className="flex min-h-[36rem] flex-col items-start justify-center"
                id="project-form-title"
                role="status"
                aria-live="polite"
              >
                <h2 className="section-title">{isIntroRequest ? introCopy.received : copy.successTitle}</h2>
                <p className="mt-4 max-w-lg text-base leading-relaxed text-gray-600">
                  {copy.successBody}
                </p>
                <p className="mt-4 break-all text-sm text-gray-600">{extraCopy.reference}: {inquiryReference}</p>
                <Button asChild variant="outline" className="mt-8 h-11 rounded-full px-6">
                  <Link href="/">{copy.returnHome}</Link>
                </Button>
              </div>
            ) : (
              <>
                {/* Sits above the form so the alternatives are seen before any field. */}
                <DirectContactPanel placement="start_project" showIntro={!isIntroRequest} />
                <h2 id="project-form-title" className="section-title">
                  {isIntroRequest ? introCopy.formTitle : isMentorship
                    ? copy.mentorshipFormTitle
                    : copy.projectFormTitle}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-gray-600">
                  {copy.requiredNote}
                </p>

                <form
                  className="mt-8 space-y-6"
                  onFocusCapture={trackFormStart}
                  onInvalidCapture={handleInvalid}
                  onSubmit={handleSubmit}
                >
                  <div className="grid gap-6 sm:grid-cols-2">
                    <label className="text-sm font-medium text-gray-800">
                      {copy.name} <span aria-hidden="true">*</span>
                      <input
                        name="name"
                        type="text"
                        autoComplete="name"
                        required
                        maxLength={200}
                        value={form.name}
                        onChange={(event) => updateField("name", event.target.value)}
                        className={fieldClassName}
                      />
                    </label>
                    <label className="text-sm font-medium text-gray-800">
                      {isMentorship ? copy.email : copy.workEmail}{" "}
                      <span aria-hidden="true">*</span>
                      <input
                        name="email"
                        type="email"
                        autoComplete="email"
                        required
                        maxLength={254}
                        value={form.email}
                        onChange={(event) => updateField("email", event.target.value)}
                        className={fieldClassName}
                      />
                    </label>
                  </div>

                  <label className="block text-sm font-medium text-gray-800">
                    {isIntroRequest ? introCopy.topic : isMentorship ? copy.careerDescription : copy.projectDescription}{" "}
                    <span aria-hidden="true">*</span>
                    <textarea
                      name="description"
                      required
                      rows={4}
                      maxLength={3000}
                      value={form.description}
                      onChange={(event) =>
                        updateField("description", event.target.value)
                      }
                      placeholder={
                        isMentorship
                          ? copy.careerPlaceholder
                          : copy.projectPlaceholder
                      }
                      className={`${fieldClassName} min-h-28 resize-y py-3 leading-relaxed`}
                    />
                  </label>

                  <details className="rounded-2xl border border-gray-200 px-4">
                    <summary className="cursor-pointer py-3.5 text-sm font-semibold text-gray-900">
                      {extraCopy.optionalDetails}
                    </summary>
                    <div className="space-y-5 pb-5">
                      <label className="block text-sm font-medium text-gray-800">
                        {isMentorship ? copy.careerStage : copy.company}{" "}
                        <span className="text-gray-500">({copy.optional})</span>
                        <input
                          name="company"
                          type="text"
                          autoComplete={isMentorship ? "off" : "organization"}
                          maxLength={200}
                          value={form.company}
                          onChange={(event) => updateField("company", event.target.value)}
                          placeholder={
                            isMentorship
                              ? copy.careerStagePlaceholder
                              : undefined
                          }
                          className={fieldClassName}
                        />
                      </label>

                      <label className="block text-sm font-medium text-gray-800">
                        {copy.achievement} <span className="text-gray-500">({copy.optional})</span>
                        <select
                          name="need"
                          value={form.need}
                          onChange={(event) => updateField("need", event.target.value)}
                          className={fieldClassName}
                        >
                          <option value="">
                            {copy.selectNeed}
                          </option>
                          {projectNeedGroups.map((group) => (
                            <optgroup key={group.label} label={copy.needGroups[group.label]}>
                              {group.options.map((option) => (
                                <option key={option.value} value={option.value}>
                                  {copy.needs[option.value]}
                                </option>
                              ))}
                            </optgroup>
                          ))}
                        </select>
                      </label>

                      <div
                        className={`grid gap-6 ${isMentorship ? "" : "sm:grid-cols-2"}`}
                      >
                        <label className="text-sm font-medium text-gray-800">
                          {copy.timing} <span className="text-gray-500">({copy.optional})</span>
                          <select
                            name="timing"
                            value={form.timing}
                            onChange={(event) =>
                              updateField("timing", event.target.value)
                            }
                            className={fieldClassName}
                          >
                            <option value="">
                              {copy.selectTiming}
                            </option>
                            {projectTimingOptions.map((option) => (
                              <option key={option.value} value={option.label}>
                                {copy.timings[option.value]}
                              </option>
                            ))}
                          </select>
                        </label>
                        {!isMentorship && (
                          <label className="text-sm font-medium text-gray-800">
                            {copy.budget} <span className="text-gray-500">({copy.optional})</span>
                            <select
                              name="budget"
                              value={form.budget}
                              onChange={(event) =>
                                updateField("budget", event.target.value)
                              }
                              className={fieldClassName}
                            >
                              <option value="">{copy.preferNot}</option>
                              {budgetOptions.map((option) => (
                                <option key={option} value={option}>
                                  {formatBudgetRange(copy.budgets[option], form.currency)}
                                </option>
                              ))}
                            </select>
                          </label>
                        )}
                      </div>

                      {!isMentorship && (
                        <div>
                          <label className="block text-sm font-medium text-gray-800">
                            {extraCopy.currency}
                            <select name="currency" value={form.currency} className={fieldClassName}
                              onChange={(event) => {
                                const currency = resolveBudgetCurrency(event.target.value);
                                setForm((current) => ({ ...current, currency, budget: "" }));
                              }}>
                              {Object.entries(budgetSymbols).map(([code, symbol]) => (
                                <option key={code} value={code}>{code} ({symbol})</option>
                              ))}
                            </select>
                          </label>
                          <p className="mt-2 text-sm leading-relaxed text-gray-500">{extraCopy.budgetHint}</p>
                        </div>
                      )}
                      <label className="block text-sm font-medium text-gray-800">
                        {extraCopy.timeZone} <span className="text-gray-500">({copy.optional})</span>
                        <input name="timeZone" value={form.timeZone} maxLength={80} placeholder={extraCopy.timeZoneHint}
                          className={fieldClassName} onChange={(event) => updateField("timeZone", event.target.value)} />
                      </label>
                    </div>
                  </details>

                  <label className="flex cursor-pointer items-start gap-3 rounded-2xl bg-gray-50 p-4 text-sm leading-relaxed text-gray-600">
                    <input
                      name="consent"
                      type="checkbox"
                      required
                      checked={form.consent}
                      onChange={(event) =>
                        updateField("consent", event.target.checked)
                      }
                      className="mt-1 h-4 w-4 shrink-0 accent-black"
                    />
                    <span>
                      {copy.consent}{" "}
                      <Link
                        href="/privacy-policy"
                        className="font-medium text-black underline decoration-black/20 underline-offset-4 hover:decoration-black"
                      >
                        {copy.privacy}
                      </Link>
                      .
                    </span>
                  </label>

                  {status === "error" ? (
                    <div
                      role="alert"
                      className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm leading-relaxed text-red-900"
                    >
                      {copy.error}
                    </div>
                  ) : null}

                  <Button
                    type="submit"
                    disabled={status === "submitting"}
                    className="h-12 w-full rounded-full text-base sm:w-auto sm:px-7"
                  >
                    {status === "submitting"
                      ? copy.sending
                      : isIntroRequest
                        ? introCopy.submit
                        : isMentorship
                        ? copy.sendMentorship
                        : copy.sendProject}
                    {status !== "submitting" ? (
                      <ArrowRight aria-hidden="true" className="ml-2 h-4 w-4" />
                    ) : null}
                  </Button>
                </form>
              </>
            )}
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
