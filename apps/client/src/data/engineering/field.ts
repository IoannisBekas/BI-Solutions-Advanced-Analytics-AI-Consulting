import type { StudyCopy } from "./types";

export const field = {
  "ai-early-warning-systems": {
    en: {
      title: "AI Early Warning Systems",
      seoTitle: "Storm, drought and flood models for early warning",
      summary: "Three models for storms, droughts and floods show how the time available to act shapes the choice of data, algorithm and evaluation.",
      role: "UNDRR · Data Science & AI Consultant",
      problem: "Will a tropical storm form within seven days? How severe will a drought be in four weeks? For my work with the UN Office for Disaster Risk Reduction, I chose a different prediction target for each hazard. On the financing side, planners needed to see which projects already received funding.",
      steps: [
        [
          "Start with a forecast horizon",
          "For tropical storms I framed the task as estimating the probability of formation within seven days. The public example combines pressure, sea temperature, wind and humidity with the previous week’s pressure and temperature. Logistic regression produces a probability that maps to four alert levels.",
        ],
        [
          "Learn from a sequence",
          "For drought, I needed a model that could use the order of observations. I trained a Keras LSTM on four weeks of rainfall, temperature and soil moisture to estimate the drought index four weeks ahead. I held back the last fifth of the windows for testing.",
        ],
        [
          "Model flood risk across five inputs",
          "I combined rainfall, soil moisture, river level, temperature and elevation in a neural network with two hidden layers. I wrote the training loop in TensorFlow and exported the model so I could reload it and check predictions on held-out examples.",
        ],
        [
          "Connect the funding records",
          "For the financing work I used Python, SQL and Spark to prepare data for reporting in PostgreSQL. In UNDRR’s financing observatory, planners can filter 2019–2023 aid disbursements by donor, recipient or sector and inspect individual projects in Power BI.",
        ],
      ],
      example: [
        "How a probability becomes an alert",
        "In the storm example, an estimated probability of 0.45 falls between the 0.40 and 0.60 thresholds. The example displays an orange alert. A planner can inspect the probability and the rule separately. Changing the threshold can change the alert even when the underlying estimate stays the same.",
      ],
      outcome: "I presented the early warning work in Geneva at GP2025. The public scripts show how I checked classification errors for storms, mean absolute and squared errors for drought, and classification accuracy for floods. They use sample or synthetic data, so those checks cannot establish field performance.",
      questions: [
        [
          "Why use an error measured in index points for drought?",
          "An estimate can miss the severity of a drought by a little or a lot. Mean absolute error expresses that difference in the units of the drought index.",
        ],
        [
          "Does the financing dashboard issue warnings?",
          "No. It lets planners inspect where funding went, down to a project’s purpose and disaster risk classification. The forecasting examples run separately.",
        ],
      ],
    },
    el: {
      title: "Μοντέλα έγκαιρης προειδοποίησης",
      seoTitle: "Μοντέλα για καταιγίδες, ξηρασία και πλημμύρες",
      summary: "Ανέπτυξα τρία μοντέλα για την πρόβλεψη φυσικών κινδύνων και δημοσίευσα παραδείγματα με τα δεδομένα εισόδου και τους ελέγχους τους.",
      role: "UNDRR · Σύμβουλος επιστήμης δεδομένων και τεχνητής νοημοσύνης",
      problem: "Θα σχηματιστεί τροπική καταιγίδα μέσα στην εβδομάδα; Πόσο έντονη θα είναι η ξηρασία σε έναν μήνα; Στη συνεργασία μου με το UNDRR επέλεξα διαφορετικό στόχο πρόβλεψης για κάθε κίνδυνο. Παράλληλα, εργάστηκα στην παρακολούθηση της χρηματοδότησης έργων πρόληψης.",
      steps: [
        [
          "Πιθανότητα καταιγίδας",
          "Για τον ορίζοντα των επτά ημερών χρησιμοποίησα λογιστική παλινδρόμηση. Συνδύασα πίεση, θερμοκρασία επιφάνειας της θάλασσας, άνεμο και υγρασία με τιμές πίεσης και θερμοκρασίας της προηγούμενης εβδομάδας.",
        ],
        [
          "Ένταση ξηρασίας",
          "Εκπαίδευσα ένα LSTM στο Keras με βροχόπτωση, θερμοκρασία και υγρασία εδάφους τεσσάρων εβδομάδων. Στόχος ήταν η τιμή του δείκτη ξηρασίας τέσσερις εβδομάδες αργότερα. Κράτησα το τελευταίο 20% των χρονικών παραθύρων για έλεγχο.",
        ],
        [
          "Κίνδυνος πλημμύρας",
          "Στο TensorFlow εκπαίδευσα νευρωνικό δίκτυο με δύο κρυφά επίπεδα. Χρησιμοποίησα τη στάθμη ποταμού, το υψόμετρο, τη βροχόπτωση, τη θερμοκρασία και την υγρασία του εδάφους.",
        ],
        [
          "Χρηματοδότηση ανά έργο",
          "Με Python, SQL και Spark προετοίμασα δεδομένα για αναφορές. Στο Power BI οι χρήστες εξετάζουν τις εκταμιεύσεις της περιόδου 2019–2023 ανά δωρητή, χώρα και έργο.",
        ],
      ],
      example: [
        "Από την πιθανότητα στο χρώμα",
        "Στο παράδειγμα για τις καταιγίδες, η πιθανότητα 0,45 βρίσκεται ανάμεσα στα όρια 0,40 και 0,60. Η ένδειξη γίνεται πορτοκαλί. Αν αλλάξει το όριο, μπορεί να αλλάξει το χρώμα με την ίδια εκτίμηση.",
      ],
      outcome: "Παρουσίασα τη δουλειά στη Γενεύη στο GP2025. Έλεγξα σφάλματα ταξινόμησης και αποκλίσεις του δείκτη ξηρασίας. Τα δημόσια παραδείγματα χρησιμοποιούν ενδεικτικά ή συνθετικά δεδομένα και δεν τεκμηριώνουν επιδόσεις στο πεδίο.",
      questions: [
        [
          "Γιατί μέσο απόλυτο σφάλμα στην ξηρασία;",
          "Δείχνει πόσες μονάδες απέχει κατά μέσο όρο η πρόβλεψη από την τιμή του δείκτη.",
        ],
        [
          "Εκδίδει προειδοποιήσεις το παρατηρητήριο χρηματοδότησης;",
          "Όχι. Δείχνει ποια έργα χρηματοδοτήθηκαν και για ποιον σκοπό. Τα μοντέλα εκτελούνται χωριστά.",
        ],
      ],
    },
    de: {
      title: "KI für die Frühwarnung",
      seoTitle: "Frühwarnmodelle für Stürme, Dürren und Hochwasser",
      summary: "Ich entwickelte drei Modelle für Naturgefahren. Öffentliche Beispiele zeigen die jeweiligen Eingangsdaten und Prüfverfahren.",
      role: "UNDRR · Berater für Data Science und KI",
      problem: "Entsteht innerhalb einer Woche ein Tropensturm? Wie stark wird die Dürre in einem Monat sein? Beim UN-Büro für Katastrophenvorsorge wählte ich für jede Gefahr eine eigene Zielgröße. Daneben arbeitete ich an Berichten zur Finanzierung von Vorsorgeprojekten.",
      steps: [
        [
          "Stürme früh erkennen",
          "Für die Wahrscheinlichkeit einer Sturmbildung innerhalb von sieben Tagen nutzte ich logistische Regression. Neben Luftdruck, Meeresoberflächentemperatur, Wind und Luftfeuchtigkeit flossen Druck und Temperatur der Vorwoche ein.",
        ],
        [
          "Dürre im Zeitverlauf schätzen",
          "Ein LSTM in Keras verarbeitet vier Wochen Niederschlag, Temperatur und Bodenfeuchte und schätzt den Dürreindex vier Wochen im Voraus. Die letzten 20 Prozent der Zeitfenster reservierte ich für den Test.",
        ],
        [
          "Hochwasser einschätzen",
          "In TensorFlow trainierte ich ein neuronales Netz mit zwei verborgenen Schichten. Es verbindet Flusspegel und Geländehöhe mit Niederschlag, Bodenfeuchte und Temperatur.",
        ],
        [
          "Fördermittel nachverfolgen",
          "Mit Python, SQL und Spark bereitete ich Daten für die Berichte auf. Im Finanzierungsportal lassen sich Auszahlungen von 2019 bis 2023 in Power BI nach Geber, Empfänger und Projekt aufschlüsseln.",
        ],
      ],
      example: [
        "Wie aus einer Wahrscheinlichkeit eine Warnstufe wird",
        "Im Sturmbeispiel liegt die Wahrscheinlichkeit von 0,45 zwischen den Schwellen 0,40 und 0,60. Die Warnstufe ist Orange. Verändert man eine Schwelle, kann sich bei gleicher Modellschätzung die Warnstufe ändern.",
      ],
      outcome: "Ich stellte die Arbeit auf der GP2025 in Genf vor. Ich prüfte Fehlklassifikationen und die Größe der Abweichungen beim Dürreindex. Die öffentlichen Beispiele verwenden Beispieldaten oder synthetische Daten. Daraus lässt sich keine Leistung im Einsatz ableiten.",
      questions: [
        [
          "Warum der mittlere absolute Fehler bei Dürre?",
          "Er zeigt, um wie viele Indexpunkte die Vorhersage im Durchschnitt vom Vergleichswert abweicht.",
        ],
        [
          "Gibt das Finanzierungsportal Warnungen aus?",
          "Nein. Es zeigt, welche Projekte für welchen Zweck Mittel erhalten haben. Die Modelle laufen getrennt davon.",
        ],
      ],
    },
  },
  "humanitarian-intelligence": {
    en: {
      title: "Humanitarian Intelligence",
      seoTitle: "Food security and displacement dashboards for UN Women",
      summary: "I built dashboards for UN Women to compare food prices and displacement across countries and show where gaps in the data limit decisions.",
      role: "UN Women · Emergency Data Analyst",
      problem: "When food prices rise, response teams need to know which markets changed, what else is happening there and how much evidence they have. A missing survey can look like a country with little need. Publishing the wrong survey field can also put people at risk. Both problems shaped how I built the dashboards.",
      steps: [
        [
          "Decide what can be shared",
          "I reviewed emergency survey forms and existing reports against data-sharing requirements. I identified fields that could expose sensitive information and documented which indicators were suitable for public reporting.",
        ],
        [
          "Check the inputs on each refresh",
          "I used Python to bring together evidence from sources including WFP market prices, IPC food insecurity assessments, IDMC and IOM displacement records, and OCHA funding data. Automated checks ran on each refresh. I paired the charts and maps with source notes and definitions.",
        ],
        [
          "Compare the same goods",
          "For a separate 2026 regional shock prototype, I matched each food price to the same country, market, commodity and unit a year earlier. I calculated the percentage change for each pair and took the median for each country and month.",
        ],
        [
          "Make gaps visible in the ranking",
          "The prototype covers 28 countries. I combined nine weighted components into a 0–100 exposure index. Where the calculation required a missing normalized input, I used a neutral 0.5 and flagged the gap beside the score. I also checked how alternative weights affected priorities.",
        ],
        [
          "Prepare the handover",
          "For programme partners I packaged the data and reports in formats they could use, including spreadsheets, CSV files and static web pages. A source inventory and data dictionary explain where each field comes from.",
        ],
      ],
      example: [
        "Where 2.5 points came from",
        "In the June 2026 prototype, Sudan lacked a public WFP food security outcome measure. The neutral value of 0.5, multiplied by its 5% weight and the 100-point scale, contributed 2.5 points. The country view marks confidence as partial and names the missing input.",
      ],
      outcome: "The dashboards let analysts move from regional comparisons to the underlying evidence. In the draft prototype, 22 of 28 countries had sufficient price data for a before-and-after check. None had the disaggregated outcomes required to estimate the impact on women and girls.",
      questions: [
        [
          "Why compare the same month a year apart?",
          "Matching April with April helps account for seasonal patterns. Exchange rates, conflict and market access can still affect prices.",
        ],
        [
          "Does an exposure score of 70 mean a 70% chance of crisis?",
          "No. It ranks monitoring priorities using weighted indicators. Analysts can inspect each contribution and the available source data before deciding where to investigate.",
        ],
      ],
    },
    el: {
      title: "Ανάλυση ανθρωπιστικών αναγκών",
      seoTitle: "Επισιτιστική ασφάλεια και εκτοπισμός για το UN Women",
      summary: "Ανέπτυξα για το UN Women διαδραστικές αναφορές για τις τιμές τροφίμων και τον εκτοπισμό, με σαφείς ενδείξεις για τα κενά στα δεδομένα.",
      role: "UN Women · Αναλυτής δεδομένων σε καταστάσεις έκτακτης ανάγκης",
      problem: "Όταν ανεβαίνουν οι τιμές των τροφίμων, οι ομάδες εξετάζουν ποιες αγορές επηρεάζονται. Ελλιπή στοιχεία μπορεί να κρύβουν σοβαρές ανάγκες. Η δημοσίευση ευαίσθητων πληροφοριών μπορεί επίσης να θέσει ανθρώπους σε κίνδυνο.",
      steps: [
        [
          "Έλεγχος πριν από τη δημοσίευση",
          "Έλεγξα ποια στοιχεία από ερωτηματολόγια και αναφορές μπορούσαν να δημοσιευτούν με ασφάλεια.",
        ],
        [
          "Έλεγχοι σε κάθε ανανέωση",
          "Με Python συνδύασα στοιχεία για τιμές από το WFP, επισιτιστική ανασφάλεια από το IPC, εκτοπισμό από IDMC και IOM και χρηματοδότηση από το OCHA. Αυτοματοποίησα τους ελέγχους και πρόσθεσα πηγές στα γραφήματα.",
        ],
        [
          "Σύγκριση τιμών",
          "Στο πρωτότυπο του 2026 αντιστοίχισα τιμές ανά αγορά, προϊόν και μονάδα μέτρησης με τον ίδιο μήνα του προηγούμενου έτους. Υπολόγισα τη διάμεσο των ποσοστιαίων μεταβολών ανά χώρα και μήνα.",
        ],
        [
          "Ελλιπή στοιχεία",
          "Για 28 χώρες συνδύασα εννέα συνιστώσες σε δείκτη έκθεσης από 0 έως 100. Όπου χρειαζόταν ουδέτερη τιμή, χρησιμοποίησα το 0,5 και επισήμανα το κενό. Έλεγξα την κατάταξη και με διαφορετικά βάρη.",
        ],
        [
          "Παράδοση στους συνεργάτες",
          "Παρέδωσα υπολογιστικά φύλλα και ιστοσελίδες με πηγές και λεξικό δεδομένων.",
        ],
      ],
      example: [
        "Πώς προέκυψαν 2,5 μονάδες",
        "Στο πρωτότυπο του Ιουνίου 2026 έλειπε για το Σουδάν ένας δείκτης του WFP. Η ουδέτερη τιμή 0,5 με βάρος 5% έδωσε 2,5 μονάδες στις 100. Η αναφορά επισημαίνει την έλλειψη.",
      ],
      outcome: "Στο πρωτότυπο, 22 από τις 28 χώρες είχαν επαρκή στοιχεία τιμών για σύγκριση. Καμία δεν διέθετε τα αναγκαία στοιχεία ανά φύλο και ηλικία για εκτίμηση των επιπτώσεων σε γυναίκες και κορίτσια.",
      questions: [
        [
          "Γιατί σύγκριση με τον ίδιο μήνα;",
          "Περιορίζει την επίδραση της εποχικότητας. Οι συναλλαγματικές ισοτιμίες μπορούν επίσης να επηρεάσουν τις τιμές.",
        ],
        [
          "Τι σημαίνει βαθμολογία 70;",
          "Δείχνει προτεραιότητα παρακολούθησης. Δεν εκφράζει πιθανότητα κρίσης 70%.",
        ],
      ],
    },
    de: {
      title: "Humanitäre Lageanalyse",
      seoTitle: "Ernährungssicherheit und Vertreibung bei UN Women",
      summary: "Für UN Women entwickelte ich Dashboards, die Lebensmittelpreise und Vertreibung im Ländervergleich zeigen und Datenlücken sichtbar machen.",
      role: "UN Women · Datenanalyst für humanitäre Krisen",
      problem: "Steigen Lebensmittelpreise, müssen Einsatzteams wissen, welche Märkte betroffen sind. Fehlt eine Erhebung, kann der Bedarf gering erscheinen. Zugleich können einzelne Angaben aus einer Befragung Menschen gefährden, wenn sie veröffentlicht werden.",
      steps: [
        [
          "Freigabe prüfen",
          "Ich prüfte Fragebögen und Berichte anhand der Vorgaben zur Datenweitergabe und dokumentierte, welche Indikatoren sich veröffentlichen ließen.",
        ],
        [
          "Daten laufend prüfen",
          "Mit Python verband ich WFP-Preise, IPC-Daten zur Ernährungslage, Vertreibungszahlen von IDMC und IOM sowie Finanzierungsdaten von OCHA. Bei jeder Aktualisierung liefen automatische Prüfungen. Diagramme erhielten Quellenhinweise.",
        ],
        [
          "Preise vergleichbar machen",
          "Für einen separaten Prototyp von 2026 verglich ich je Land, Markt, Produkt und Einheit den Preis mit dem Vorjahresmonat. Für jedes Land berechnete ich monatlich den Median der prozentualen Veränderungen.",
        ],
        [
          "Lücken kennzeichnen",
          "Für 28 Länder kombinierte ich neun gewichtete Komponenten zu einem Index von 0 bis 100. Fehlende Werte ersetzte ich bei Bedarf durch den neutralen Wert 0,5 und markierte die Lücke. Ich prüfte auch alternative Gewichtungen.",
        ],
        [
          "Übergabe vorbereiten",
          "Partner erhielten Tabellen, CSV-Dateien und statische Webseiten mit Quellenverzeichnis und Erläuterungen zu den Datenfeldern.",
        ],
      ],
      example: [
        "Woher die 2,5 Punkte kommen",
        "Im Prototyp vom Juni 2026 fehlte für Sudan ein WFP-Indikator zur Ernährungslage. Der neutrale Wert 0,5 ergab bei 5 Prozent Gewicht auf der Hunderterskala 2,5 Punkte. Die Länderansicht weist auf die Datenlücke hin.",
      ],
      outcome: "Im Prototyp erlaubten die Preise für 22 von 28 Ländern einen Vorher-Nachher-Vergleich. Überall fehlten aufgeschlüsselte Daten zu Alter und Geschlecht, um Auswirkungen auf Frauen und Mädchen zu beziffern.",
      questions: [
        [
          "Warum der Vergleich mit dem Vorjahresmonat?",
          "Er begrenzt saisonale Einflüsse. Auch Wechselkurse und Marktzugang können Preise verändern.",
        ],
        [
          "Was bedeutet ein Indexwert von 70?",
          "Er ordnet die Priorität für weitere Beobachtungen ein. Eine Krisenwahrscheinlichkeit lässt sich daraus nicht ableiten.",
        ],
      ],
    },
  },
  "risenfire-workforce-reporting": {
    en: {
      title: "How Risenfire tracks assigned and available hours in Power BI",
      seoTitle: "Risenfire workforce planning in Power BI and Dataverse",
      summary: "I connected Microsoft Dataverse to Power BI so Risenfire could compare available staff hours with scheduled work. I delivered the report in under 30 hours.",
      role: "Client project · Ontario, Canada",
      problem: "Before accepting another job, the owner of Risenfire needed to know who had hours available and which projects already occupied the team. The company provides fire protection and suppression services in Orangeville, Ontario. Its goal was to replace manual tracking with a report that would stay current as assignments changed.",
      steps: [
        [
          "Separate the two planning questions",
          "I organized the report around people and projects. On the people side, the owner could compare assigned hours with remaining availability. On the project side, the owner could see which work was already scheduled and how much remained.",
        ],
        [
          "Connect the operational data",
          "I connected Power BI to Microsoft Dataverse, formerly Common Data Service. I validated the source data and built a semantic model linking workers’ hours and availability to the projects that accounted for the workload.",
        ],
        [
          "Make updates visible",
          "I configured scheduled refresh in Power BI Service and reviewed the data lineage from Dataverse through the model to the report. The dashboard includes refresh status so the team can check how current the figures are before making a commitment.",
        ],
        [
          "Design for a quick review",
          "I brought availability, planned work and project details into one dashboard. I designed the summary for the owner to review on a phone as well as at a desk, with the project detail available to explain the totals.",
        ],
      ],
      example: [
        "Can the team take another job?",
        "Suppose a new request arrives while an existing project still has work outstanding. The owner can check the last refresh, compare each worker’s assigned and available hours, then look up how much of the existing project is already scheduled. A free slot and an unfinished job can coexist. Both matter when promising a date.",
      ],
      outcome: "As I reported in my project post, I delivered the working solution with Risenfire in under 30 hours. That figure describes implementation time. The dashboard and client records remain private. We did not publish figures for time saved or financial return.",
      questions: [
        [
          "How soon will a changed assignment appear?",
          "The report updates on a schedule. Check the refresh status to see whether a recent change in Dataverse should already be reflected.",
        ],
        [
          "Can the dashboard assign work to a technician?",
          "It supports the owner’s decision by showing availability and project commitments. The owner still decides who takes the job.",
        ],
      ],
    },
    el: {
      title: "Πώς η Risenfire συγκρίνει ανατεθειμένες και διαθέσιμες ώρες στο Power BI",
      seoTitle: "Προγραμματισμός προσωπικού στη Risenfire με Power BI",
      summary: "Συνέδεσα το Dataverse με το Power BI για να συγκρίνει η Risenfire τις διαθέσιμες ώρες με τις προγραμματισμένες εργασίες. Παρέδωσα την αναφορά σε λιγότερες από 30 ώρες.",
      role: "Έργο πελάτη · Οντάριο, Καναδάς",
      problem: "Πριν αναλάβει μια νέα δουλειά, ο ιδιοκτήτης της Risenfire έπρεπε να ξέρει ποιος έχει χρόνο και ποια έργα απασχολούν ήδη την ομάδα. Η εταιρεία πυροπροστασίας στο Οντάριο χρειαζόταν μια αναφορά που ανανεώνεται αυτόματα.",
      steps: [
        [
          "Δύο όψεις του φόρτου",
          "Οργάνωσα την αναφορά ανά εργαζόμενο και ανά έργο. Η πρώτη όψη συγκρίνει τις ώρες που έχουν δεσμευτεί με τις διαθέσιμες. Η δεύτερη δείχνει τις προγραμματισμένες εργασίες και τις εκκρεμότητες.",
        ],
        [
          "Σύνδεση των δεδομένων",
          "Συνέδεσα το Power BI με το Microsoft Dataverse. Έλεγξα τα δεδομένα και δημιούργησα ένα σημασιολογικό μοντέλο που συνδέει τις ώρες κάθε εργαζομένου με τα αντίστοιχα έργα.",
        ],
        [
          "Τακτική ανανέωση",
          "Ρύθμισα την προγραμματισμένη ανανέωση στο Power BI Service και έλεγξα τη διαδρομή των δεδομένων από την πηγή ως την αναφορά. Η ομάδα βλέπει την κατάσταση της ανανέωσης.",
        ],
        [
          "Πρόσβαση από κινητό",
          "Σχεδίασα τη σύνοψη ώστε ο ιδιοκτήτης να ελέγχει τη διαθεσιμότητα και τις λεπτομέρειες των έργων από το κινητό του.",
        ],
      ],
      example: [
        "Χωράει μια νέα δουλειά;",
        "Ας υποθέσουμε ότι έρχεται νέο αίτημα ενώ εκκρεμεί μια εργασία. Ο ιδιοκτήτης ελέγχει την τελευταία ανανέωση, βλέπει ποιος έχει χρόνο και εξετάζει αν η εκκρεμότητα έχει ήδη μπει στο πρόγραμμα πριν δεσμευτεί για ημερομηνία.",
      ],
      outcome: "Όπως ανέφερα στη δημόσια ανάρτησή μου, υλοποιήσαμε τη λύση σε λιγότερες από 30 ώρες. Τα δεδομένα του πελάτη παραμένουν ιδιωτικά. Δεν δημοσιεύσαμε στοιχεία για εξοικονόμηση χρόνου ή οικονομική απόδοση.",
      questions: [
        [
          "Πότε εμφανίζεται μια αλλαγή ανάθεσης;",
          "Με την επόμενη επιτυχή ανανέωση των δεδομένων από το Dataverse.",
        ],
        [
          "Γίνονται αυτόματα οι αναθέσεις;",
          "Ο ιδιοκτήτης αποφασίζει ποιος θα αναλάβει την εργασία, έχοντας μπροστά του τις διαθέσιμες ώρες και τις υποχρεώσεις της ομάδας.",
        ],
      ],
    },
    de: {
      title: "So vergleicht Risenfire geplante und verfügbare Stunden in Power BI",
      seoTitle: "Personalplanung bei Risenfire mit Power BI und Dataverse",
      summary: "Ich verband Dataverse mit Power BI, damit Risenfire verfügbare und verplante Stunden vergleichen kann. In weniger als 30 Stunden war der Bericht fertig.",
      role: "Kundenprojekt · Ontario, Kanada",
      problem: "Bevor der Inhaber von Risenfire einen neuen Auftrag zusagte, musste er wissen, wer Zeit hatte und welche Projekte das Team bereits auslasteten. Das Brandschutzunternehmen in Orangeville, Ontario, wollte die manuelle Übersicht durch einen regelmäßig aktualisierten Bericht ersetzen.",
      steps: [
        [
          "Zwei Perspektiven auf die Auslastung",
          "Ich gliederte den Bericht nach Mitarbeitenden und Projekten. Pro Person lassen sich verplante und freie Stunden vergleichen. Pro Projekt sieht der Inhaber geplante Einsätze und offene Arbeiten.",
        ],
        [
          "Daten verknüpfen",
          "Ich verband Microsoft Dataverse mit Power BI, prüfte die Quelldaten und erstellte ein semantisches Modell. Es ordnet die Arbeitsstunden den jeweiligen Projekten zu.",
        ],
        [
          "Aktualisierungen sichtbar machen",
          "Im Power BI Service richtete ich die planmäßige Aktualisierung ein und prüfte den Datenfluss von Dataverse über das Modell bis zum Bericht. Das Dashboard zeigt den Aktualisierungsstatus an.",
        ],
        [
          "Unterwegs nachsehen",
          "Ich gestaltete die Übersicht so, dass der Inhaber auch auf dem Smartphone die Verfügbarkeit des Teams und einzelne Projektangaben prüfen kann.",
        ],
      ],
      example: [
        "Passt ein weiterer Auftrag in den Kalender?",
        "Angenommen, eine Anfrage trifft ein, während bei einem laufenden Projekt noch Arbeiten ausstehen. Der Inhaber prüft den Datenstand und die freien Stunden. Vor der Terminzusage kann er nachsehen, ob die offenen Arbeiten schon eingeplant sind.",
      ],
      outcome: "Wie in meinem Projektbericht beschrieben, setzten wir die Lösung in weniger als 30 Stunden um. Die Kundendaten bleiben vertraulich. Wir haben keine Zahlen zur Zeitersparnis oder finanziellen Rendite veröffentlicht.",
      questions: [
        [
          "Wann erscheint eine geänderte Zuweisung?",
          "Nach der nächsten erfolgreichen Aktualisierung aus Dataverse. Der Status im Bericht zeigt den Datenstand.",
        ],
        [
          "Verteilt das Dashboard die Aufträge?",
          "Der Inhaber entscheidet über die Zuteilung. Er kann dabei freie Stunden und bestehende Verpflichtungen gemeinsam berücksichtigen.",
        ],
      ],
    },
  },
} satisfies Record<string, Record<"en" | "el" | "de", StudyCopy>>;
