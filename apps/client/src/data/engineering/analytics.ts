import type { StudyCopy } from './types';

export const analytics = {
  'opendoor-telemetry': {
    en: {
      title: 'Opendoor Telemetry',
      seoTitle: 'Opendoor debt and housing inventory in PostgreSQL',
      summary: 'I combined SEC filings, Redfin data and daily property listings to compare Opendoor’s borrowing capacity with how long homes stay on the market.',
      role: 'Independent research · Public data',
      problem: 'How much room does Opendoor have to finance inventory when homes take longer to sell? I needed to read quarterly debt disclosures alongside local housing supply and individual asking prices. The structured SEC feed left out credit limits, and active listings lacked a reliable original price. Both gaps could distort the answer.',
      steps: [
        [
          'Keep the filing history',
          'I keyed each SEC fact by tag, period and filing identifier. A PostgreSQL view selects the latest filing for each period and checks alternative tags when accounting labels change. That leaves earlier disclosures available for review.',
        ],
        [
          'Read the footnotes',
          'I located the credit tables by report name because their file numbers change between filings. I parsed the rendered tables for limits and interest rates, then logged unfamiliar labels for inspection.',
        ],
        [
          'Define the comparison group',
          'I filtered Redfin’s bulk files to seven reporting regions across six target markets. Including the seasonal adjustment flag in the database key preserved both series. I used only unadjusted rows to calculate the peer average.',
        ],
        [
          'Track each home over time',
          'I stored one snapshot per property per day. Repeating a collection updates that day’s record while preserving the earliest observation and its price. I assigned homes to nearby metro areas by coordinates and left locations outside the configured radii unassigned.',
        ],
        [
          'Publish two views',
          'I exported the SQL results once. An analyst dashboard shows the underlying comparisons, while a second version explains each measure for readers unfamiliar with home resale finance.',
        ],
      ],
      example: [
        'Why the same filing suggested 9.3% and 23.7%',
        'The June 2026 summary listed $691 million in current borrowing against $7.45 billion in capacity. Dividing those figures gives 9.3%. The consolidated row omitted a separate long-term balance. Using its carrying amount for the missing component brought estimated borrowing to $1.762 billion, or 23.7%. I checked that estimate against the senior and mezzanine subtotals.',
      ],
      outcome: 'The September 2026 snapshot contains 3,534 listings and seven recorded exceptions. I wrote repeat-run checks for SEC facts, Redfin rows and same-day listings, including preservation of the first observed price. The published reports show a dated snapshot. They exclude secondary-market bond prices.',
      questions: [
        [
          'Can the dashboard identify every price cut?',
          'Only changes since the first observation. If a home first appears at $400,000 and later lists at $380,000, I can measure a 5% cut. An earlier reduction would be invisible.',
        ],
        [
          'Does a missing listing count as a sale?',
          'No. I record a disappearance after a full collection. A seller can withdraw a property without selling it, so the event alone cannot establish a sale.',
        ],
      ],
    },
    el: {
      title: 'Χρηματοδότηση και ακίνητα της Opendoor',
      seoTitle: 'Δανεισμός και απόθεμα κατοικιών της Opendoor',
      summary: 'Συνδύασα στοιχεία της SEC, δεδομένα της Redfin και αγγελίες ακινήτων για να εξετάσω τα όρια δανεισμού της Opendoor και τη διάρκεια των αγγελιών.',
      role: 'Ανεξάρτητη έρευνα · Δημόσια δεδομένα',
      problem: 'Πόσο περιθώριο δανεισμού έχει η Opendoor όταν τα σπίτια αργούν να πουληθούν; Στα τυποποιημένα στοιχεία της SEC έλειπαν τα πιστωτικά όρια, ενώ οι ενεργές αγγελίες δεν έδειχναν την αρχική τιμή.',
      steps: [
        [
          'Ιστορικό δημοσιεύσεων',
          'Αποθήκευσα κάθε υποβολή χωριστά στην PostgreSQL. Για κάθε περίοδο επιλέγω την τελευταία έκδοση, διατηρώντας τις προηγούμενες για έλεγχο.',
        ],
        [
          'Πιστωτικά όρια',
          'Εντόπισα τους πίνακες στις σημειώσεις των οικονομικών καταστάσεων από τον τίτλο τους, επειδή η αρίθμηση αλλάζει. Από εκεί άντλησα όρια και επιτόκια.',
        ],
        [
          'Σύγκριση αγορών',
          'Κράτησα χωριστά τις δύο σειρές της Redfin για επτά περιοχές. Για τον μέσο όρο της ομάδας χρησιμοποίησα μόνο τα στοιχεία χωρίς εποχική διόρθωση.',
        ],
        [
          'Καθημερινή παρακολούθηση',
          'Καταγράφω κάθε ακίνητο μία φορά την ημέρα. Αν επαναλάβω τη συλλογή, διατηρώ την πρώτη τιμή και την ημερομηνία που την παρατήρησα.',
        ],
      ],
      example: [
        'Πώς το 9,3% έγινε 23,7%',
        'Τον Ιούνιο του 2026, οι βραχυπρόθεσμες οφειλές των 691 εκατ. δολαρίων κάλυπταν το 9,3% του ορίου των 7,45 δισ. Για το μακροπρόθεσμο σκέλος που έλειπε χρησιμοποίησα τη λογιστική αξία. Ο συνολικός δανεισμός έφτασε έτσι τα 1,762 δισ. ή 23,7%. Διασταύρωσα την εκτίμηση με τα επιμέρους ποσά.',
      ],
      outcome: 'Η έκδοση του Σεπτεμβρίου 2026 περιλαμβάνει 3.534 αγγελίες και επτά καταγεγραμμένες εξαιρέσεις. Έγραψα ελέγχους για διπλές εγγραφές και αλλοίωση της πρώτης τιμής. Τα στοιχεία αφορούν τη συγκεκριμένη ημερομηνία.',
      questions: [
        [
          'Φαίνονται όλες οι μειώσεις τιμών;',
          'Μπορώ να μετρήσω μόνο τις αλλαγές από την πρώτη καταγραφή. Η πτώση από 400.000 σε 380.000 δολάρια αντιστοιχεί σε 5%.',
        ],
        [
          'Η απόσυρση μιας αγγελίας σημαίνει πώληση;',
          'Όχι. Καταγράφω την απουσία της μετά από πλήρη συλλογή. Ο ιδιοκτήτης μπορεί απλώς να απέσυρε το ακίνητο.',
        ],
      ],
    },
    de: {
      title: 'Opendoor im Marktvergleich',
      seoTitle: 'Opendoors Kreditrahmen und Immobilienbestand',
      summary: 'Ich verknüpfte SEC-Berichte, Redfin-Daten und tägliche Immobilienangebote, um Opendoors Kreditspielraum und Angebotsdauer zu vergleichen.',
      role: 'Eigenständige Analyse · Öffentliche Daten',
      problem: 'Wie viel Spielraum hat Opendoor für die Finanzierung des Bestands, wenn sich Häuser langsamer verkaufen? In den strukturierten SEC-Daten fehlten die Kreditlimits. Aktive Inserate lieferten keinen verlässlichen ursprünglichen Angebotspreis.',
      steps: [
        [
          'Berichtsversionen erhalten',
          'Ich speicherte jede Einreichung separat in PostgreSQL. Eine SQL-Sicht wählt je Zeitraum die jüngste Fassung aus. Frühere Angaben bleiben damit überprüfbar.',
        ],
        [
          'Kreditlinien auslesen',
          'Ich suchte die Tabellen im Anhang anhand ihrer Titel, weil sich die Nummerierung ändert. Daraus las ich Kreditlimits und Zinssätze aus.',
        ],
        [
          'Vergleichsgruppe festlegen',
          'Für sieben Redfin-Regionen in sechs Zielmärkten speicherte ich saisonbereinigte und unbereinigte Werte getrennt. Nur die unbereinigten Werte fließen in den regionalen Vergleich ein.',
        ],
        [
          'Inserate verfolgen',
          'Ich speichere pro Objekt und Tag einen Datensatz. Bei einem zweiten Abruf am selben Tag bleiben der erste beobachtete Preis und das zugehörige Datum erhalten.',
        ],
      ],
      example: [
        'Wie aus 9,3 % schließlich 23,7 % wurden',
        'Im Juni 2026 standen 691 Millionen US-Dollar kurzfristiger Schulden einem Kreditrahmen von 7,45 Milliarden gegenüber. Das ergab 9,3 %. Für den fehlenden langfristigen Posten zog ich den Buchwert heran. So kam ich auf 1,762 Milliarden oder 23,7 % Auslastung. Die Teilsummen der einzelnen Kreditgruppen dienten als Gegenprobe.',
      ],
      outcome: 'Die Auswertung vom September 2026 umfasst 3.534 Inserate und sieben protokollierte Ausnahmen. Ich schrieb Tests auf doppelte Einträge und Änderungen des ersten Preises bei wiederholten Abrufen. Die Berichte zeigen den Stand zum Stichtag.',
      questions: [
        [
          'Sind alle Preissenkungen sichtbar?',
          'Ich kann nur Änderungen seit dem ersten Abruf messen. Ein Rückgang von 400.000 auf 380.000 US-Dollar entspricht beispielsweise 5 %.',
        ],
        [
          'Gilt ein verschwundenes Inserat als Verkauf?',
          'Nein. Ich vermerke das Fehlen erst nach einem vollständigen Abruf. Auch ein zurückgezogenes Angebot verschwindet aus der Liste.',
        ],
      ],
    },
  },
  'subscription-bizops-dashboard': {
    en: {
      title: 'AI Subscription Economics',
      seoTitle: 'AI subscription economics and GPU cost simulation',
      summary: 'I simulated an AI subscription service to trace how free usage, paid plans and token purchases affect GPU costs, recurring revenue and margin.',
      role: 'Independent simulation · Synthetic data',
      problem: 'If an AI product sells more annual plans and serves more free users, what happens to margin? Cash collected upfront can hide the cost of serving those customers for the rest of the year. I built a synthetic business where a reader can trace each monthly total back to the events behind it.',
      steps: [
        [
          'Simulate the customer lifecycle',
          'I used a fixed NumPy seed to generate signups, first payments, renewals, payment failures, cancellations and returning subscribers. The same events feed acquisition and retention reports, so their totals can be reconciled.',
        ],
        [
          'Separate cash from recurring revenue',
          'I spread prepaid subscription revenue across the service period and recorded token packs at purchase. I excluded those one-off purchases from annual recurring revenue. A monthly table shows what new sales, expansion, currency changes and churn each contributed.',
        ],
        [
          'Attribute compute costs',
          'I multiplied feature usage by assumed unit costs, then allocated the result to GPU clusters for chat, speech, images and video. I kept free and paid usage separate to show how much of the bill came from people without a subscription.',
        ],
        [
          'Build the operating plan',
          'I combined eight simulated months of 2026 with a four-month forecast. September through December use August revenue as a starting point, with seasonal adjustments, planned spending and cost ratios from the preceding three months.',
        ],
        [
          'Make the numbers inspectable',
          'I exported linked CSV tables, a data dictionary and a workbook with formulas for the income statement and budget comparison. A smaller JSON file powers 19 interactive SVG charts.',
        ],
      ],
      example: [
        'Who accounts for the GPU bill?',
        'In the August 2026 simulation, GPU usage cost $224,001, or 12.2% of net revenue. Free accounts used $49,554 of that total, roughly 22%. Dividing the entire bill by the average number of active subscribers gives $1.32 per subscriber. That figure includes the cost of supporting free accounts.',
      ],
      outcome: 'The simulation produces 35 linked tables. I wrote 11 reconciliation checks covering subscriber counts, recurring revenue, refunds, payments and compute costs. Across 32 months the exported cluster and usage totals differ by $0.21 from rounding. All operating results and projections are synthetic.',
      questions: [
        [
          'Why are some retention cells blank?',
          'The cohort hasn’t reached that age yet. I leave future months empty so readers can distinguish an unobserved month from one where every subscriber left.',
        ],
        [
          'How does an annual payment affect the month of sale?',
          'For a hypothetical $120 annual plan before tax, the business collects $120 upfront and recognizes $10 per full month of service. The rest stays deferred until earned.',
        ],
      ],
    },
    el: {
      title: 'Κόστος και έσοδα συνδρομών AI',
      seoTitle: 'Προσομοίωση συνδρομών AI και κόστους GPU',
      summary: 'Προσομοίωσα μια συνδρομητική υπηρεσία AI για να μετρήσω πώς η δωρεάν χρήση και οι αγορές πακέτων επηρεάζουν το κόστος GPU και το περιθώριο κέρδους.',
      role: 'Ανεξάρτητη προσομοίωση · Συνθετικά δεδομένα',
      problem: 'Πώς αλλάζει το περιθώριο κέρδους όταν αυξάνονται οι ετήσιες συνδρομές και η δωρεάν χρήση; Η είσπραξη της συνδρομής προκαταβολικά μπορεί να κρύψει το κόστος εξυπηρέτησης των επόμενων μηνών.',
      steps: [
        [
          'Πορεία του συνδρομητή',
          'Με σταθερή αρχική τιμή στη γεννήτρια τυχαίων αριθμών της NumPy προσομοίωσα εγγραφές, πληρωμές, ανανεώσεις, ακυρώσεις και επιστροφές συνδρομητών. Τα ίδια συμβάντα τροφοδοτούν όλες τις αναφορές.',
        ],
        [
          'Εισπράξεις και έσοδα',
          'Μοίρασα το έσοδο κάθε προπληρωμένης συνδρομής στους μήνες που καλύπτει. Κατέγραψα τις αγορές πακέτων token χωριστά από τα επαναλαμβανόμενα έσοδα.',
        ],
        [
          'Κατανομή κόστους',
          'Πολλαπλασίασα τη χρήση κάθε λειτουργίας με το υποθετικό κόστος ανά μονάδα. Κατένειμα το ποσό στις συστοιχίες GPU για συνομιλία, φωνή, εικόνα και βίντεο.',
        ],
        [
          'Τετράμηνη πρόβλεψη',
          'Για το τελευταίο τετράμηνο του 2026 χρησιμοποίησα τα έσοδα του Αυγούστου, την εποχικότητα, τις προγραμματισμένες δαπάνες και την αναλογία κόστους προς έσοδα του προηγούμενου τριμήνου.',
        ],
      ],
      example: [
        'Τι κοστίζει η δωρεάν χρήση;',
        'Τον Αύγουστο του 2026 το κόστος GPU στην προσομοίωση ήταν 224.001 δολάρια. Οι δωρεάν λογαριασμοί αντιστοιχούσαν σε 49.554 δολάρια, περίπου 22%. Διαιρώντας το συνολικό ποσό με τον μέσο αριθμό ενεργών συνδρομητών, υπολόγισα κόστος 1,32 δολάρια ανά συνδρομητή.',
      ],
      outcome: 'Δημιούργησα 35 συνδεδεμένους πίνακες, 19 διαδραστικά γραφήματα και 11 ελέγχους συμφωνίας. Σε 32 μήνες, τα δύο αθροίσματα κόστους GPU διαφέρουν κατά 0,21 δολάρια λόγω στρογγυλοποίησης. Όλα τα αποτελέσματα είναι υποθετικά.',
      questions: [
        [
          'Γιατί υπάρχουν κενά στον πίνακα διατήρησης συνδρομητών;',
          'Για τις νεότερες ομάδες δεν έχουν περάσει ακόμη οι αντίστοιχοι μήνες. Το κενό ξεχωρίζει αυτή την περίπτωση από τη μηδενική διατήρηση.',
        ],
        [
          'Πώς καταγράφεται μια ετήσια πληρωμή;',
          'Σε συνδρομή 120 δολαρίων προ φόρων, εισπράττω ολόκληρο το ποσό και αναγνωρίζω έσοδο 10 δολαρίων για κάθε πλήρη μήνα υπηρεσίας.',
        ],
      ],
    },
    de: {
      title: 'Kosten und Erlöse von KI-Abos',
      seoTitle: 'KI-Abos und GPU-Kosten im Simulationsmodell',
      summary: 'Ich simulierte einen KI-Abodienst, um zu zeigen, wie Gratisnutzung, Abos und Tokenkäufe die GPU-Kosten, den Umsatz und die Marge beeinflussen.',
      role: 'Eigenständige Simulation · Synthetische Daten',
      problem: 'Was passiert mit der Marge, wenn mehr Menschen Jahresabos abschließen und gleichzeitig die Gratisnutzung steigt? Eine Vorauszahlung kann verdecken, wie viel der Betrieb in den folgenden Monaten kostet.',
      steps: [
        [
          'Kundenverläufe simulieren',
          'Mit einem festen Startwert für den Zufallsgenerator von NumPy simulierte ich Anmeldungen, Zahlungen, Verlängerungen, Kündigungen und Rückkehrer. Alle Berichte greifen auf dieselben Ereignisse zurück.',
        ],
        [
          'Zahlungen und Umsatz trennen',
          'Ich verteilte vorausbezahlte Abos auf die jeweiligen Leistungsmonate. Tokenpakete zählen im Kaufmonat zum Umsatz und bleiben bei den wiederkehrenden Erlösen außen vor.',
        ],
        [
          'Rechenkosten zuordnen',
          'Ich multiplizierte die Nutzung jeder Funktion mit angenommenen Stückkosten. Anschließend verteilte ich diese Kosten auf die GPU-Cluster für Chat, Sprache, Bilder und Video.',
        ],
        [
          'Vier Monate vorausplanen',
          'Die Prognose für September bis Dezember 2026 basiert auf den Augustumsätzen, saisonalen Effekten, geplanten Ausgaben und den Kostenquoten der drei vorangegangenen Monate.',
        ],
      ],
      example: [
        'Wie viel kostet die Gratisnutzung?',
        'Im simulierten August 2026 beliefen sich die GPU-Kosten auf 224.001 US-Dollar. Davon entfielen 49.554 US-Dollar oder rund 22 % auf Gratiskonten. Geteilt durch die durchschnittliche Zahl aktiver Abonnenten ergaben sich insgesamt 1,32 US-Dollar je Abonnent.',
      ],
      outcome: 'Ich erstellte 35 verknüpfte Tabellen, 19 interaktive Diagramme und elf Kontrollrechnungen. Über 32 Monate unterscheiden sich die Kostensummen aus GPU-Clustern und Nutzung durch Rundung um 0,21 US-Dollar. Sämtliche Geschäftszahlen sind simuliert.',
      questions: [
        [
          'Warum bleiben einige Felder zur Kundenbindung leer?',
          'Jüngere Kundengruppen haben diese Monate noch vor sich. Eine Null würde fälschlich bedeuten, dass alle Kunden der Gruppe gekündigt haben.',
        ],
        [
          'Wie wirkt sich eine Jahreszahlung im ersten Monat aus?',
          'Bei einem Jahresabo für 120 US-Dollar vor Steuern gehen sofort 120 US-Dollar ein. Pro vollem Leistungsmonat verbuche ich davon zehn als Umsatz.',
        ],
      ],
    },
  },
  betterprompt: {
    en: {
      title: 'BetterPrompt for Chrome',
      seoTitle: 'BetterPrompt for Chrome with Gemini and Anthropic',
      summary: 'I built a Chrome extension that asks for missing context, shows proposed edits and inserts a revised prompt into the AI tool already open.',
      role: 'Product engineering · Chrome extension and backend',
      problem: 'A request like “help me with this draft” leaves out the audience, the goal and what kind of feedback would help. I wanted people to clarify those details without leaving the document they were reading. The engineering challenge was to keep one editing experience across eight different AI interfaces while keeping provider credentials on the server.',
      steps: [
        [
          'Capture the request in context',
          'I built a Chrome Manifest V3 extension that accepts highlighted text or a draft typed into a side panel. A background service worker handles communication with the backend, so the page itself never calls the model provider.',
        ],
        [
          'Choose the right questions',
          'I classified requests as academic, technical, creative or general. That classification guides the follow-up questions and the structure of the rewrite. The user can set the tone before reviewing the result.',
        ],
        [
          'Route generation through the backend',
          'I put Gemini and Anthropic behind a Node.js and Express service. It selects a provider according to the task, checks request size and validates the input. The browser never needs a provider key.',
        ],
        [
          'Keep the user in control',
          'I added a comparison view so people can inspect the changes, edit the new wording or copy it. For direct insertion, I wrote separate adapters for the different ways chat tools implement their text fields.',
        ],
        [
          'Account for retries',
          'I used Supabase to track subscription allowances. Each request reserves a credit in one database operation and returns it on failure. I also guarded against repeated payment notifications granting the same credits twice.',
        ],
      ],
      example: [
        'Turning a vague debugging request into a testable one',
        'Suppose a developer selects “fix this slow query.” The useful details are the database, the query plan and the required output. After clarification, the draft might read “Review this PostgreSQL query and its attached execution plan. Identify the most expensive step and suggest one change. Show how to verify that the result rows stay the same.”',
      ],
      outcome: 'BetterPrompt supports insertion into eight AI tools. I added input checks, timeouts and a local rewrite option when the backend is unreachable. Direct insertion depends on each site’s editor, so copying the reviewed text remains available if a site changes its interface.',
      questions: [
        [
          'Does BetterPrompt submit the rewritten prompt automatically?',
          'The extension places the draft in the selected tool’s text field. The person using it decides what to edit and when to send it.',
        ],
        [
          'What happens if two tabs try to spend the last credit?',
          'The database checks the balance and reserves the credit in one operation. Only one request can claim it. If that request fails, the credit is restored.',
        ],
      ],
    },
    el: {
      title: 'BetterPrompt για Chrome',
      seoTitle: 'BetterPrompt για Chrome με Gemini και Anthropic',
      summary: 'Ανέπτυξα μια επέκταση Chrome που ζητά διευκρινίσεις, δείχνει τις αλλαγές και εισάγει το νέο κείμενο στο ανοιχτό εργαλείο AI.',
      role: 'Ανάπτυξη προϊόντος · Επέκταση Chrome και διακομιστής',
      problem: 'Από το «βελτίωσε αυτό το κείμενο» λείπουν το κοινό και ο στόχος. Ήθελα ο χρήστης να προσθέτει αυτές τις πληροφορίες στην ανοιχτή σελίδα, με την ίδια διαδικασία σε οκτώ εφαρμογές.',
      steps: [
        [
          'Επιλογή κειμένου',
          'Έφτιαξα μια επέκταση Chrome Manifest V3 που δέχεται επιλεγμένο κείμενο ή ένα προσχέδιο στο πλαϊνό παράθυρο. Η επικοινωνία με τον διακομιστή γίνεται στο παρασκήνιο.',
        ],
        [
          'Στοχευμένες ερωτήσεις',
          'Χώρισα τα αιτήματα σε ακαδημαϊκά, τεχνικά, δημιουργικά και γενικά. Η κατηγορία καθορίζει τις διευκρινίσεις και τη δομή της νέας διατύπωσης.',
        ],
        [
          'Επιλογή μοντέλου',
          'Έστησα μια υπηρεσία με Node.js και Express που ελέγχει το αίτημα και το προωθεί στο Gemini ή στην Anthropic. Τα κλειδιά πρόσβασης παραμένουν στον διακομιστή.',
        ],
        [
          'Έλεγχος πριν από την εισαγωγή',
          'Πρόσθεσα προβολή των διαφορών και δυνατότητα επεξεργασίας. Προσάρμοσα την εισαγωγή κειμένου στον τρόπο λειτουργίας κάθε εφαρμογής.',
        ],
      ],
      example: [
        'Από μια αόριστη οδηγία σε ελέγξιμο αίτημα',
        'Μετά τις διευκρινίσεις, το «βελτίωσε αυτό το αργό ερώτημα» μπορεί να γίνει «Εξέτασε το ερώτημα PostgreSQL και το σχέδιο εκτέλεσης. Εντόπισε το πιο δαπανηρό βήμα, πρότεινε μία αλλαγή και δείξε πώς θα ελέγξω ότι τα αποτελέσματα παραμένουν ίδια».',
      ],
      outcome: 'Η επέκταση υποστηρίζει οκτώ εργαλεία AI. Πρόσθεσα ελέγχους εισόδου, χρονικά όρια και τοπική επεξεργασία όταν ο διακομιστής δεν αποκρίνεται. Αν αλλάξει το πεδίο μιας εφαρμογής, παραμένει διαθέσιμη η αντιγραφή.',
      questions: [
        [
          'Στέλνει αυτόματα το νέο κείμενο;',
          'Η επέκταση το εισάγει στο πεδίο της εφαρμογής. Ο χρήστης αποφασίζει τι θα αλλάξει και πότε θα το στείλει.',
        ],
        [
          'Τι γίνεται αν δύο καρτέλες ζητήσουν την τελευταία πίστωση;',
          'Η βάση δεδομένων ελέγχει και δεσμεύει την πίστωση σε μία πράξη. Τη λαμβάνει ένα μόνο αίτημα. Αν αποτύχει, η πίστωση επιστρέφεται.',
        ],
      ],
    },
    de: {
      title: 'BetterPrompt für Chrome',
      seoTitle: 'BetterPrompt für Chrome mit Gemini und Anthropic',
      summary: 'Ich entwickelte eine Chrome-Erweiterung, die Rückfragen stellt, Änderungen zeigt und den überarbeiteten Prompt ins geöffnete KI-Tool einfügt.',
      role: 'Produktentwicklung · Chrome-Erweiterung und Backend',
      problem: 'Bei „Hilf mir mit diesem Entwurf“ fehlen Zielgruppe und Zweck. Ich wollte Nutzern ermöglichen, diese Angaben direkt auf der geöffneten Seite zu ergänzen. Der Ablauf sollte in acht verschiedenen KI-Anwendungen gleich bleiben.',
      steps: [
        [
          'Text übernehmen',
          'Meine Chrome-Erweiterung auf Basis von Manifest V3 übernimmt markierten Text oder einen Entwurf aus der Seitenleiste. Ein Service Worker kommuniziert mit dem Backend.',
        ],
        [
          'Gezielt nachfragen',
          'Ich unterschied wissenschaftliche, technische, kreative und allgemeine Anfragen. Die Kategorie bestimmt, welche Rückfragen helfen und wie die neue Fassung aufgebaut ist.',
        ],
        [
          'Modell auswählen',
          'Ein Dienst mit Node.js und Express prüft Eingaben und leitet sie je nach Aufgabe an Gemini oder Anthropic weiter. Die API-Schlüssel bleiben auf dem Server.',
        ],
        [
          'Änderungen prüfen',
          'Ich baute eine Vergleichsansicht zum Prüfen und Bearbeiten der neuen Fassung. Für jede Anwendung passte ich das Einfügen an das jeweilige Eingabefeld an.',
        ],
      ],
      example: [
        'Eine konkrete Aufgabe für die Fehlersuche',
        'Aus „Mach diese Abfrage schneller“ könnte nach einigen Rückfragen folgender Auftrag werden. „Prüfe die PostgreSQL-Abfrage und den Ausführungsplan. Finde den teuersten Schritt und schlage eine Änderung vor. Zeige, wie ich kontrollieren kann, ob die Abfrage dieselben Zeilen zurückgibt.“',
      ],
      outcome: 'BetterPrompt unterstützt acht KI-Anwendungen. Ich ergänzte Eingabeprüfungen, Zeitlimits und eine lokale Bearbeitung bei Serverausfall. Ändert eine Anwendung ihren Editor, lässt sich der geprüfte Text weiterhin kopieren.',
      questions: [
        [
          'Sendet BetterPrompt den überarbeiteten Text sofort ab?',
          'Die Erweiterung fügt ihn ins Eingabefeld ein. Nutzer entscheiden selbst, was sie noch ändern und wann sie den Text abschicken.',
        ],
        [
          'Was passiert, wenn zwei Tabs das letzte Guthaben anfordern?',
          'Die Datenbank prüft und reserviert das Guthaben in einem Schritt. Nur eine Anfrage erhält es. Schlägt sie fehl, wird es wieder gutgeschrieben.',
        ],
      ],
    },
  },
} satisfies Record<string, Record<'en' | 'el' | 'de', StudyCopy>>;
