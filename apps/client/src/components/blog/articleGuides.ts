import type { VisibleBlogSlug } from "@/data/blogData";
import type { Locale } from "@/i18n/config";

type Copy = Record<Locale, string>;

// Each guide should lead to two published articles and a relevant project brief.
// The service keys also preselect the need on the enquiry form.
export const articleServices = {
  "power-bi-consulting": {
    href: "/services/power-bi-consulting",
    en: "Power BI consulting", el: "Συμβουλευτική Power BI", de: "Power BI-Beratung",
  },
  "ai-automation": {
    href: "/services/ai-automation",
    en: "AI workflow automation", el: "Αυτοματισμοί με AI", de: "KI-Automatisierung",
  },
  "website-app-development": {
    href: "/services/web-development-seo",
    en: "Web development", el: "Ανάπτυξη ιστοσελίδων και εφαρμογών", de: "Webentwicklung",
  },
  "data-strategy-governance": {
    href: "/services/data-strategy-cloud",
    en: "Data strategy", el: "Στρατηγική δεδομένων", de: "Datenstrategie",
  },
  "ai-governance-literacy-adoption": {
    href: "/services#ai-governance-literacy-adoption",
    en: "AI governance", el: "Διακυβέρνηση AI", de: "KI-Governance",
  },
  "data-career-enablement-mentorship": {
    href: "/services/training-mentorship",
    en: "Team training", el: "Εκπαίδευση ομάδων", de: "Teamschulungen",
  },
  "mlops-model-monitoring": {
    href: "/services#mlops-model-monitoring",
    en: "MLOps and monitoring", el: "MLOps και παρακολούθηση", de: "MLOps und Monitoring",
  },
  "predictive-analytics-machine-learning": {
    href: "/services#predictive-analytics-machine-learning",
    en: "Predictive analytics", el: "Προγνωστική ανάλυση", de: "Prädiktive Analysen",
  },
};

interface ArticleGuide extends Copy {
  service: keyof typeof articleServices;
  related: [VisibleBlogSlug, VisibleBlogSlug];
  example?: Copy & { href: string };
  practice?: { question: Copy; answer: Copy };
  application?: Copy & { href: string };
  // Specialist service pages are currently published in English only.
  specialist?: { href: string; label: string };
}

