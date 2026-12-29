import type { StudyCopy } from './types';

export const products = {
  'quantus-ai-research': {
    en: {
      title: 'Quantus Research Platform',
      seoTitle: 'Quantus | AI research reports with a numerical fallback',
      summary: 'Quantus combines Python market analysis with AI commentary across four asset classes. The figures remain available if the AI fails.',
      role: 'BI Solutions Group · AI product',
      problem: 'An analyst asks for a report on a ticker. The price history arrives, the calculations finish, and the language model returns a broken response. Should the analyst lose the entire report? I designed Quantus so the calculations remain useful even when the explanation fails. That meant treating a failed calculation and a failed explanation as two different cases.',
      steps: [
        [
          'Scope the request',
          'The React workspace sends the ticker to an Express endpoint. I check the signed-in user and reserve a report from their allowance before starting the expensive work. The Python service looks for a cached result for that ticker, report section and access tier.',
        ],
        [
          'Choose the calculation',
          'I route equities, ETFs, commodities and crypto to separate Python pipelines. For equities I use historical prices to calculate momentum, drawdown and risk. The risk calculation draws 10,000 simulated returns from a normal distribution fitted to historical log returns, using a fixed seed for repeatability.',
        ],
        [
          'Validate the commentary',
          'I pass the calculated values to a language model for a structured explanation. On the Claude path I check required fields, allowed signal labels and a confidence score between 0 and 100. If a check fails, I send the errors back for up to two corrections.',
        ],
        [
          'Keep partial results useful',
          'When the commentary still fails, FastAPI returns the numerical report with a warning and caches it. If the underlying calculation fails too, the standard production configuration shows a basic ticker overview and requests a refund of the reserved report.',
        ],
      ],
      example: [
        'A report with missing fields',
        'I used a simulated TSLA request to test the boundary. The market pipeline supplied its usual data, but the model returned an empty object with a validation error. The test received HTTP 200 from FastAPI, a warning and a report marked pipeline_only. The application could still display the calculated figures.',
      ],
      outcome: 'All 84 tests across the report endpoint and data validation suites passed. The endpoint tests use simulated market data and model responses. They verify the software’s behaviour under those conditions. They do not measure forecast accuracy or the quality of live commentary.',
      questions: [
        [
          'Does a valid report mean the analysis is accurate?',
          'No. The checks catch structural errors and out-of-range values. A well-formed explanation can still misinterpret a price movement.',
        ],
        [
          'Which forecasts are experimental?',
          'The equity pipeline fits an ARIMA model to log prices. Its Prophet and LSTM branches use placeholder values, so I would exclude the combined forecast from any performance comparison.',
        ],
      ],
    },
    el: {
      title: 'Quantus Research Platform',
      seoTitle: 'Quantus | Αναφορές αγοράς με ελέγχους AI',
      summary: 'Στο Quantus υπολογίζω δείκτες αγοράς με Python. Αν αποτύχει η παραγωγή σχολίου από το AI, ο αναλυτής εξακολουθεί να βλέπει τα στοιχεία.',
      role: 'BI Solutions Group · Εφαρμογή AI',
      problem: 'Ο αναλυτής ζητά μια αναφορά για μια μετοχή. Οι υπολογισμοί ολοκληρώνονται, αλλά το γλωσσικό μοντέλο επιστρέφει ελλιπή απάντηση. Σχεδίασα το Quantus ώστε ο αναλυτής να έχει πρόσβαση στα στοιχεία ακόμη και τότε.',
      steps: [
        [
          'Έλεγχος του αιτήματος',
          'Ελέγχω τον λογαριασμό και δεσμεύω μία αναφορά από το διαθέσιμο όριο. Η υπηρεσία Python αναζητά αποθηκευμένο αποτέλεσμα για το ίδιο σύμβολο, την ίδια ενότητα και το ίδιο επίπεδο πρόσβασης.',
        ],
        [
          'Υπολογισμοί ανά κατηγορία',
          'Χώρισα την ανάλυση σε μετοχές, ETF, εμπορεύματα και κρυπτονομίσματα. Για τις μετοχές υπολογίζω τη μέγιστη πτώση από προηγούμενη κορυφή και εκτιμώ τον κίνδυνο με 10.000 προσομοιώσεις αποδόσεων.',
        ],
        [
          'Έλεγχος της εξήγησης',
          'Ελέγχω αν η απάντηση του Claude περιέχει τα υποχρεωτικά πεδία και αν ο βαθμός βεβαιότητας βρίσκεται μεταξύ 0 και 100. Ζητώ έως δύο διορθώσεις.',
        ],
        [
          'Διαχείριση αποτυχίας',
          'Αν το σχόλιο παραμένει ελλιπές, το FastAPI επιστρέφει τους υπολογισμούς με προειδοποίηση. Αν αποτύχει ο ίδιος ο υπολογισμός, η εφαρμογή ζητά να επιστραφεί η αναφορά στο διαθέσιμο όριο.',
        ],
      ],
      example: [
        'Ελλιπής απάντηση για τη μετοχή TSLA',
        'Στη δοκιμή έδωσα στο σύστημα προσομοιωμένα δεδομένα αγοράς και κενή απάντηση από το μοντέλο. Το FastAPI επέστρεψε κωδικό 200, προειδοποίηση και αριθμητική αναφορά με την ένδειξη pipeline_only.',
      ],
      outcome: 'Πέρασαν και οι 84 δοκιμές για την αναφορά και τον έλεγχο δεδομένων. Οι προσομοιώσεις ελέγχουν τη συμπεριφορά της εφαρμογής. Η ακρίβεια των προβλέψεων παραμένει ανοιχτό ζήτημα.',
      questions: [
        [
          'Μπορεί να περάσει τον έλεγχο μια λανθασμένη ερμηνεία;',
          'Ναι. Ο έλεγχος εντοπίζει ελλιπή πεδία και τιμές εκτός ορίων. Η ερμηνεία μιας μεταβολής στην τιμή χρειάζεται ξεχωριστή αξιολόγηση.',
        ],
        [
          'Ποιες προβλέψεις είναι πειραματικές;',
          'Για τις μετοχές εφαρμόζω ARIMA στους λογαρίθμους των τιμών. Οι υπολογισμοί για Prophet και LSTM χρησιμοποιούν ακόμη ενδεικτικές τιμές.',
        ],
      ],
    },
    de: {
      title: 'Quantus Research Platform',
      seoTitle: 'Quantus | Marktberichte mit geprüfter KI-Ausgabe',
      summary: 'Für Quantus berechne ich Marktindikatoren in Python. Auch wenn der KI-Kommentar ausfällt, bleiben die Kennzahlen im Bericht verfügbar.',
      role: 'BI Solutions Group · KI-Produkt',
      problem: 'Ein Analyst ruft einen Aktienbericht ab. Die Berechnungen sind fertig, aber in der Antwort des Sprachmodells fehlen Pflichtfelder. Ich wollte die fertigen Kennzahlen auch dann zugänglich machen, wenn der Kommentar ausfällt.',
      steps: [
        [
          'Anfrage prüfen',
          'Nach der Anmeldung reserviert der Server einen Bericht aus dem Kontingent. Der Python-Dienst sucht im Cache nach dem passenden Börsenkürzel, Berichtsabschnitt und der Zugriffsstufe.',
        ],
        [
          'Kennzahlen berechnen',
          'Für Aktien, ETFs, Rohstoffe und Kryptowährungen habe ich eigene Abläufe entwickelt. Bei Aktien berechne ich unter anderem den maximalen Kursverlust vom bisherigen Höchststand. Für die Risikoschätzung simuliere ich 10.000 Renditen.',
        ],
        [
          'Kommentar prüfen',
          'Ich prüfe die Antwort von Claude auf Pflichtfelder, zulässige Signale und einen Konfidenzwert zwischen 0 und 100. Bei Fehlern bekommt das Modell bis zu zwei Korrekturversuche.',
        ],
        [
          'Teilergebnisse erhalten',
          'Bleibt die Antwort fehlerhaft, liefert FastAPI die Kennzahlen mit einem Warnhinweis. Scheitert schon die Berechnung, fordert die Anwendung eine Gutschrift für den reservierten Bericht an.',
        ],
      ],
      example: [
        'Ein TSLA-Bericht mit fehlenden Feldern',
        'Im Test erhielt die Anwendung simulierte Marktdaten und vom Modell ein leeres Objekt. FastAPI antwortete mit HTTP 200, einem Warnhinweis und einem Bericht mit der Kennzeichnung pipeline_only. Die berechneten Werte blieben verfügbar.',
      ],
      outcome: 'Alle 84 ausgeführten Tests für den Berichtsabruf und die Datenprüfung bestanden. Die Tests mit simulierten Antworten prüfen das Verhalten der Software. Die Prognosegüte und die Qualität echter Modellantworten bleiben offen.',
      questions: [
        [
          'Kann ein formal korrekter Bericht sachlich falsch sein?',
          'Ja. Auch bei vollständigen Feldern und zulässigen Werten kann das Modell eine Kursbewegung falsch deuten.',
        ],
        [
          'Welche Prognosen sind experimentell?',
          'Für Aktien passe ich ein ARIMA-Modell an logarithmierte Kurse an. Die Komponenten für Prophet und LSTM arbeiten noch mit Platzhaltern.',
        ],
      ],
    },
  },
  'power-bi-ai-assistant': {
    en: {
      title: 'Power BI AI Assistant',
      seoTitle: 'Power BI AI Assistant | TMDL review and DAX guidance',
      summary: 'I built a Power BI assistant that flags issues in semantic models and gives Claude a compact view of the schema for follow-up questions.',
      role: 'Our own product · BI Solutions Group',
      problem: 'When I review a Power BI model, a question about a measure often leads straight to a relationship between two tables. Moving the discussion into a separate chat means explaining the schema again. I wanted the analyst to start with reproducible checks and ask a specific question while the model was still in view.',
      steps: [
        [
          'Read the model in the browser',
          'An analyst can paste a Tabular Model Definition Language (TMDL) export, upload files or load a sample. I wrote a TypeScript parser that tracks the current table and collects columns, relationships and measures, including DAX expressions that span several lines.',
        ],
        [
          'Show the evidence for each finding',
          'I collect the tables on both sides of every relationship. In a model with multiple tables, a table missing from that set gets a warning. A separate rule flags many-to-many relationships by name so an analyst can inspect the joins before changing anything.',
        ],
        [
          'Fit the question and schema together',
          'I put the question first and label the model metadata as untrusted input. I aim to keep the schema within 6,000 characters. For large models I progressively reduce the detail, then fall back to object counts and a sample of table and measure names.',
        ],
        [
          'Keep AI review optional',
          'Claude questions and dashboard screenshots go through an authenticated server endpoint. I handle sign-in errors and rate limits separately. If a screenshot review arrives as plain text, the interface displays one readable recommendation instead of dropping the response.',
        ],
      ],
      example: [
        'A missing format on OrderCount',
        'I ran the built-in sales sample through the parser. It found three tables, thirteen columns, three measures and two relationships. TotalSales and AverageOrderValue declare their currency format. OrderCount uses COUNTROWS(Orders) and has no format string. The reviewer can now decide whether to set an explicit whole-number format.',
      ],
      outcome: 'In a separate test model with 25 tables, 500 columns, 45 relationships and 80 measures, the context builder produced 3,500 characters and retained all four counts. I also checked the plain-text fallback. These checks cover local behaviour. The quality of live Claude suggestions needs separate review.',
      questions: [
        [
          'Does a disconnected table need fixing?',
          'Sometimes it is intentional. A parameter table can work without a relationship. I use the warning to ask how the report consumes it.',
        ],
        [
          'What leaves the browser?',
          'Parsing and rule checks run locally. Asking Claude sends the question and selected metadata, which can include DAX. Visual review also sends the selected screenshots.',
        ],
      ],
    },
    el: {
      title: 'Βοηθός AI για Power BI',
      seoTitle: 'Βοηθός Power BI | Έλεγχος TMDL και ερωτήσεις DAX',
      summary: 'Έφτιαξα έναν βοηθό που ελέγχει τα μοντέλα του Power BI και δίνει στο Claude επιλεγμένα στοιχεία του σχήματος για ερωτήσεις DAX.',
      role: 'Δικό μας προϊόν · BI Solutions Group',
      problem: 'Όταν εξετάζω ένα μέτρο DAX, συχνά χρειάζεται να δω πώς συνδέονται δύο πίνακες. Ήθελα να ρωτάω για τα ευρήματα χωρίς να περιγράφω ξανά το μοντέλο.',
      steps: [
        [
          'Ανάγνωση του μοντέλου',
          'Ο αναλυτής επικολλά το κείμενο TMDL ή ανεβάζει αρχεία. Με TypeScript διαβάζω τοπικά τους πίνακες, τις στήλες, τις σχέσεις και τα μέτρα, ακόμη και όταν ο τύπος DAX καλύπτει πολλές γραμμές.',
        ],
        [
          'Εντοπισμός προβλημάτων',
          'Συγκεντρώνω τα ονόματα των πινάκων που συμμετέχουν σε σχέσεις. Επισημαίνω όσους μένουν ασύνδετοι και δείχνω ποιες σχέσεις είναι πολλά προς πολλά.',
        ],
        [
          'Επιλογή στοιχείων για το Claude',
          'Βάζω πρώτα την ερώτηση και ξεχωρίζω τα δεδομένα του μοντέλου από τις οδηγίες. Για να μείνω κοντά στο όριο των 6.000 χαρακτήρων, περιορίζω σταδιακά τις λεπτομέρειες.',
        ],
        [
          'Προαιρετική αξιολόγηση της αναφοράς',
          'Ο συνδεδεμένος χρήστης μπορεί να στείλει στιγμιότυπα οθόνης για αξιολόγηση. Αν το Claude απαντήσει σε απλό κείμενο, η εφαρμογή το εμφανίζει ως μία πρόταση βελτίωσης.',
        ],
      ],
      example: [
        'Μορφοποίηση του OrderCount',
        'Στο δείγμα πωλήσεων βρήκα τρεις πίνακες, 13 στήλες, τρία μέτρα και δύο σχέσεις. Το OrderCount μετρά τις γραμμές του πίνακα Orders. Ο έλεγχος έδειξε ότι λείπει η μορφοποίηση του αριθμού.',
      ],
      outcome: 'Σε 3.500 χαρακτήρες διατήρησα και τα τέσσερα σύνολα του δοκιμαστικού μοντέλου με 25 πίνακες, 500 στήλες, 45 σχέσεις και 80 μέτρα. Η ποιότητα των απαντήσεων του Claude χρειάζεται ξεχωριστή αξιολόγηση.',
      questions: [
        [
          'Είναι λάθος ένας ασύνδετος πίνακας;',
          'Ένας πίνακας παραμέτρων μπορεί σκόπιμα να μην έχει σχέσεις. Εξετάζω πρώτα τη χρήση του.',
        ],
        [
          'Τι αποστέλλεται στον διακομιστή;',
          'Η ανάλυση γίνεται τοπικά. Στο Claude στέλνονται η ερώτηση και επιλεγμένα μεταδεδομένα, ενδεχομένως και τύποι DAX. Στον οπτικό έλεγχο αποστέλλονται και τα επιλεγμένα στιγμιότυπα.',
        ],
      ],
    },
    de: {
      title: 'KI-Assistent für Power BI',
      seoTitle: 'Power BI | TMDL prüfen und DAX mit KI besprechen',
      summary: 'Mein Assistent prüft Power-BI-Modelle im Browser und übermittelt Claude für Rückfragen zu DAX einen kompakten Auszug aus dem Schema.',
      role: 'Eigenes Produkt · BI Solutions Group',
      problem: 'Bei der Prüfung einer DAX-Kennzahl muss ich oft die Beziehung zwischen zwei Tabellen nachvollziehen. Ich wollte direkt neben dem Befund nachfragen können, ohne das Modell in einem separaten Chat erneut zu beschreiben.',
      steps: [
        [
          'Modell einlesen',
          'Der Nutzer kann TMDL einfügen, Dateien hochladen oder ein Beispiel öffnen. Mein TypeScript-Parser liest Tabellen, Spalten, Beziehungen und Kennzahlen direkt im Browser ein. Er verarbeitet auch mehrzeilige DAX-Ausdrücke.',
        ],
        [
          'Befunde nachvollziehbar machen',
          'Ich sammle die Tabellen an beiden Enden jeder Beziehung. In Modellen mit mehreren Tabellen markiere ich unverbundene Tabellen. Eine weitere Regel identifiziert Viele-zu-viele-Beziehungen.',
        ],
        [
          'Kontext begrenzen',
          'Die Frage steht zuerst. Die Metadaten trenne ich ausdrücklich von den Anweisungen. Um mit 6.000 Zeichen auszukommen, kürze ich den Auszug bei Bedarf auf Summen und ausgewählte Namen.',
        ],
        [
          'Screenshots prüfen lassen',
          'Angemeldete Nutzer können auch Bildschirmaufnahmen zur Prüfung senden. Liefert Claude einfachen Text zurück, erscheint dieser als einzelne Empfehlung.',
        ],
      ],
      example: [
        'Fehlendes Zahlenformat bei OrderCount',
        'Im Verkaufsbeispiel fand der Parser drei Tabellen, 13 Spalten, drei Kennzahlen und zwei Beziehungen. OrderCount zählt die Zeilen der Tabelle Orders. Der Hinweis auf das fehlende Format führt direkt zur Frage, ob hier ein Ganzzahlformat sinnvoll ist.',
      ],
      outcome: 'Bei einem Testmodell mit 25 Tabellen, 500 Spalten, 45 Beziehungen und 80 Kennzahlen enthielt der Auszug alle vier Summen auf 3.500 Zeichen. Die Qualität der Antworten von Claude erfordert eine eigene Prüfung.',
      questions: [
        [
          'Ist eine unverbundene Tabelle ein Fehler?',
          'Eine Parametertabelle kann bewusst ohne Beziehung auskommen. Ich prüfe zuerst, wie der Bericht sie verwendet.',
        ],
        [
          'Welche Daten verlassen den Browser?',
          'Die Regelprüfung läuft lokal. Claude erhält bei Rückfragen die Frage und ausgewählte Metadaten, gegebenenfalls auch DAX. Zur visuellen Prüfung kommen die ausgewählten Screenshots hinzu.',
        ],
      ],
    },
  },
  'mathimatikos': {
    en: {
      title: 'Mathimatikos AI Tutor',
      seoTitle: 'Mathimatikos | AI maths tutor with equation checks',
      summary: 'I built a bilingual maths tutor that lets students correct scanned equations, follow each step and check candidate roots against the original problem.',
      role: 'Independent project · AI tutoring',
      problem: 'A student photographs an equation. A minus sign goes missing, or a square root ends one term too early. The tutor can then give a beautifully explained solution to the wrong problem. Even with a correct transcription, squaring both sides can introduce a false solution. I wanted students to see where either mistake could enter the work.',
      steps: [
        [
          'Let the student check the input',
          'Students can type, use a camera, upload a photo or write on a canvas. For visual input, optical character recognition produces a LaTeX expression. I show the result for editing before the student submits it to the solver.',
        ],
        [
          'Separate waiting from solving',
          'The server reserves a credit before it queues a request. I give the queue and the active model call separate time limits so a busy server and a stalled provider can be handled independently. A failed or timed-out request triggers a credit refund.',
        ],
        [
          'Make the explanation readable',
          'I ask Gemini for structured steps, reasoning, a final answer and any graph data. A runtime schema checks the response structure. The browser renders the notation and can move overlapping graph labels into a legend on narrow screens.',
        ],
        [
          'Check individual answers',
          'I added a deterministic checker for a restricted set of equations. For a supported expression it can substitute a candidate value into the original equation and compare the two sides. This gives me a separate way to catch a plausible but invalid root.',
        ],
      ],
      example: [
        'Why x = −1 fails',
        'Start with √(x + 2) = x. Squaring both sides gives x² − x − 2 = 0, with candidates −1 and 2. At −1, the original equation asks whether √1 equals −1. It equals 1, so that candidate fails. At 2, both sides equal 2. Only 2 survives the check.',
      ],
      outcome: 'I assembled a bilingual evaluation with 25 numerical exercises and four ambiguous or follow-up prompts, each in Greek and English. That gives 58 requests for review. Human assessment is pending, so I have no accuracy figure to report.',
      questions: [
        [
          'Does the checker prove every step?',
          'No. It tests candidate values for supported equations. It cannot certify an entire derivation or establish that a student found every solution.',
        ],
        [
          'Why repeat each exercise in two languages?',
          'A matched pair lets a reviewer compare how the tutor explains the same idea in Greek and English, including when it should ask for clarification.',
        ],
      ],
    },
    el: {
      title: 'Mathimatikos · Βοηθός μαθηματικών',
      seoTitle: 'Mathimatikos | Επίλυση και έλεγχος εξισώσεων με AI',
      summary: 'Έφτιαξα έναν δίγλωσσο βοηθό μαθηματικών. Ο μαθητής διορθώνει την εξίσωση από τη φωτογραφία, μελετά τα βήματα και ελέγχει τις πιθανές λύσεις.',
      role: 'Ανεξάρτητο έργο · AI στην εκπαίδευση',
      problem: 'Αν χαθεί ένα πρόσημο στη φωτογραφία, ο μαθητής μπορεί να διαβάσει μια άψογη εξήγηση για άλλη άσκηση. Ακόμη και με σωστή εκφώνηση, ο τετραγωνισμός μπορεί να δώσει ξένες ρίζες. Χρειάστηκα δύο διαφορετικούς ελέγχους.',
      steps: [
        [
          'Επιβεβαίωση της εκφώνησης',
          'Ο μαθητής γράφει ή φωτογραφίζει την άσκηση. Η οπτική αναγνώριση μετατρέπει την εικόνα σε LaTeX. Ο μαθητής βλέπει και διορθώνει τον τύπο πριν ζητήσει λύση.',
        ],
        [
          'Διαχείριση της αναμονής',
          'Δεσμεύω μία μονάδα χρήσης και ορίζω διαφορετικά χρονικά όρια για την αναμονή και την επίλυση. Αν η διαδικασία αποτύχει ή ξεπεράσει το όριο, η μονάδα επιστρέφεται.',
        ],
        [
          'Παρουσίαση των βημάτων',
          'Ζητώ από το Gemini τα βήματα, την αιτιολόγηση, την απάντηση και τα στοιχεία του γραφήματος. Ελέγχω τη δομή της απάντησης και εμφανίζω τους μαθηματικούς τύπους.',
        ],
        [
          'Έλεγχος με αντικατάσταση',
          'Για ορισμένες εξισώσεις ελέγχω αλγοριθμικά αν η υποψήφια λύση επαληθεύει την αρχική ισότητα.',
        ],
      ],
      example: [
        'Γιατί απορρίπτεται το −1',
        'Τετραγωνίζοντας τα μέλη της √(x + 2) = x παίρνουμε x² − x − 2 = 0. Οι υποψήφιες λύσεις είναι −1 και 2. Για x = −1 το αριστερό μέλος ισούται με √1 = 1 και το δεξί με −1. Για x = 2 και τα δύο μέλη ισούνται με 2.',
      ],
      outcome: 'Ετοίμασα 25 αριθμητικές ασκήσεις και τέσσερις ασαφείς ή συμπληρωματικές ερωτήσεις στα ελληνικά και στα αγγλικά. Η ανθρώπινη αξιολόγηση των 58 αιτημάτων εκκρεμεί και δεν υπάρχει ακόμη ποσοστό ακρίβειας.',
      questions: [
        [
          'Ελέγχεται όλη η απόδειξη;',
          'Όχι. Η αντικατάσταση ελέγχει συγκεκριμένες τιμές. Μπορεί να υπάρχουν και άλλες λύσεις.',
        ],
        [
          'Γιατί χρησιμοποιώ τις ίδιες ασκήσεις σε δύο γλώσσες;',
          'Ο αξιολογητής μπορεί να συγκρίνει τις εξηγήσεις και να δει πότε ο βοηθός ζητά διευκρινίσεις.',
        ],
      ],
    },
    de: {
      title: 'Mathimatikos KI-Tutor',
      seoTitle: 'Mathimatikos | KI-Mathetutor mit Gleichungsprüfung',
      summary: 'Mein zweisprachiger Mathetutor lässt Lernende eingelesene Formeln korrigieren, Rechenschritte verfolgen und mögliche Lösungen prüfen.',
      role: 'Eigenes Projekt · KI in der Bildung',
      problem: 'Fehlt beim Einlesen eines Fotos ein Minuszeichen, erklärt der Tutor womöglich die falsche Aufgabe. Auch bei korrekter Eingabe können durch Quadrieren Scheinlösungen entstehen. Für diese beiden Fehlerquellen habe ich unterschiedliche Prüfungen eingebaut.',
      steps: [
        [
          'Aufgabe bestätigen',
          'Lernende können tippen, auf dem Bildschirm schreiben oder ein Foto aufnehmen und hochladen. Die Texterkennung wandelt Bilder in LaTeX um. Vor dem Absenden lässt sich die erkannte Formel korrigieren.',
        ],
        [
          'Wartezeit begrenzen',
          'Der Server reserviert eine Einheit aus dem Guthaben. Für Warteschlange und Modellaufruf gelten eigene Zeitlimits. Bei Fehlern oder Zeitüberschreitungen gibt er die Einheit wieder frei.',
        ],
        [
          'Rechenweg darstellen',
          'Ich fordere von Gemini Rechenschritte, Begründungen, Ergebnis und gegebenenfalls Diagrammdaten an. Vor der Darstellung prüft die Anwendung die Struktur der Antwort.',
        ],
        [
          'Lösungen einsetzen',
          'Für bestimmte Gleichungstypen habe ich eine deterministische Prüfung entwickelt. Sie setzt einen vorgeschlagenen Wert in die ursprüngliche Gleichung ein und vergleicht beide Seiten.',
        ],
      ],
      example: [
        'Warum x = −1 ausscheidet',
        'Aus √(x + 2) = x wird durch Quadrieren x² − x − 2 = 0. Die Kandidaten sind −1 und 2. Bei −1 steht links √1 = 1 und rechts −1. Nur für x = 2 ergeben beide Seiten der ursprünglichen Gleichung 2.',
      ],
      outcome: 'Ich habe 25 Rechenaufgaben und vier mehrdeutige Fragen oder Anschlussfragen auf Griechisch und Englisch zusammengestellt. Die manuelle Bewertung der 58 Anfragen steht noch aus. Eine Trefferquote kann ich deshalb noch nicht angeben.',
      questions: [
        [
          'Ist damit der ganze Rechenweg bewiesen?',
          'Nein. Die Probe prüft einzelne Werte. Sie kann weder jeden Zwischenschritt bestätigen noch fehlende Lösungen ausschließen.',
        ],
        [
          'Warum dieselben Aufgaben in zwei Sprachen?',
          'So lässt sich vergleichen, wie der Tutor denselben Sachverhalt erklärt und wann er um eine Präzisierung bittet.',
        ],
      ],
    },
  },
} satisfies Record<string, Record<'en' | 'el' | 'de', StudyCopy>>;
