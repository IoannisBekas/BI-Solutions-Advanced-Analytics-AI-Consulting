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
    en: "Can a 40-hour job fit next week? In this fictional example, compare refresh times and booking IDs before changing relationships or DAX.",
    el: "Χωράει μια εργασία 40 ωρών την επόμενη εβδομάδα; Σε αυτό το υποθετικό παράδειγμα ελέγξτε πρώτα χρόνους ανανέωσης και κωδικούς κρατήσεων και μετά τις σχέσεις ή το DAX.",
    de: "Passt nächste Woche ein Auftrag mit 40 Stunden in den Plan? Vergleichen Sie im fiktiven Beispiel zuerst Datenstand und Buchungsnummern, dann Beziehungen und DAX.",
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
    en: "Two orders worth €150 can show up as €250 if each item repeats the order total. Test a product filter and check which rows your DAX measure adds up.",
    el: "Δύο παραγγελίες αξίας 150 € γίνονται 250 € αν το σύνολο επαναλαμβάνεται σε κάθε είδος. Δοκιμάστε ένα φίλτρο προϊόντος και ελέγξτε ποιες γραμμές αθροίζει το μέτρο DAX.",
    de: "Zwei Aufträge über 150 € ergeben 250 €, wenn die Auftragssumme je Position wiederholt wird. Prüfen Sie mit einem Produktfilter, welche Zeilen das DAX-Measure summiert.",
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
    en: "Pick one decision and its owner. Write down the source, calculation, filters and expected result for one KPI. Try the capacity worksheet to test next week’s schedule.",
    el: "Επιλέξτε μία απόφαση και έναν υπεύθυνο. Καταγράψτε την πηγή, τον υπολογισμό, τα φίλτρα και το αναμενόμενο αποτέλεσμα για έναν δείκτη. Δοκιμάστε το φύλλο υπολογισμού φόρτου.",
    de: "Legen Sie Entscheidung und Zuständigkeit fest. Dokumentieren Sie Quelle, Berechnung, Filter und Sollwert für eine Kennzahl. Testen Sie den Wochenplan im Arbeitsblatt.",
    service: "power-bi-consulting",
    related: ["kpi-dictionary-business-intelligence", "analytics-roadmap-first-90-days"],
    specialist: { href: "/services/dataverse-power-bi-reporting", label: "Plan a dashboard with Dataverse records" },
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
    en: "An import can match the row count and total yet drop an invoice. Compare invoice IDs and how often each occurs before you refresh the dashboard.",
    el: "Μια εισαγωγή μπορεί να δίνει σωστό πλήθος γραμμών και σύνολο, αλλά να λείπει τιμολόγιο. Ελέγξτε πόσες φορές εμφανίζεται κάθε κωδικός πριν ανανεώσετε την αναφορά.",
    de: "Zeilenzahl und Summe stimmen, trotzdem fehlt eine Rechnung. Prüfen Sie vor der Aktualisierung, wie oft jede Rechnungsnummer in Quelle und Import vorkommt.",
    service: "data-strategy-governance",
    related: ["semantic-modeling-power-bi-clean-models", "cloud-data-warehouse-vs-spreadsheets"],
    practice: {
      question: {
        en: "Three invoices and €200 in both files. What went wrong?",
        el: "Τρία τιμολόγια και 200 € και στα δύο αρχεία. Πού είναι το λάθος;",
        de: "Drei Rechnungen und 200 € in beiden Dateien. Wo liegt der Fehler?",
      },
      answer: {
        en: "Try an import with one row per invoice. The source lists A for €90, B for €55 and C for €55. A join produces A, B and B. Both files have three rows and total €200. Only two distinct invoice IDs survive the join.\n\nGroup each file by invoice ID and compare the counts for every ID in either file. Treat an absent ID as zero. B goes from 1 to 2 and C from 1 to 0. Check the join keys for both invoices and repeat the import. Publish only when each expected ID appears once and its amount matches the source.",
        el: "Δοκιμάστε μια εισαγωγή με μία γραμμή ανά τιμολόγιο. Στην πηγή υπάρχουν τα τιμολόγια A των 90 €, B των 55 € και C των 55 €. Μετά τη συνένωση βλέπετε A, B και B. Και τα δύο αρχεία έχουν τρεις γραμμές με σύνολο 200 €, αλλά στο δεύτερο υπάρχουν μόνο δύο διαφορετικοί κωδικοί.\n\nΟμαδοποιήστε κάθε αρχείο ανά κωδικό και συγκρίνετε τις εμφανίσεις όλων των κωδικών, βάζοντας μηδέν όπου κάποιος λείπει. Το B περνά από 1 σε 2 και το C από 1 σε 0. Ελέγξτε τα κλειδιά συνένωσης και για τα δύο τιμολόγια και επαναλάβετε την εισαγωγή. Δημοσιεύστε την αναφορά μόνο όταν κάθε αναμενόμενος κωδικός εμφανίζεται μία φορά με το ποσό της πηγής.",
        de: "Testen Sie einen Import mit einer Zeile pro Rechnung. In der Quelle stehen A über 90 €, B über 55 € und C über 55 €. Nach dem Join enthält die Tabelle A, B und B. Beide Dateien haben drei Zeilen und ergeben 200 €. Im Import bleiben nur zwei verschiedene Rechnungsnummern.\n\nGruppieren Sie beide Dateien nach Rechnungsnummer. Vergleichen Sie die Häufigkeit jeder Nummer aus beiden Listen und setzen Sie für fehlende Nummern eine Null ein. B steigt von 1 auf 2, C fällt von 1 auf 0. Prüfen Sie die Schlüssel für beide Rechnungen und wiederholen Sie den Import. Geben Sie den Bericht erst frei, wenn jede erwartete Nummer einmal mit dem richtigen Betrag vorkommt.",
      },
    },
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
    en: "When a manager changes branches, test the dashboard, old links and exports with the new role. Record which rows and fields each route exposes.",
    el: "Όταν ένας υπεύθυνος αλλάζει κατάστημα, ελέγξτε με τον νέο ρόλο την αναφορά, τους παλιούς συνδέσμους και τις εξαγωγές. Καταγράψτε ποιες γραμμές και ποια πεδία βλέπει.",
    de: "Wechselt eine Führungskraft die Filiale, prüfen Sie mit der neuen Rolle den Bericht, alte Links und den Export. Welche Zeilen und Felder bleiben sichtbar?",
    service: "data-strategy-governance",
    related: ["ai-assistant-governance-company-policy", "kpi-dictionary-business-intelligence"],
    practice: {
      question: {
        en: "What can a manager still see after a transfer?",
        el: "Τι βλέπει ο υπεύθυνος μετά τη μετακίνησή του σε άλλο κατάστημα;",
        de: "Welche Daten bleiben nach einem Filialwechsel sichtbar?",
      },
      answer: {
        en: "Set up eight fictional bookings for the North branch and five for South. In this example a manager may see booking dates and amounts for one branch. Customer names and phone numbers stay out of the report. Move a test account from North to South and sign in again.\n\nOpen the report from an old bookmark and make a fresh export. Expect five South bookings in each, with no contact fields. If the screen shows five rows but the export contains all 13, suspend that export. Record the role, date and result for each check so the report owner can repeat the test after the fix.",
        el: "Δημιουργήστε οκτώ δοκιμαστικές κρατήσεις για το κατάστημα Βορρά και πέντε για το κατάστημα Νότου. Στο παράδειγμα ο υπεύθυνος βλέπει μόνο ημερομηνίες και ποσά κρατήσεων για ένα κατάστημα. Η αναφορά δεν περιλαμβάνει ονόματα ή τηλέφωνα πελατών. Μεταφέρετε έναν δοκιμαστικό λογαριασμό από τον Βορρά στον Νότο και συνδεθείτε ξανά.\n\nΑνοίξτε την αναφορά από έναν παλιό σελιδοδείκτη και κάντε νέα εξαγωγή. Και στις δύο περιπτώσεις περιμένετε μόνο τις πέντε κρατήσεις του Νότου, χωρίς στοιχεία επικοινωνίας. Αν η οθόνη δείχνει πέντε γραμμές αλλά το αρχείο περιέχει και τις 13, απενεργοποιήστε προσωρινά την εξαγωγή. Καταγράψτε ρόλο, ημερομηνία και αποτέλεσμα ανά έλεγχο, ώστε ο υπεύθυνος της αναφοράς να τον επαναλάβει μετά τη διόρθωση.",
        de: "Legen Sie acht fiktive Buchungen für die Filiale Nord und fünf für Süd an. In diesem Beispiel darf die Filialleitung nur das Datum und den Betrag jeder Buchung der eigenen Filiale sehen. Namen und Telefonnummern gehören nicht in den Bericht. Wechseln Sie mit einem Testkonto von Nord nach Süd und melden Sie sich neu an.\n\nÖffnen Sie den Bericht über ein altes Lesezeichen und erstellen Sie einen neuen Export. Beide sollten nur die fünf Buchungen aus Süd und keine Kontaktfelder enthalten. Zeigt der Bericht fünf Zeilen, die Datei aber alle 13, sperren Sie den Export vorläufig. Halten Sie Rolle, Datum und Ergebnis je Prüfung fest, damit die zuständige Person den Test nach der Korrektur wiederholen kann.",
      },
    },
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
    en: "How much time does your team spend entering the same data twice? Compare a SaaS subscription with a custom tool over one year using the hours each option saves.",
    el: "Πόσο κοστίζει να περνάτε τις κρατήσεις δύο φορές; Συγκρίνετε το κόστος μιας συνδρομής SaaS και μιας εφαρμογής κατά παραγγελία για τον πρώτο χρόνο.",
    de: "Wie viel Zeit kostet die doppelte Dateneingabe? Vergleichen Sie die Kosten für SaaS und eine Eigenentwicklung im ersten Jahr anhand der eingesparten Arbeitsstunden.",
    service: "website-app-development",
    related: ["website-web-app-development-greece-business-needs", "cloud-data-warehouse-vs-spreadsheets"],
    practice: {
      question: {
        en: "How many hours of duplicate entry would justify a custom tool?",
        el: "Πόσες ώρες διπλής καταχώρισης δικαιολογούν μια εφαρμογή κατά παραγγελία;",
        de: "Ab wie vielen Stunden Doppelerfassung lohnt sich eine Eigenentwicklung?",
      },
      answer: {
        en: "Suppose a subscription costs €120 a month and staff spend six hours a month retyping bookings at €25 an hour. That costs €270 a month, or €3,240 in year one. A custom tool that eliminates retyping costs €2,700 to build plus €45 a month for hosting and support. Its first year also costs €3,240.\n\nWith other costs equal, four hours a month make the subscription €600 cheaper in year one. At eight hours, the custom tool saves €600. Time a month of real bookings, including changes and cancellations, before choosing.",
        el: "Ας υποθέσουμε ότι η συνδρομή κοστίζει 120 € τον μήνα και η ομάδα αφιερώνει έξι ώρες τον μήνα για να ξαναπερνά τις κρατήσεις, με κόστος 25 € την ώρα. Το σύνολο είναι 270 € τον μήνα, δηλαδή 3.240 € τον πρώτο χρόνο. Αν μια εφαρμογή εξαλείφει τη διπλή καταχώριση και κοστίζει 2.700 € για ανάπτυξη και 45 € τον μήνα για φιλοξενία και υποστήριξη, το κόστος του πρώτου έτους είναι επίσης 3.240 €.\n\nΜε τα υπόλοιπα κόστη ίδια, στις τέσσερις ώρες τον μήνα η συνδρομή συμφέρει κατά 600 € τον πρώτο χρόνο. Στις οκτώ ώρες η εφαρμογή εξοικονομεί 600 €. Πριν αποφασίσετε, μετρήστε για έναν μήνα τον χρόνο που απαιτούν οι πραγματικές κρατήσεις, οι αλλαγές και οι ακυρώσεις.",
        de: "Angenommen, das Abo kostet monatlich 120 €. Für die erneute Eingabe von Buchungen braucht das Team jeden Monat sechs Stunden zu je 25 €. Das ergibt monatlich 270 € und im ersten Jahr 3.240 €. Eine Eigenentwicklung ohne Doppelerfassung kostet einmalig 2.700 € und monatlich 45 € für Hosting und Support. Auch das ergibt im ersten Jahr 3.240 €.\n\nBei sonst gleichen Kosten ist das Abo mit vier Stunden pro Monat im ersten Jahr 600 € günstiger. Bei acht Stunden spart die Eigenentwicklung 600 €. Messen Sie einen Monat lang den Aufwand für echte Buchungen, einschließlich Änderungen und Stornierungen.",
      },
    },
    example: {
      href: "/projects/category/web-apps-dashboards",
      en: "Compare interactive web apps and dashboard examples",
      el: "Συγκρίνετε παραδείγματα διαδραστικών εφαρμογών και dashboards",
      de: "Beispiele für interaktive Web-Apps und Dashboards vergleichen",
    },
  },
  "ai-document-workflows-professional-services": {
    en: "An invoice exceeds the order by €50. Follow the exception through a review log and compare off-the-shelf software with a custom document workflow.",
    el: "Ένα τιμολόγιο υπερβαίνει την παραγγελία κατά 50 €. Δείτε το αρχείο ελέγχου και συγκρίνετε έτοιμο λογισμικό με μια προσαρμοσμένη ροή εγγράφων.",
    de: "Eine Rechnung liegt 50 € über der Bestellung. Verfolgen Sie den Vorgang im Prüfprotokoll und vergleichen Sie Standardsoftware mit einem eigenen Ablauf.",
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
    en: "Give support staff a rule they can apply to a real ticket. Specify what goes into the AI assistant, who checks the draft and who can approve an exception.",
    el: "Δώστε στην ομάδα υποστήριξης έναν κανόνα για τα αιτήματα πελατών. Ορίστε τι εισάγεται στον βοηθό AI, ποιος ελέγχει το κείμενο και ποιος εγκρίνει εξαιρέσεις.",
    de: "Welche Daten darf der Support in einen KI-Assistenten eingeben? Eine Beispielrichtlinie regelt die Prüfung von Antworten und die Freigabe von Ausnahmen.",
    service: "ai-governance-literacy-adoption",
    related: ["ai-literacy-teams-adopt-ai-without-operational-risk", "data-governance-gdpr-scale-analytics-control"],
    practice: {
      question: {
        en: "Can support staff paste a return request into an AI assistant?",
        el: "Μπορεί η ομάδα υποστήριξης να αντιγράψει ένα αίτημα επιστροφής στον βοηθό AI;",
        de: "Darf der Support eine Rückgabeanfrage in den KI-Assistenten kopieren?",
      },
      answer: {
        en: "Under this sample policy, the team can use the approved assistant to draft a reply from the published returns policy. The original ticket, order number and attachments stay in the support system. Try this prompt on the public text. “Draft a reply with a blank for the order number. Quote the sentence that sets the return window. If the policy gives no deadline, flag it for review.”\n\nThe agent checks the quote against the current policy and adds order details in the support system. If the deadline has passed, only the shift lead can approve an exception. Record that decision in the ticket before sending a reply.",
        el: "Σε αυτό το παράδειγμα πολιτικής, η ομάδα μπορεί να συντάξει μια πρόχειρη απάντηση με τον εγκεκριμένο βοηθό χρησιμοποιώντας τη δημοσιευμένη πολιτική επιστροφών. Το αρχικό αίτημα, ο αριθμός παραγγελίας και τα συνημμένα μένουν στο σύστημα υποστήριξης. Δοκιμάστε την ακόλουθη οδηγία με το δημόσιο κείμενο. «Γράψε μια απάντηση αφήνοντας κενό τον αριθμό παραγγελίας. Παράθεσε την πρόταση που ορίζει την προθεσμία επιστροφής. Αν δεν υπάρχει προθεσμία, επισήμανέ το για έλεγχο.»\n\nΟ υπάλληλος συγκρίνει την παράθεση με την ισχύουσα πολιτική και συμπληρώνει τα στοιχεία της παραγγελίας στο σύστημα υποστήριξης. Αν η προθεσμία έχει λήξει, μόνο ο υπεύθυνος βάρδιας μπορεί να εγκρίνει εξαίρεση. Καταγράψτε την απόφαση στο αίτημα πριν στείλετε απάντηση.",
        de: "In dieser Beispielrichtlinie darf das Team mit dem freigegebenen Assistenten eine Antwort auf Basis der veröffentlichten Rückgabebedingungen entwerfen. Das Ticket, die Bestellnummer und die Anhänge bleiben im Supportsystem. Testen Sie folgende Anweisung mit dem öffentlichen Text. „Entwirf eine Antwort mit einem Platzhalter für die Bestellnummer. Zitiere den Satz zur Rückgabefrist. Fehlt die Frist, markiere die Stelle zur Prüfung.“\n\nDie zuständige Person prüft das Zitat anhand der aktuellen Bedingungen und ergänzt die Bestelldaten im Supportsystem. Ist die Frist abgelaufen, darf nur die Schichtleitung eine Ausnahme genehmigen. Halten Sie die Entscheidung vor dem Versand im Ticket fest.",
      },
    },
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
    en: "A 4% error rate can hide a 40% failure rate for one invoice layout. Break down the sample by supplier format to decide which invoices need manual review.",
    el: "Το συνολικό ποσοστό σφάλματος 4% κρύβει ποσοστό 40% σε μία μορφή τιμολογίου. Χωρίστε το δείγμα ανά μορφή για να δείτε ποια τιμολόγια χρειάζονται έλεγχο.",
    de: "Eine Fehlerquote von 4 % kann bei einer Rechnungsvorlage 40 % bedeuten. Prüfen Sie die Stichprobe je Vorlage, um gezielt auf manuelle Prüfung umzustellen.",
    service: "mlops-model-monitoring",
    related: ["mlops-small-mid-sized-teams-productionize-ai", "prompt-workflow-design-business-teams"],
    practice: {
      question: {
        en: "Which invoices should leave the automated workflow?",
        el: "Ποια τιμολόγια χρειάζονται χειροκίνητο έλεγχο;",
        de: "Welche Rechnungen sollte das Team manuell prüfen?",
      },
      answer: {
        en: "In a sample of 50 invoices, two extracted totals differ from the originals. That gives an overall error rate of 4%. Both errors occur among the five invoices that use one supplier’s new layout. In that group the rate is 2 out of 5, or 40%. The other 45 passed this check.\n\nRoute that layout to the finance team and record the template version in the <a href=\"/blog/ai-document-workflows-professional-services#article\">invoice review log</a>. After the fix, retest both failures and a fresh sample of the same layout. Have finance verify the amounts before resuming automation. Five invoices give a reason to investigate, but too little evidence to forecast future error rates.",
        el: "Σε δείγμα 50 τιμολογίων, δύο ποσά που διάβασε το σύστημα διαφέρουν από τα πρωτότυπα. Το συνολικό ποσοστό σφάλματος είναι 4%. Και τα δύο λάθη εμφανίζονται στα πέντε τιμολόγια με τη νέα μορφή ενός προμηθευτή. Σε αυτή την ομάδα το ποσοστό είναι 2 στα 5, δηλαδή 40%. Τα υπόλοιπα 45 πέρασαν τον συγκεκριμένο έλεγχο.\n\nΣτείλτε τα τιμολόγια αυτής της μορφής στο λογιστήριο και σημειώστε την έκδοση του προτύπου στο <a href=\"/blog/ai-document-workflows-professional-services#article\">αρχείο ελέγχου τιμολογίων</a>. Μετά τη διόρθωση, δοκιμάστε ξανά τις δύο προβληματικές περιπτώσεις και ένα νέο δείγμα της ίδιας μορφής. Ζητήστε από το λογιστήριο να επιβεβαιώσει τα ποσά πριν επανεκκινήσετε τον αυτοματισμό. Οι πέντε περιπτώσεις αξίζουν διερεύνηση, αλλά δεν αρκούν για πρόβλεψη του ποσοστού σφάλματος.",
        de: "In einer Stichprobe von 50 Rechnungen weichen zwei ausgelesene Beträge vom Original ab. Die Fehlerquote liegt damit bei 4 %. Beide Fehler betreffen die fünf Rechnungen mit der neuen Vorlage eines Lieferanten. In dieser Gruppe sind es 2 von 5, also 40 %. Die übrigen 45 Rechnungen haben diese Prüfung bestanden.\n\nLeiten Sie Rechnungen mit dieser Vorlage an die Buchhaltung weiter und vermerken Sie die Vorlagenversion im <a href=\"/blog/ai-document-workflows-professional-services#article\">Prüfprotokoll für Rechnungen</a>. Testen Sie nach der Korrektur beide Fehlerfälle und eine neue Stichprobe mit derselben Vorlage. Lassen Sie die Buchhaltung vor dem Neustart die Beträge bestätigen. Fünf Rechnungen geben Anlass zur Prüfung, reichen für eine Prognose der Fehlerquote aber kaum aus.",
      },
    },
    specialist: { href: "/us/ai-automation", label: "Plan an AI automation pilot with human review for a US team" },
  },
};