export const articleGuides: Record<VisibleBlogSlug, ArticleGuide> = {
  "power-bi-consulting-dashboards-business-infrastructure": {
    en: "When Excel and Power BI disagree, compare the refresh times and record IDs first. If the rows match, check the model relationships and DAX measures.",
    el: "Όταν Excel και Power BI διαφωνούν, συγκρίνετε πρώτα τις ώρες ανανέωσης και τα αναγνωριστικά των εγγραφών. Αν οι γραμμές συμφωνούν, ελέγξτε τις σχέσεις και τα μέτρα DAX.",
    de: "Weichen Excel und Power BI voneinander ab, vergleichen Sie zuerst Datenstand und Datensatz-IDs. Stimmen die Zeilen überein, prüfen Sie Beziehungen und DAX-Measures.",
    service: "power-bi-consulting",
    related: ["dashboard-requirements-before-power-bi-build", "data-quality-checklist-analytics-projects"],
    specialist: { href: "/services/dataverse-power-bi-reporting", label: "How we connect Microsoft Dataverse to Power BI" },
    application: {
      href: "/services/power-bi-consulting#buyer-question",
      en: "Reconcile Excel and Power BI sales by invoice date",
      el: "Συμφωνία πωλήσεων σε Excel και Power BI με βάση την ημερομηνία τιμολόγησης",
      de: "Umsätze in Excel und Power BI nach Rechnungsdatum abgleichen",
    },
  },
  "semantic-modeling-power-bi-clean-models": {
    en: "For orders with several items, sum each line’s net amount and count distinct order IDs. Repeating the order total on each line turns €150 of sales into €250 in this example.",
    el: "Για παραγγελίες με πολλά είδη, αθροίστε την καθαρή αξία κάθε γραμμής και μετρήστε τους μοναδικούς κωδικούς παραγγελίας. Η επανάληψη του συνόλου ανά γραμμή μετατρέπει τα 150 € σε 250 € στο παράδειγμα.",
    de: "Summieren Sie die Nettobeträge der einzelnen Positionen und zählen Sie eindeutige Bestellnummern. Wer die Auftragssumme je Position addiert, kommt im Beispiel auf 250 € statt 150 €.",
    service: "power-bi-consulting",
    related: ["power-bi-consulting-dashboards-business-infrastructure", "kpi-dictionary-business-intelligence"],
    example: {
      href: "/case-studies/risenfire-workforce-reporting",
      en: "How a Power BI model connects Dataverse records to Risenfire’s workload reports",
      el: "Πώς ένα μοντέλο Power BI συνδέει τα δεδομένα του Dataverse με τις αναφορές φόρτου εργασίας της Risenfire",
      de: "Wie ein Power-BI-Modell Dataverse-Daten für die Auslastungsberichte von Risenfire aufbereitet",
    },
    specialist: { href: "/services/power-bi-performance-audit", label: "What a Power BI performance audit covers when a report is slow" },
  },
  "dashboard-requirements-before-power-bi-build": {
    en: "Before building a Power BI dashboard, identify the decision, user and source for each KPI. Write down an expected result and the filters needed to reproduce it.",
    el: "Πριν φτιάξετε ένα dashboard στο Power BI, ορίστε για κάθε KPI ποιος το χρησιμοποιεί, για ποια απόφαση και από ποια πηγή. Καταγράψτε ένα αναμενόμενο αποτέλεσμα και τα φίλτρα που το δίνουν.",
    de: "Klären Sie für jede Kennzahl, wer sie für welche Entscheidung benötigt und woher die Daten stammen. Halten Sie einen Sollwert und die zugehörigen Filter fest.",
    service: "power-bi-consulting",
    related: ["kpi-dictionary-business-intelligence", "analytics-roadmap-first-90-days"],
    example: {
      href: "/case-studies/risenfire-workforce-reporting",
      en: "See how Risenfire tracks scheduled hours and remaining capacity in Power BI",
      el: "Πώς η Risenfire παρακολουθεί τις προγραμματισμένες ώρες και τη διαθεσιμότητα της ομάδας στο Power BI",
      de: "Wie Risenfire geplante Stunden und freie Kapazitäten in Power BI erfasst",
    },
  },
  "data-strategy-before-ai-better-foundations": {
    en: "Pick one task for AI and trace the data it needs. Identify the approved source, who can access it, who checks the result and what happens when the source changes.",
    el: "Επιλέξτε μία εργασία για την AI και εντοπίστε τα δεδομένα που χρειάζεται. Ορίστε εγκεκριμένη πηγή, δικαιώματα πρόσβασης, υπεύθυνο ελέγχου και διαδικασία για αλλαγές στην πηγή.",
    de: "Wählen Sie eine KI-Aufgabe und verfolgen Sie die benötigten Daten bis zur Quelle. Klären Sie Zugriffsrechte, Ergebnisprüfung und den Umgang mit Änderungen an der Quelle.",
    service: "data-strategy-governance",
    related: ["data-quality-checklist-analytics-projects", "ai-consulting-greek-businesses-practical-use-cases"],
  },
  "ai-consulting-greek-businesses-practical-use-cases": {
    en: "A useful first AI pilot for a Greek business is sorting support requests in Greek. Test it on past requests, compare the routing with staff decisions and review uncertain cases.",
    el: "Για μια πρώτη δοκιμή AI, ταξινομήστε αιτήματα υποστήριξης στα ελληνικά. Χρησιμοποιήστε παλιά αιτήματα, συγκρίνετε τη δρομολόγηση με τις αποφάσεις της ομάδας και ελέγξτε τις αμφίβολες περιπτώσεις.",
    de: "Ein möglicher KI-Pilot für griechische Unternehmen ist die Zuordnung griechischsprachiger Supportanfragen. Vergleichen Sie Testfälle mit früheren Entscheidungen des Teams und prüfen Sie Zweifelsfälle.",
    service: "ai-automation",
    related: ["ai-document-workflows-professional-services", "ai-literacy-teams-adopt-ai-without-operational-risk"],
  },
  "website-web-app-development-greece-business-needs": {
    en: "A service website can explain the offer and collect enquiries. A web app makes sense when customers need to check availability, manage orders or complete a booking.",
    el: "Μια ιστοσελίδα αρκεί για την παρουσίαση υπηρεσιών και τη συλλογή αιτημάτων. Μια web εφαρμογή έχει νόημα όταν οι πελάτες ελέγχουν διαθεσιμότητα, διαχειρίζονται παραγγελίες ή κάνουν κράτηση.",
    de: "Eine Website kann Leistungen erklären und Anfragen erfassen. Eine Web-App lohnt sich, wenn Kunden Verfügbarkeiten prüfen, Bestellungen verwalten oder Buchungen abschließen möchten.",
    service: "website-app-development",
    related: ["internal-tools-vs-saas-build-buy", "analytics-roadmap-first-90-days"],
    example: {
      href: "/projects/paroli-direct-ordering",
      en: "Explore the PAROLI ordering demo from menu to checkout",
      el: "Δείτε το παράδειγμα παραγγελίας στο PAROLI, από το μενού μέχρι το ταμείο",
      de: "Die PAROLI-Bestelldemo von der Speisekarte bis zur Kasse ansehen",
    },
    application: {
      href: "/services/web-development-seo#buyer-question",
      en: "Compare a booking link with a customer portal",
      el: "Συγκρίνετε έναν σύνδεσμο κράτησης με μια πύλη πελατών",
      de: "Buchungslink und Kundenportal vergleichen",
    },
  },
  "kpi-dictionary-business-intelligence": {
    en: "A KPI dictionary records the formula, source, exclusions and owner for each metric. In this example, excluding overdue open shipments raises the on-time rate from 87.5% to 91.3%.",
    el: "Ένα λεξικό KPI ορίζει τύπο, πηγή, εξαιρέσεις και υπεύθυνο για κάθε δείκτη. Στο παράδειγμα, αν εξαιρεθούν οι εκπρόθεσμες εκκρεμείς αποστολές, το ποσοστό έγκαιρης παράδοσης ανεβαίνει από 87,5% σε 91,3%.",
    de: "Ein KPI-Verzeichnis hält Formel, Quelle, Ausschlüsse und Zuständigkeit fest. Im Beispiel steigt die Lieferpünktlichkeit von 87,5 % auf 91,3 %, wenn offene, überfällige Sendungen entfallen.",
    service: "power-bi-consulting",
    related: ["dashboard-requirements-before-power-bi-build", "data-governance-gdpr-scale-analytics-control"],
    example: {
      href: "/projects/subscription-bizops-dashboard",
      en: "Explore subscription and retention metrics in a dashboard with synthetic data",
      el: "Δείτε δείκτες συνδρομών και διατήρησης πελατών σε dashboard με συνθετικά δεδομένα",
      de: "Abo- und Kundenbindungskennzahlen im Dashboard mit synthetischen Daten ansehen",
    },
  },
  "data-quality-checklist-analytics-projects": {
    en: "Compare row counts before and after each join, check for missing IDs and reconcile one total to the source. Assign someone to investigate any difference before the next refresh.",
    el: "Συγκρίνετε το πλήθος γραμμών πριν και μετά από κάθε ένωση, ελέγξτε για κενά αναγνωριστικά και αντιπαραβάλετε ένα σύνολο με την πηγή. Ορίστε ποιος ερευνά τυχόν διαφορές πριν την επόμενη ανανέωση.",
    de: "Vergleichen Sie die Zeilenzahl vor und nach jedem Join, prüfen Sie fehlende IDs und gleichen Sie eine Summe mit der Quelle ab. Legen Sie fest, wer Abweichungen vor der nächsten Aktualisierung klärt.",
    service: "data-strategy-governance",
    related: ["semantic-modeling-power-bi-clean-models", "cloud-data-warehouse-vs-spreadsheets"],
    example: {
      href: "/case-studies/iaea-scientific-analysis",
      en: "Explore how a Power BI demo compares laboratory measurements by location, date and accuracy",
      el: "Δείτε πώς ένα παράδειγμα Power BI συγκρίνει εργαστηριακές μετρήσεις ανά τοποθεσία, ημερομηνία και ακρίβεια",
      de: "Wie eine Power BI-Demo Messwerte nach Standort, Datum und Genauigkeit vergleicht",
    },
    application: {
      href: "/services/data-strategy-cloud#buyer-question",
      en: "Avoid counting the same CRM and ERP order twice",
      el: "Πώς να αποφύγετε τη διπλή καταμέτρηση παραγγελιών σε CRM και ERP",
      de: "Doppelzählungen von Aufträgen in CRM und ERP vermeiden",
    },
  },
  "analytics-roadmap-first-90-days": {
    en: "In month one, map the reports people use. In month two, choose one recurring problem and define a test. In month three, deliver the fix and name the person who will maintain it.",
    el: "Τον πρώτο μήνα καταγράψτε τις αναφορές που χρησιμοποιεί η ομάδα. Τον δεύτερο επιλέξτε ένα συχνό πρόβλημα και ορίστε έναν έλεγχο. Τον τρίτο παραδώστε τη λύση και ορίστε υπεύθυνο συντήρησης.",
    de: "Erfassen Sie im ersten Monat genutzte Berichte. Wählen Sie im zweiten Monat ein wiederkehrendes Problem und einen Test. Liefern Sie im dritten Monat die Lösung und benennen Sie eine Ansprechperson für die Pflege.",
    service: "data-strategy-governance",
    related: ["dashboard-requirements-before-power-bi-build", "data-strategy-before-ai-better-foundations"],
    example: {
      href: "/case-studies/ifc-talent-strategy",
      en: "See a recruitment reporting example that follows applications from the funnel to individual records",
      el: "Δείτε ένα παράδειγμα αναφοράς προσλήψεων από τα στάδια επιλογής έως τις μεμονωμένες αιτήσεις",
      de: "Beispiel für einen Recruiting-Bericht vom Auswahlprozess bis zur einzelnen Bewerbung",
    },
  },
  "data-governance-gdpr-scale-analytics-control": {
    en: "For each analytics dataset, record its purpose, owner, sensitive fields and access rules. Set a review date for permissions and document how long the team keeps the data.",
    el: "Για κάθε σύνολο δεδομένων καταγράψτε σκοπό, υπεύθυνο, ευαίσθητα πεδία και κανόνες πρόσβασης. Ορίστε ημερομηνία επανελέγχου δικαιωμάτων και τεκμηριώστε τον χρόνο διατήρησης.",
    de: "Dokumentieren Sie für jeden Datensatz Zweck, Zuständigkeit, sensible Felder und Zugriffsregeln. Legen Sie fest, wann Sie Berechtigungen prüfen und wie lange Sie die Daten aufbewahren.",
    service: "data-strategy-governance",
    related: ["ai-assistant-governance-company-policy", "kpi-dictionary-business-intelligence"],
    example: {
      href: "/case-studies/unicef-audit-compliance",
      en: "Explore a Power BI audit dashboard built with synthetic data",
      el: "Δείτε ένα dashboard ελέγχων στο Power BI με συνθετικά δεδομένα",
      de: "Ein Power-BI-Dashboard für Audits mit synthetischen Daten ansehen",
    },
  },
  "cloud-data-warehouse-vs-spreadsheets": {
    en: "A warehouse becomes useful when teams repeatedly merge the same files or disagree over formulas. Move one recurring calculation first and compare the result with a closed reporting period.",
    el: "Μια αποθήκη δεδομένων βοηθά όταν οι ομάδες ενώνουν συνεχώς τα ίδια αρχεία ή διαφωνούν για τους τύπους. Μεταφέρετε πρώτα έναν επαναλαμβανόμενο υπολογισμό και ελέγξτε τον σε κλεισμένη περίοδο.",
    de: "Ein Data Warehouse lohnt sich, wenn Teams immer wieder dieselben Dateien zusammenführen oder über Formeln streiten. Übertragen Sie eine Berechnung und prüfen Sie sie für eine abgeschlossene Periode.",
    service: "data-strategy-governance",
    related: ["data-quality-checklist-analytics-projects", "internal-tools-vs-saas-build-buy"],
    practice: {
      question: {
        en: "Can you reproduce last month’s sales total?",
        el: "Μπορείτε να υπολογίσετε ξανά τις πωλήσεις του περασμένου μήνα;",
        de: "Können Sie den Umsatz des Vormonats nachvollziehen?",
      },
      answer: {
        en: "Suppose the spreadsheet shows €9,700 and the warehouse shows €10,000. Export the invoice IDs and credit notes for the same dates from both systems. If a €300 credit note is missing from the warehouse, check which date the import uses. Rerun the import and compare each invoice before retiring the spreadsheet.",
        el: "Ας υποθέσουμε ότι το φύλλο υπολογισμού δείχνει 9.700 € και η αποθήκη δεδομένων 10.000 €. Εξαγάγετε τους αριθμούς τιμολογίων και τα πιστωτικά της ίδιας περιόδου και από τα δύο συστήματα. Αν λείπει από την αποθήκη ένα πιστωτικό 300 €, ελέγξτε ποια ημερομηνία χρησιμοποιείται κατά την εισαγωγή. Επαναλάβετε την εισαγωγή και συγκρίνετε κάθε τιμολόγιο πριν αποσύρετε το φύλλο.",
        de: "Angenommen, die Tabelle zeigt 9.700 € und das Data Warehouse 10.000 €. Exportieren Sie aus beiden Systemen die Rechnungsnummern und Gutschriften für denselben Zeitraum. Fehlt im Warehouse eine Gutschrift über 300 €, prüfen Sie, welches Datum der Import verwendet. Wiederholen Sie den Import und gleichen Sie jede Rechnung ab, bevor Sie die Tabelle ablösen.",
      },
    },
    specialist: { href: "/services/microsoft-fabric-migration", label: "How to plan a reporting migration to Microsoft Fabric" },
  },
  "internal-tools-vs-saas-build-buy": {
    en: "Buy SaaS when a standard tool fits the workflow. Consider a custom app when manual workarounds are costly. Compare licensing and integration costs with development, hosting and maintenance.",
    el: "Επιλέξτε SaaS όταν ένα έτοιμο εργαλείο καλύπτει τη διαδικασία. Εξετάστε ειδική εφαρμογή όταν οι χειροκίνητες λύσεις κοστίζουν. Συγκρίνετε άδειες και διασυνδέσεις με ανάπτυξη, φιλοξενία και συντήρηση.",
    de: "Kaufen Sie SaaS, wenn eine Standardlösung zum Ablauf passt. Bei teuren manuellen Umwegen lohnt sich ein Vergleich der Lizenz- und Integrationskosten mit Entwicklung, Hosting und Wartung.",
    service: "website-app-development",
    related: ["website-web-app-development-greece-business-needs", "cloud-data-warehouse-vs-spreadsheets"],
    example: {
      href: "/projects/category/web-apps-dashboards",
      en: "Compare interactive web apps and dashboard examples",
      el: "Συγκρίνετε παραδείγματα διαδραστικών εφαρμογών και dashboards",
      de: "Beispiele für interaktive Web-Apps und Dashboards vergleichen",
    },
  },
  "ai-document-workflows-professional-services": {
    en: "Start with one document type. For example, extract the invoice number, date and total, show the source beside each value and send missing or conflicting fields to a reviewer.",
    el: "Ξεκινήστε με έναν τύπο εγγράφου. Για τιμολόγια, εξαγάγετε αριθμό, ημερομηνία και σύνολο, δείξτε την πηγή δίπλα σε κάθε τιμή και παραπέμψτε κενά ή αντιφάσεις για έλεγχο.",
    de: "Beginnen Sie mit einem Dokumenttyp. Erfassen Sie bei Rechnungen Nummer, Datum und Summe, zeigen Sie die Fundstelle für jeden Wert und geben Sie fehlende oder widersprüchliche Angaben zur Prüfung weiter.",
    service: "ai-automation",
    related: ["prompt-workflow-design-business-teams", "model-monitoring-ai-workflows"],
    specialist: { href: "/services/ai-document-processing", label: "How we scope document extraction and human review" },
    application: {
      href: "/services/ai-automation#buyer-question",
      en: "See how a €50 discrepancy reaches the approver",
      el: "Πώς φτάνει μια διαφορά 50 € στον υπεύθυνο έγκρισης",
      de: "So gelangt eine Abweichung von 50 € zur Freigabe",
    },
  },
  "prompt-workflow-design-business-teams": {
    en: "A reusable prompt names the source, required inputs, output format and review criteria. Test what happens when a field is missing and specify who resolves the gap.",
    el: "Ένα επαναχρησιμοποιήσιμο prompt ορίζει πηγή, απαιτούμενα στοιχεία, μορφή αποτελέσματος και κριτήρια ελέγχου. Δοκιμάστε τι γίνεται όταν λείπει ένα πεδίο και ορίστε ποιος το συμπληρώνει.",
    de: "Ein wiederverwendbarer Prompt benennt Quelle, nötige Eingaben, Ausgabeformat und Prüfkriterien. Testen Sie, was bei einem fehlenden Feld passiert und wer die Lücke klärt.",
    service: "ai-automation",
    related: ["ai-document-workflows-professional-services", "ai-assistant-governance-company-policy"],
    practice: {
      question: {
        en: "How do you stop a draft from inventing a deadline?",
        el: "Πώς αποφεύγετε μια ανύπαρκτη προθεσμία στο προσχέδιο;",
        de: "Wie verhindern Sie erfundene Fristen im Entwurf?",
      },
      answer: {
        en: "Try this prompt on meeting notes. “For each action, list the owner, due date and exact supporting sentence. Write ‘unconfirmed’ for missing details. Leave the draft for review.” Remove one deadline from a test copy. The reviewer should see ‘unconfirmed’ beside that action and check with the owner before publishing.",
        el: "Δοκιμάστε την εξής οδηγία σε πρακτικά συνάντησης. «Για κάθε ενέργεια γράψε τον υπεύθυνο, την προθεσμία και την ακριβή πρόταση που τα τεκμηριώνει. Όπου λείπει στοιχείο, γράψε “προς επιβεβαίωση”. Άφησε το προσχέδιο για έλεγχο.» Αφαιρέστε μία ημερομηνία από ένα δοκιμαστικό αντίγραφο. Ο ελεγκτής πρέπει να δει την ένδειξη «προς επιβεβαίωση» και να ρωτήσει τον υπεύθυνο πριν από τη δημοσίευση.",
        de: "Testen Sie diesen Prompt mit einem Besprechungsprotokoll. „Nenne für jede Aufgabe die zuständige Person, die Frist und den genauen Satz als Beleg. Schreibe bei fehlenden Angaben ‚unbestätigt‘. Lege den Entwurf zur Prüfung vor.“ Entfernen Sie eine Frist aus einer Testkopie. Bei der Prüfung sollte dort „unbestätigt“ stehen. Klären Sie den Termin vor der Veröffentlichung mit der zuständigen Person.",
      },
    },
    application: {
      href: "/services/content-operations-digital-products#buyer-question",
      en: "Turn a webinar into a course, exercise and reusable guide",
      el: "Μετατρέψτε ένα webinar σε μάθημα, άσκηση και πρακτικό οδηγό",
      de: "Aus einem Webinar einen Kurs mit Übung und Leitfaden entwickeln",
    },
  },
  "ai-assistant-governance-company-policy": {
    en: "An AI assistant policy should name permitted tools and data, define which outputs need approval and tell staff where to report mistakes. Include an example for each role.",
    el: "Η πολιτική για βοηθούς AI πρέπει να ορίζει επιτρεπόμενα εργαλεία και δεδομένα, ποια αποτελέσματα χρειάζονται έγκριση και πού αναφέρονται τα λάθη. Δώστε ένα παράδειγμα για κάθε ρόλο.",
    de: "Eine Richtlinie für KI-Assistenten sollte erlaubte Tools und Daten, Freigaben und Meldewege für Fehler benennen. Ergänzen Sie für jede Rolle ein Beispiel.",
    service: "ai-governance-literacy-adoption",
    related: ["ai-literacy-teams-adopt-ai-without-operational-risk", "data-governance-gdpr-scale-analytics-control"],
  },
  "predictive-analytics-forecasting-mistakes": {
    en: "Define when the forecast must arrive and what it will change. A staffing forecast delivered after the roster closes can be accurate and still miss its purpose.",
    el: "Ορίστε πότε χρειάζεται η πρόβλεψη και ποια απόφαση θα επηρεάσει. Μια ακριβής πρόβλεψη στελέχωσης φτάνει αργά αν το πρόγραμμα βαρδιών έχει ήδη κλείσει.",
    de: "Klären Sie, wann die Prognose vorliegen und welche Entscheidung sie beeinflussen soll. Selbst eine präzise Personalprognose kommt nach Abschluss der Schichtplanung zu spät.",
    service: "predictive-analytics-machine-learning",
    related: ["data-quality-checklist-analytics-projects", "model-monitoring-ai-workflows"],
  },
  "ai-literacy-teams-adopt-ai-without-operational-risk": {
    en: "Teach each team to check an AI answer against its source. Give them a flawed draft, ask them to flag unsupported claims and practise escalating the cases they cannot verify.",
    el: "Εκπαιδεύστε κάθε ομάδα να ελέγχει τις απαντήσεις AI με βάση την πηγή. Δώστε ένα προσχέδιο με λάθη και ζητήστε να εντοπίσουν ατεκμηρίωτους ισχυρισμούς και να παραπέμψουν όσα δεν επαληθεύονται.",
    de: "Lassen Sie jedes Team eine KI-Antwort mit der Quelle vergleichen. Geben Sie einen fehlerhaften Entwurf vor und üben Sie, unbelegte Aussagen zu erkennen und offene Fragen weiterzugeben.",
    service: "data-career-enablement-mentorship",
    related: ["ai-assistant-governance-company-policy", "prompt-workflow-design-business-teams"],
    practice: {
      question: {
        en: "Can your team spot an unsupported promise?",
        el: "Μπορεί η ομάδα σας να εντοπίσει μια υπόσχεση χωρίς τεκμηρίωση;",
        de: "Erkennt Ihr Team ein unbelegtes Versprechen?",
      },
      answer: {
        en: "Give the team a fictional support note that says “We’ll check stock on Friday” and a draft reply that says “Your order ships on Friday.” Ask each reviewer to underline the unsupported claim, rewrite the reply and name the person who could confirm a shipping date. Compare answers before using the workflow with customers.",
        el: "Δώστε στην ομάδα ένα υποθετικό σημείωμα που γράφει «Την Παρασκευή θα ελέγξουμε το απόθεμα» και μια πρόχειρη απάντηση που γράφει «Η παραγγελία σας αποστέλλεται την Παρασκευή». Ζητήστε από κάθε άτομο να υπογραμμίσει την ατεκμηρίωτη υπόσχεση, να ξαναγράψει την απάντηση και να υποδείξει ποιος μπορεί να επιβεβαιώσει την ημερομηνία αποστολής. Συγκρίνετε τις απαντήσεις πριν εφαρμόσετε τη διαδικασία με πελάτες.",
        de: "Geben Sie dem Team eine erfundene Servicenotiz mit dem Satz „Am Freitag prüfen wir den Bestand“ und einen Antwortentwurf mit „Ihre Bestellung wird am Freitag versandt“. Lassen Sie alle die unbelegte Zusage markieren, die Antwort umformulieren und benennen, wer den Versandtermin bestätigen kann. Vergleichen Sie die Antworten vor dem Einsatz im Kundenkontakt.",
      },
    },
    application: {
      href: "/services/training-mentorship#buyer-question",
      en: "Choose between a team workshop and individual mentoring",
      el: "Πότε χρειάζεται ομαδικό σεμινάριο και πότε ατομικό mentoring",
      de: "Zwischen Teamworkshop und Einzelmentoring wählen",
    },
  },
  "mlops-small-mid-sized-teams-productionize-ai": {
    en: "For one recurring model run, record the code version, input snapshot and expected output. Schedule the run, log failures and name the person who can rerun it.",
    el: "Για μία τακτική εκτέλεση μοντέλου καταγράψτε την έκδοση κώδικα, τα δεδομένα εισόδου και το αναμενόμενο αποτέλεσμα. Προγραμματίστε την εκτέλεση, καταγράψτε σφάλματα και ορίστε υπεύθυνο επανεκτέλεσης.",
    de: "Dokumentieren Sie für einen regelmäßigen Modelllauf Codeversion, Datenstand und erwartetes Ergebnis. Planen Sie den Lauf, protokollieren Sie Fehler und legen Sie fest, wer ihn wiederholen kann.",
    service: "mlops-model-monitoring",
    related: ["model-monitoring-ai-workflows", "predictive-analytics-forecasting-mistakes"],
  },
  "model-monitoring-ai-workflows": {
    en: "Track input changes, output errors, latency and cost. Review a sample of results each week and agree in advance which failures should pause the workflow.",
    el: "Παρακολουθήστε αλλαγές στα δεδομένα εισόδου, λάθη στα αποτελέσματα, καθυστέρηση και κόστος. Ελέγχετε δείγμα κάθε εβδομάδα και ορίστε εκ των προτέρων ποια σφάλματα διακόπτουν τη ροή.",
    de: "Beobachten Sie Änderungen der Eingaben, Fehler, Latenz und Kosten. Prüfen Sie wöchentlich eine Stichprobe und vereinbaren Sie vorab, bei welchen Fehlern Sie den Ablauf anhalten.",
    service: "mlops-model-monitoring",
    related: ["mlops-small-mid-sized-teams-productionize-ai", "prompt-workflow-design-business-teams"],
    practice: {
      question: {
        en: "When should an invoice workflow pause?",
        el: "Πότε πρέπει να σταματά η αυτόματη επεξεργασία τιμολογίων;",
        de: "Wann sollte die automatische Rechnungsverarbeitung pausieren?",
      },
      answer: {
        en: "In a test batch of 50 invoices, suppose two totals differ from the source. That is a 4% error rate in this sample. Hold both invoices for review. If the errors share a supplier layout, route that layout to a person until the team fixes the extraction and reruns the failed cases. Set the pause rule with the finance team before launch.",
        el: "Σε μια δοκιμή με 50 τιμολόγια, υποθέστε ότι δύο σύνολα διαφέρουν από το πρωτότυπο. Το ποσοστό σφάλματος στο δείγμα είναι 4%. Κρατήστε και τα δύο τιμολόγια για έλεγχο. Αν έχουν την ίδια διάταξη προμηθευτή, παραπέμψτε όλα τα τιμολόγια αυτής της μορφής σε υπάλληλο μέχρι να διορθωθεί η εξαγωγή και να επανελεγχθούν οι δύο περιπτώσεις. Συμφωνήστε τον κανόνα διακοπής με το λογιστήριο πριν από την έναρξη.",
        de: "Angenommen, bei einem Test mit 50 Rechnungen weichen zwei Beträge vom Original ab. Die Fehlerquote in dieser Stichprobe beträgt 4 %. Halten Sie beide Rechnungen zur Prüfung zurück. Nutzen beide dieselbe Lieferantenvorlage, lassen Sie alle Rechnungen dieser Vorlage manuell prüfen, bis das Team die Extraktion korrigiert und die Fehlerfälle erneut getestet hat. Vereinbaren Sie die Stoppregel vorab mit der Buchhaltung.",
      },
    },
    specialist: { href: "/us/ai-automation", label: "Plan an AI automation pilot with human review for a US team" },
  },
};
