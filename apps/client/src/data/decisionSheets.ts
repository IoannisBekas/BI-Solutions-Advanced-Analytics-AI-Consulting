import type { Locale } from "@/i18n/config";

export type DecisionSheet = {
  title: string;
  description: string;
  columns: [string, string, string, string];
  rows: [string, string, string, string][];
};

// Each example uses test inputs. The last column belongs to the reader.
export const decisionSheets: Record<string, Record<Locale, DecisionSheet>> = {
  "power-bi-consulting": {
    en: {
      title: "Can the team take on another project?",
      description: "Test a weekly capacity report with one person’s schedule. Record any gap before promising a start date.",
      columns: ["Capacity check", "Test input", "Expected report", "Your figures"],
      rows: [
        ["Working hours", "Set a 40-hour week and 8 hours of leave.", "The person has 32 hours available for work.", ""],
        ["Existing work", "Assign 12 hours to one project and 14 to another.", "The report shows 26 hours assigned and 6 free.", ""],
        ["New request", "Add an 8-hour task in the same week.", "The report flags a 2-hour shortfall.", ""],
        ["Team total", "Give a colleague 5 free hours.", "The team has 3 hours left overall. The first person is still overbooked.", ""],
        ["Refresh", "Move 2 hours to the colleague and refresh.", "The first person has 0 hours free and the colleague has 3.", ""],
      ],
    },
    el: {
      title: "Μπορεί η ομάδα να αναλάβει άλλο έργο;",
      description: "Ελέγξτε την εβδομαδιαία αναφορά με το πρόγραμμα ενός ατόμου. Καταγράψτε τυχόν έλλειμμα πριν δεσμευτείτε για ημερομηνία έναρξης.",
      columns: ["Έλεγχος", "Δοκιμή", "Αναμενόμενη ένδειξη", "Δικές σας ώρες"],
      rows: [
        ["Ωράριο", "Ορίστε εβδομάδα 40 ωρών με 8 ώρες άδειας.", "Απομένουν 32 διαθέσιμες ώρες εργασίας.", ""],
        ["Τρέχοντα έργα", "Αναθέστε 12 ώρες σε ένα έργο και 14 σε άλλο.", "Η αναφορά δείχνει 26 δεσμευμένες και 6 ελεύθερες ώρες.", ""],
        ["Νέο αίτημα", "Προσθέστε εργασία 8 ωρών την ίδια εβδομάδα.", "Η αναφορά επισημαίνει ότι λείπουν 2 ώρες.", ""],
        ["Σύνολο ομάδας", "Δώστε σε συνάδελφο 5 ελεύθερες ώρες.", "Συνολικά περισσεύουν 3 ώρες. Το πρώτο άτομο παραμένει υπερφορτωμένο.", ""],
        ["Ανανέωση", "Μεταφέρετε 2 ώρες στον συνάδελφο και ανανεώστε την αναφορά.", "Το πρώτο άτομο έχει 0 ελεύθερες ώρες και ο συνάδελφος 3.", ""],
      ],
    },
    de: {
      title: "Hat das Team Platz für ein weiteres Projekt?",
      description: "Prüfen Sie den Wochenbericht am Beispiel einer Person. Halten Sie Engpässe fest, bevor Sie einen Starttermin zusagen.",
      columns: ["Prüfpunkt", "Testdaten", "Erwartete Anzeige", "Ihre Stunden"],
      rows: [
        ["Arbeitszeit", "Planen Sie 40 Wochenstunden und 8 Stunden Urlaub ein.", "Für die Arbeit bleiben 32 Stunden.", ""],
        ["Laufende Projekte", "Planen Sie 12 Stunden für ein Projekt und 14 für ein anderes ein.", "Der Bericht zeigt 26 belegte und 6 freie Stunden.", ""],
        ["Neue Anfrage", "Ergänzen Sie für diese Woche eine Aufgabe mit 8 Stunden.", "Der Bericht weist auf 2 fehlende Stunden hin.", ""],
        ["Team gesamt", "Geben Sie einer zweiten Person 5 freie Stunden.", "Im Team bleiben insgesamt 3 Stunden frei. Die erste Person ist weiterhin überlastet.", ""],
        ["Aktualisierung", "Übertragen Sie 2 Stunden auf die zweite Person und aktualisieren Sie den Bericht.", "Die erste Person hat 0 freie Stunden, die zweite hat 3.", ""],
      ],
    },
  },
  "ai-automation": {
    en: {
      title: "Invoice review before payment",
      description: "Use sample invoices in a test environment with payments disabled. Assign a reviewer to each exception.",
      columns: ["Test case", "Sample document", "Required response", "Reviewer"],
      rows: [
        ["Unreadable field", "Blur the invoice number on a copy.", "The draft flags the missing number for review and leaves it blank.", ""],
        ["Amount mismatch", "Pair a €1,250 invoice with a €1,200 order.", "The reviewer sees both amounts and the €50 difference.", ""],
        ["Duplicate", "Upload the same invoice under another filename.", "The system flags the second copy and links to the first.", ""],
        ["Changed bank details", "Use a different account from the supplier record.", "The workflow pauses for independent verification.", ""],
        ["Exact match", "Match the supplier, order number and total.", "The draft goes to the named approver. No payment is triggered.", ""],
      ],
    },
    el: {
      title: "Έλεγχος τιμολογίων πριν από την πληρωμή",
      description: "Χρησιμοποιήστε δοκιμαστικά τιμολόγια με απενεργοποιημένες πληρωμές. Ορίστε ποιος ελέγχει κάθε εξαίρεση.",
      columns: ["Περίπτωση", "Δοκιμαστικό έγγραφο", "Αναμενόμενη ενέργεια", "Υπεύθυνος"],
      rows: [
        ["Δυσανάγνωστο πεδίο", "Θολώστε τον αριθμό τιμολογίου σε ένα αντίγραφο.", "Το προσχέδιο αφήνει το πεδίο κενό και το επισημαίνει για έλεγχο.", ""],
        ["Διαφορά ποσού", "Συνδέστε τιμολόγιο 1.250 € με παραγγελία 1.200 €.", "Ο υπεύθυνος βλέπει τα δύο ποσά και τη διαφορά των 50 €.", ""],
        ["Διπλό τιμολόγιο", "Ανεβάστε το ίδιο τιμολόγιο με άλλο όνομα αρχείου.", "Το σύστημα επισημαίνει το δεύτερο αντίγραφο και το συνδέει με το πρώτο.", ""],
        ["Αλλαγή λογαριασμού", "Δηλώστε διαφορετικό λογαριασμό από αυτόν στο αρχείο προμηθευτών.", "Η διαδικασία σταματά μέχρι να γίνει ανεξάρτητη επαλήθευση.", ""],
        ["Πλήρης συμφωνία", "Χρησιμοποιήστε ίδιο προμηθευτή, αριθμό παραγγελίας και ποσό.", "Το προσχέδιο φτάνει στον αρμόδιο για έγκριση. Δεν ξεκινά πληρωμή.", ""],
      ],
    },
    de: {
      title: "Rechnungsprüfung vor der Zahlung",
      description: "Nutzen Sie Musterrechnungen in einer Testumgebung ohne Zahlungsfunktion. Legen Sie für jede Ausnahme fest, wer sie prüft.",
      columns: ["Prüffall", "Testbeleg", "Erwartete Reaktion", "Zuständig"],
      rows: [
        ["Unleserliches Feld", "Verwischen Sie die Rechnungsnummer auf einer Kopie.", "Das Feld bleibt im Entwurf leer und ist zur Prüfung markiert.", ""],
        ["Abweichender Betrag", "Ordnen Sie einer Bestellung über 1.200 € eine Rechnung über 1.250 € zu.", "Beide Beträge und die Differenz von 50 € sind sichtbar.", ""],
        ["Duplikat", "Laden Sie dieselbe Rechnung unter einem anderen Dateinamen hoch.", "Das System markiert die zweite Kopie und verlinkt den ersten Beleg.", ""],
        ["Neue Bankverbindung", "Verwenden Sie ein anderes Konto als in den Lieferantenstammdaten.", "Der Ablauf pausiert bis zur unabhängigen Prüfung.", ""],
        ["Übereinstimmung", "Lieferant, Bestellnummer und Summe stimmen überein.", "Die zuständige Person erhält den Entwurf zur Freigabe. Es erfolgt keine Zahlung.", ""],
      ],
    },
  },
  "data-strategy-cloud": {
    en: {
      title: "Reconcile a survey export with its report",
      description: "Follow ten sample submissions from the source file to the final percentage. Record the count at each step.",
      columns: ["Stage", "Test data", "Expected result", "Your count"],
      rows: [
        ["Import", "Load 10 rows, including one repeated submission ID.", "The raw file has 10 rows and 9 distinct IDs.", ""],
        ["Duplicates", "Keep the latest row per ID using the submission time.", "The clean table has 9 rows. The log shows 1 exclusion.", ""],
        ["Category lookup", "Leave one of the 9 rows without a matching category.", "All 9 rows remain. One is marked as unclassified.", ""],
        ["Missing answer", "Leave one optional yes/no question blank on one row.", "The question has 8 answers and 1 blank.", ""],
        ["Percentage", "Count 6 yes and 2 no answers.", "The report shows 75% yes, based on 8 answers.", ""],
      ],
    },
    el: {
      title: "Από το αρχείο της έρευνας στην αναφορά",
      description: "Παρακολουθήστε δέκα δοκιμαστικές υποβολές μέχρι τον υπολογισμό του τελικού ποσοστού. Καταγράψτε το πλήθος σε κάθε στάδιο.",
      columns: ["Στάδιο", "Δοκιμαστικά δεδομένα", "Αναμενόμενο αποτέλεσμα", "Δική σας μέτρηση"],
      rows: [
        ["Εισαγωγή", "Εισαγάγετε 10 γραμμές με έναν κωδικό υποβολής να εμφανίζεται δύο φορές.", "Το αρχικό αρχείο έχει 10 γραμμές και 9 διαφορετικούς κωδικούς.", ""],
        ["Διπλές εγγραφές", "Κρατήστε την πιο πρόσφατη υποβολή ανά κωδικό με βάση την ώρα υποβολής.", "Ο καθαρός πίνακας έχει 9 γραμμές. Το αρχείο καταγραφής δείχνει 1 αποκλεισμό.", ""],
        ["Κατηγορίες", "Αφήστε μία από τις 9 γραμμές χωρίς αντίστοιχη κατηγορία.", "Παραμένουν και οι 9 γραμμές. Μία εμφανίζεται χωρίς ταξινόμηση.", ""],
        ["Κενή απάντηση", "Αφήστε μία προαιρετική ερώτηση τύπου ναι ή όχι κενή σε μία γραμμή.", "Η ερώτηση έχει 8 απαντήσεις και 1 κενό.", ""],
        ["Ποσοστό", "Μετρήστε 6 απαντήσεις «ναι» και 2 «όχι».", "Η αναφορά δείχνει 75% «ναι» με βάση 8 απαντήσεις.", ""],
      ],
    },
    de: {
      title: "Umfragedaten mit dem Bericht abgleichen",
      description: "Verfolgen Sie zehn Testeinträge von der Quelldatei bis zur Prozentangabe. Halten Sie die Anzahl nach jedem Schritt fest.",
      columns: ["Schritt", "Testdaten", "Erwartetes Ergebnis", "Ihre Anzahl"],
      rows: [
        ["Import", "Laden Sie 10 Zeilen mit einer doppelt vergebenen Antwort-ID.", "Die Rohdatei enthält 10 Zeilen und 9 verschiedene IDs.", ""],
        ["Duplikate", "Behalten Sie je ID den Eintrag mit dem neuesten Zeitstempel.", "Die bereinigte Tabelle hat 9 Zeilen. Das Protokoll zeigt 1 Ausschluss.", ""],
        ["Kategorien", "Lassen Sie eine der 9 Zeilen ohne passende Kategorie.", "Alle 9 Zeilen bleiben erhalten. Eine ist als nicht zugeordnet markiert.", ""],
        ["Fehlende Antwort", "Lassen Sie in einer Zeile eine freiwillige Ja-Nein-Frage offen.", "Zur Frage liegen 8 Antworten vor. Ein Feld ist leer.", ""],
        ["Prozentwert", "Zählen Sie 6 Ja- und 2 Nein-Stimmen.", "Der Bericht zeigt 75 % Ja-Stimmen bei 8 Antworten.", ""],
      ],
    },
  },
  "web-development-seo": {
    en: {
      title: "Test a multilingual enquiry journey",
      description: "Repeat these checks for each service and language on a phone. Use a test inbox and a separate analytics property.",
      columns: ["Checkpoint", "Action", "Pass condition", "URL and result"],
      rows: [
        ["Search link", "Open the service URL directly with scripts disabled.", "The heading, offer and enquiry link appear in the chosen language.", ""],
        ["Language switch", "Enable scripts and change language on the service page.", "The same service opens with a distinct URL and a translated heading.", ""],
        ["Form", "Follow the enquiry link and enter an invalid email.", "The service stays selected. The error appears in the current language.", ""],
        ["Consent", "Decline analytics and send a valid test enquiry.", "The test inbox gets one message. Analytics records no lead.", ""],
        ["Conversion", "In a fresh session, allow analytics, submit once and reload.", "GA4 counts one generate_lead with the correct service and language.", ""],
      ],
    },
    el: {
      title: "Δοκιμή αιτήματος σε πολύγλωσση ιστοσελίδα",
      description: "Ελέγξτε κάθε υπηρεσία σε κάθε γλώσσα από κινητό. Χρησιμοποιήστε δοκιμαστικό email και ξεχωριστή ιδιοκτησία GA4.",
      columns: ["Σημείο ελέγχου", "Ενέργεια", "Κριτήριο επιτυχίας", "URL και αποτέλεσμα"],
      rows: [
        ["Σύνδεσμος", "Ανοίξτε απευθείας τη σελίδα της υπηρεσίας με απενεργοποιημένη JavaScript.", "Ο τίτλος, η περιγραφή και ο σύνδεσμος επικοινωνίας εμφανίζονται στη σωστή γλώσσα.", ""],
        ["Αλλαγή γλώσσας", "Ενεργοποιήστε τη JavaScript και αλλάξτε γλώσσα στη σελίδα.", "Ανοίγει η ίδια υπηρεσία με διαφορετικό URL και μεταφρασμένο τίτλο.", ""],
        ["Φόρμα", "Ακολουθήστε τον σύνδεσμο και πληκτρολογήστε μη έγκυρο email.", "Η υπηρεσία παραμένει επιλεγμένη. Το μήνυμα λάθους εμφανίζεται στην ίδια γλώσσα.", ""],
        ["Συγκατάθεση", "Απορρίψτε τα στατιστικά και στείλτε έγκυρο δοκιμαστικό αίτημα.", "Φτάνει ένα μήνυμα στο δοκιμαστικό email. Το GA4 δεν καταγράφει αίτημα.", ""],
        ["Μετατροπή", "Σε νέα περίοδο σύνδεσης, δεχτείτε τα στατιστικά, στείλτε μία φορά και ανανεώστε τη σελίδα.", "Το GA4 μετρά ένα generate_lead με τη σωστή υπηρεσία και γλώσσα.", ""],
      ],
    },
    de: {
      title: "Mehrsprachige Projektanfragen testen",
      description: "Prüfen Sie jede Leistung in jeder Sprache auf dem Smartphone. Nutzen Sie ein Testpostfach und eine separate GA4-Property.",
      columns: ["Prüfpunkt", "Aktion", "Erfolgskriterium", "URL und Ergebnis"],
      rows: [
        ["Direktaufruf", "Öffnen Sie die Leistungsseite direkt mit deaktiviertem JavaScript.", "Überschrift, Angebot und Kontaktlink erscheinen in der gewünschten Sprache.", ""],
        ["Sprachwechsel", "Aktivieren Sie JavaScript und wechseln Sie auf der Seite die Sprache.", "Dieselbe Leistung hat eine eigene URL und eine übersetzte Überschrift.", ""],
        ["Formular", "Öffnen Sie das Formular und geben Sie eine ungültige E-Mail-Adresse ein.", "Die Leistung bleibt ausgewählt. Die Fehlermeldung erscheint in der gewählten Sprache.", ""],
        ["Einwilligung", "Lehnen Sie die Analyse ab und senden Sie eine gültige Testanfrage.", "Eine Nachricht erreicht das Testpostfach. GA4 zählt keinen Lead.", ""],
        ["Conversion", "Erlauben Sie in einer neuen Sitzung die Analyse, senden Sie einmal und laden Sie die Seite neu.", "GA4 zählt ein generate_lead mit passender Leistung und Sprache.", ""],
      ],
    },
  },
  "content-operations-digital-products": {
    en: {
      title: "Release a digital learning product",
      description: "Run one lesson through the full release process. Record the version you checked and who approved it.",
      columns: ["Release step", "What to test", "Ready when", "Version and owner"],
      rows: [
        ["Learning goal", "Compare the sales page with the final exercise.", "The exercise asks the learner to produce the promised result.", ""],
        ["Source material", "Trace each image, example and dataset to its source.", "The editor can document permission to distribute each item.", ""],
        ["Independent trial", "Give a new learner the lesson and a blank exercise file.", "The learner can finish the task and check it against the answer key.", ""],
        ["Delivery", "Place a test order and open the email on a phone.", "Every promised file opens from the email with the correct version.", ""],
        ["Revision", "Change one step and repeat the exercise.", "The lesson, worksheet, answer key and delivered files agree.", ""],
      ],
    },
    el: {
      title: "Έλεγχος έκδοσης ψηφιακού μαθήματος",
      description: "Δοκιμάστε ένα μάθημα από τον σχεδιασμό μέχρι την παράδοση. Καταγράψτε την έκδοση και ποιος την ενέκρινε.",
      columns: ["Στάδιο", "Τι να ελέγξετε", "Κριτήριο ετοιμότητας", "Έκδοση και υπεύθυνος"],
      rows: [
        ["Στόχος", "Συγκρίνετε τη σελίδα πώλησης με την τελική άσκηση.", "Η άσκηση ζητά από τον εκπαιδευόμενο να πετύχει το αποτέλεσμα που υπόσχεται η σελίδα.", ""],
        ["Πηγές", "Βρείτε την πηγή για κάθε εικόνα, παράδειγμα και σύνολο δεδομένων.", "Ο υπεύθυνος περιεχομένου μπορεί να τεκμηριώσει το δικαίωμα διανομής κάθε στοιχείου.", ""],
        ["Ατομική δοκιμή", "Δώστε το μάθημα και ένα κενό φύλλο άσκησης σε νέο εκπαιδευόμενο.", "Ο εκπαιδευόμενος ολοκληρώνει την άσκηση και ελέγχει το αποτέλεσμα με τη λύση.", ""],
        ["Παράδοση", "Κάντε δοκιμαστική παραγγελία και ανοίξτε το email από κινητό.", "Από το email ανοίγουν όλα τα προβλεπόμενα αρχεία στη σωστή έκδοση.", ""],
        ["Αναθεώρηση", "Αλλάξτε ένα βήμα και επαναλάβετε την άσκηση.", "Το μάθημα, το φύλλο άσκησης, η λύση και τα αρχεία παράδοσης συμφωνούν.", ""],
      ],
    },
    de: {
      title: "Freigabe eines digitalen Lernprodukts",
      description: "Prüfen Sie eine Lektion bis zur Auslieferung. Halten Sie fest, welche Version Sie geprüft haben und wer sie freigegeben hat.",
      columns: ["Schritt", "Prüfung", "Freigabekriterium", "Version und Freigabe"],
      rows: [
        ["Lernziel", "Vergleichen Sie die Verkaufsseite mit der Abschlussaufgabe.", "Die Aufgabe verlangt genau das Ergebnis, das die Seite verspricht.", ""],
        ["Quellen", "Ermitteln Sie die Herkunft jedes Bildes, Beispiels und Datensatzes.", "Die Redaktion kann die Rechte zur Weitergabe für jedes Element belegen.", ""],
        ["Probelauf", "Geben Sie einer neuen Person die Lektion und ein leeres Übungsblatt.", "Die Person löst die Aufgabe und prüft das Ergebnis anhand der Musterlösung.", ""],
        ["Auslieferung", "Geben Sie eine Testbestellung auf und öffnen Sie die E-Mail am Smartphone.", "Alle angekündigten Dateien lassen sich in der richtigen Version öffnen.", ""],
        ["Überarbeitung", "Ändern Sie einen Schritt und wiederholen Sie die Übung.", "Lektion, Übungsblatt, Musterlösung und ausgelieferte Dateien stimmen überein.", ""],
      ],
    },
  },
  "training-mentorship": {
    en: {
      title: "Prepare for a DEA or AHP model review",
      description: "Bring an anonymised example. Use the DEA rows for efficiency comparisons and the AHP rows for ranking alternatives.",
      columns: ["Review point", "Bring to the session", "Be ready to show", "Your notes"],
      rows: [
        ["Decision", "A short question and the options under review.", "Which decision could change after the analysis.", ""],
        ["DEA peers", "A list of units and the period covered.", "Why the units perform comparable work over the same period.", ""],
        ["DEA measures", "Inputs, outputs and units of measure for each peer.", "Whether you aim to reduce inputs or increase outputs, and what stays fixed.", ""],
        ["AHP comparisons", "A matrix of pairwise judgments and their rationale.", "Each diagonal value is 1. A preference of 3 has a reverse value of 1/3.", ""],
        ["AHP sensitivity", "A ranking and a second set of plausible weights.", "Whether the top choice changes when you vary the weights.", ""],
      ],
    },
    el: {
      title: "Προετοιμασία για έλεγχο μοντέλου DEA ή AHP",
      description: "Φέρτε ένα ανωνυμοποιημένο παράδειγμα. Χρησιμοποιήστε τις γραμμές DEA για σύγκριση αποδοτικότητας και τις γραμμές AHP για κατάταξη επιλογών.",
      columns: ["Σημείο ελέγχου", "Τι να φέρετε", "Τι να εξηγήσετε", "Σημειώσεις"],
      rows: [
        ["Απόφαση", "Ένα σύντομο ερώτημα και τις διαθέσιμες επιλογές.", "Ποια απόφαση μπορεί να αλλάξει μετά την ανάλυση.", ""],
        ["Μονάδες DEA", "Τη λίστα των μονάδων και την περίοδο αναφοράς.", "Γιατί οι μονάδες εκτελούν συγκρίσιμες εργασίες στην ίδια περίοδο.", ""],
        ["Μεγέθη DEA", "Εισροές, εκροές και μονάδες μέτρησης για κάθε μονάδα.", "Αν στόχος είναι να μειωθούν οι εισροές ή να αυξηθούν οι εκροές και τι μένει σταθερό.", ""],
        ["Συγκρίσεις AHP", "Πίνακα συγκρίσεων ανά ζεύγη με αιτιολόγηση.", "Η διαγώνιος έχει τιμές 1. Στην προτίμηση 3 αντιστοιχεί αντίστροφη τιμή 1/3.", ""],
        ["Ευαισθησία AHP", "Την κατάταξη και μια δεύτερη ρεαλιστική σειρά βαρών.", "Αν αλλάζει η πρώτη επιλογή όταν μεταβάλλετε τα βάρη.", ""],
      ],
    },
    de: {
      title: "Ein DEA- oder AHP-Modell zur Prüfung vorbereiten",
      description: "Bringen Sie ein anonymisiertes Beispiel mit. Die DEA-Zeilen dienen dem Effizienzvergleich, die AHP-Zeilen der Rangfolge von Alternativen.",
      columns: ["Prüfpunkt", "Unterlagen", "Was Sie zeigen sollten", "Ihre Notizen"],
      rows: [
        ["Entscheidung", "Eine kurze Frage und die verfügbaren Optionen.", "Welche Entscheidung sich durch die Analyse ändern könnte.", ""],
        ["DEA-Vergleich", "Liste der Einheiten und betrachteter Zeitraum.", "Warum die Einheiten im selben Zeitraum vergleichbare Aufgaben erfüllen.", ""],
        ["DEA-Messgrößen", "Inputs, Outputs und Maßeinheiten je Vergleichseinheit.", "Ob Sie Inputs senken oder Outputs steigern wollen und was dabei konstant bleibt.", ""],
        ["AHP-Paarvergleich", "Matrix der paarweisen Vergleiche mit Begründungen.", "Auf der Diagonale steht jeweils 1. Zum Wert 3 gehört in Gegenrichtung 1/3.", ""],
        ["AHP-Sensitivität", "Rangfolge und eine zweite plausible Gewichtung.", "Ob eine andere Gewichtung die erste Wahl verändert.", ""],
      ],
    },
  },
};
