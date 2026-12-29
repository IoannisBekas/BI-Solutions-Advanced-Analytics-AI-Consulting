import type { StudyCopy } from "./types";

export const climate = {
  "climate-evidence-engine": {
    en: {
      title: "Climate Evidence Engine",
      seoTitle: "Climate disclosure research at the University of Zurich",
      summary: "A research pipeline traces climate commitments from 392 companies to the exact pages, tables and passages in their disclosures.",
      role: "University of Zurich · AI Engineer & Research Associate",
      problem: "Do companies with measurable climate targets invest differently from those making broad promises? To study that question, finance researchers need consistent evidence they can check against the original disclosures. At the University of Zurich’s Department of Finance, I independently designed, built and ran the Climate Contribution Evidence Engine (CC-EE) to extract that evidence and prepare it for comparison with financial data.",
      steps: [
        [
          "Read the layout before the words",
          "I used PyMuPDF to reconstruct the reading order of columns, tables and section headings in annual reports, sustainability reports and SEC 10-K filings. When a page lacked usable text, EasyOCR read the scanned image. I filtered repeating headers and footers before retrieval.",
        ],
        [
          "Keep a route back to the page",
          "I split the text by section, targeting 650 tokens per passage with an 800-token limit and 120 tokens of overlap. For each passage I recorded the file’s SHA-256 fingerprint, page, heading, table cell where relevant and exact coordinates. Reviewers can identify the exact report version and highlight the original lines.",
        ],
        [
          "Retrieve passages for each indicator",
          "I combined BM25 keyword search with 384-dimensional embeddings from all-MiniLM-L6-v2. BM25 finds exact terms like SBTi. Embeddings connect “transition roadmap” with “decarbonization plan.” I boosted passages containing dates, percentages or emissions quantities and narrowed 20 candidates to 10, then reranked them to keep five.",
        ],
        [
          "Apply a shared rubric",
          "I grouped passages with their locations, the indicator definition and the scoring rules in a versioned evidence packet. A language model returned a structured label distinguishing valid or partial evidence, false positives, missing evidence and cases that needed more context.",
        ],
        [
          "Test the effect of writing style",
          "I repeated the scoring to check reproducibility. In a separate blinded experiment, I compared original, neutral and polished versions of disclosures with the facts held constant. Labels matched exactly in 88.7% of comparisons. That measures consistency under rewriting. A consistent label can still be wrong.",
        ],
        [
          "Prepare the financial analysis",
          "I mapped company names to financial identifiers and checked whether each firm could be linked to market data. Researchers could then prepare comparisons involving capital expenditure, leverage, firm size and profitability.",
        ],
      ],
      example: [
        "Checking a 2030 target",
        "Suppose a company pledges to cut emissions 40% by 2030. Its target table on page 42 lists 2019 as the baseline and covers Scopes 1 and 2. A reviewer can follow the recorded coordinates to that cell, confirm the baseline and see why the passage cannot substantiate a Scope 3 target.",
      ],
      outcome: "The latest-report sample covered 392 firms from the STOXX 600. Applying 15 climate transition indicators to each firm produced 5,880 diagnostic rows. I kept the model’s labels separate from research variables that still required human validation.",
      questions: [
        [
          "Does missing evidence mean a company has no target?",
          "No. It means the search returned insufficient evidence for that indicator. A reviewer can check the original document for omissions.",
        ],
        [
          "Did the project establish a link to investment behaviour?",
          "The pipeline prepared evidence for that analysis. Establishing a relationship would require validated variables and a separate financial study.",
        ],
      ],
    },
    el: {
      title: "Climate Evidence Engine",
      seoTitle: "Ανάλυση κλιματικών δεσμεύσεων στο Πανεπιστήμιο Ζυρίχης",
      summary: "Ανέπτυξα για το Πανεπιστήμιο της Ζυρίχης ένα σύστημα που συνδέει τις κλιματικές δεσμεύσεις 392 εταιρειών με τα ακριβή αποσπάσματα των εκθέσεών τους.",
      role: "Πανεπιστήμιο της Ζυρίχης · Μηχανικός τεχνητής νοημοσύνης και ερευνητικός συνεργάτης",
      problem: "Επενδύουν διαφορετικά οι εταιρείες που θέτουν μετρήσιμους κλιματικούς στόχους από εκείνες που διατυπώνουν γενικές υποσχέσεις; Για την έρευνα του Τμήματος Χρηματοοικονομικής στη Ζυρίχη, ανέλαβα εξ ολοκλήρου τον σχεδιασμό, την ανάπτυξη και τη λειτουργία του Climate Contribution Evidence Engine.",
      steps: [
        [
          "Ανάγνωση των εκθέσεων",
          "Με το PyMuPDF ανασυνέθεσα τη σειρά ανάγνωσης σε εταιρικές εκθέσεις και έντυπα 10-K. Χρησιμοποίησα το EasyOCR για σαρωμένες σελίδες και αφαίρεσα τις επαναλαμβανόμενες κεφαλίδες.",
        ],
        [
          "Σύνδεση με το πρωτότυπο",
          "Χώρισα το κείμενο ανά ενότητα, με στόχο 650 tokens, όριο 800 και επικάλυψη 120 tokens. Κατέγραψα το αποτύπωμα SHA-256 του αρχείου, τη σελίδα, την ενότητα, το κελί του πίνακα και τις συντεταγμένες.",
        ],
        [
          "Αναζήτηση ανά δείκτη",
          "Συνδύασα το BM25 για ακριβείς όρους όπως το SBTi με το MiniLM για σημασιολογική αναζήτηση. Έδωσα προτεραιότητα σε ποσοστά, ποσότητες εκπομπών και χρονολογίες. Από 20 υποψήφια αποσπάσματα επέλεξα 10 και με νέα κατάταξη κράτησα πέντε.",
        ],
        [
          "Αξιολόγηση με κοινά κριτήρια",
          "Συνδύασα τα αποσπάσματα με πηγές, ορισμούς και κανόνες αξιολόγησης. Το γλωσσικό μοντέλο ξεχώριζε την πλήρη, μερική ή ανύπαρκτη τεκμηρίωση, τα ψευδώς θετικά ευρήματα και τις περιπτώσεις που απαιτούσαν επιπλέον πληροφορίες.",
        ],
        [
          "Έλεγχος του ύφους",
          "Επανέλαβα την αξιολόγηση και πραγματοποίησα ξεχωριστό τυφλό πείραμα. Συνέκρινα το πρωτότυπο με ουδέτερες και επιμελημένες εκδοχές που διατηρούσαν τα ίδια γεγονότα. Στο 88,7% των συγκρίσεων η αξιολόγηση έμεινε ίδια. Αυτό μετρά τη σταθερότητα της κρίσης.",
        ],
        [
          "Σύνδεση με οικονομικά στοιχεία",
          "Αντιστοίχισα τις εταιρείες με τυποποιημένα αναγνωριστικά και έλεγξα τη δυνατότητα σύνδεσης με δεδομένα αγοράς για μελλοντική ανάλυση επενδύσεων, μόχλευσης και κερδοφορίας.",
        ],
      ],
      example: [
        "Έλεγχος στόχου για το 2030",
        "Ας υποθέσουμε ότι μια εταιρεία δεσμεύεται να μειώσει τις εκπομπές κατά 40% έως το 2030. Ο πίνακας στη σελίδα 42 ορίζει ως έτος βάσης το 2019 και καλύπτει μόνο τα Scope 1 και 2. Το συγκεκριμένο κελί δεν τεκμηριώνει αντίστοιχο στόχο για το Scope 3.",
      ],
      outcome: "Για 392 εταιρείες του STOXX 600 εξέτασα 15 δείκτες στην πιο πρόσφατη έκθεση καθεμιάς. Κράτησα τις 5.880 διαγνωστικές εγγραφές χωριστά από τις ερευνητικές μεταβλητές που χρειάζονται ανθρώπινο έλεγχο.",
      questions: [
        [
          "Απουσία τεκμηρίωσης σημαίνει απουσία στόχου;",
          "Όχι. Η αναζήτηση μπορεί να παρέλειψε σχετικό απόσπασμα. Ο ερευνητής μπορεί να ελέγξει την πηγή.",
        ],
        [
          "Αποδείχθηκε σχέση με τις επενδύσεις;",
          "Το σύστημα προετοίμασε τα δεδομένα. Η διερεύνηση της σχέσης απαιτεί ξεχωριστή χρηματοοικονομική ανάλυση.",
        ],
      ],
    },
    de: {
      title: "Climate Evidence Engine",
      seoTitle: "Klimaziele in Firmenberichten an der Universität Zürich",
      summary: "Für die Universität Zürich entwickelte ich ein System, das Klimaziele von 392 Unternehmen bis zur genauen Fundstelle im Bericht zurückverfolgt.",
      role: "Universität Zürich · KI-Ingenieur und wissenschaftlicher Mitarbeiter",
      problem: "Investieren Unternehmen mit messbaren Klimazielen anders als Firmen, die allgemeine Absichtserklärungen abgeben? Dafür brauchen Forschende vergleichbare Belege aus Unternehmensberichten. Am Department of Finance der Universität Zürich habe ich die Climate Contribution Evidence Engine eigenständig konzipiert, entwickelt und betrieben.",
      steps: [
        [
          "Die Lesereihenfolge rekonstruieren",
          "Mit PyMuPDF erfasste ich Spalten, Überschriften und Tabellen in Geschäftsberichten, Nachhaltigkeitsberichten und 10-K-Formularen. Für gescannte Seiten setzte ich EasyOCR ein. Wiederkehrende Kopf- und Fußzeilen entfernte ich vor der Suche.",
        ],
        [
          "Jede Fundstelle festhalten",
          "Ich teilte Abschnitte in Passagen mit einem Zielwert von 650 Tokens auf. Die Obergrenze lag bei 800, die Überlappung bei 120 Tokens. Ich erfasste den SHA-256-Dateihash, die Seite, die Überschrift, gegebenenfalls die Tabellenzelle und die genauen Koordinaten.",
        ],
        [
          "Belege je Indikator suchen",
          "BM25 findet genaue Begriffe wie SBTi, MiniLM erkennt sinngleiche Formulierungen. Ich gewichtete Prozentangaben, Emissionsmengen und Zieljahre höher. Aus 20 Kandidaten wählte ich zehn aus und behielt nach erneuter Bewertung fünf.",
        ],
        [
          "Einheitlich bewerten",
          "Ich bündelte Textstellen, Quellen, Indikatordefinition und Bewertungskriterien in versionierten Paketen. Ein Sprachmodell unterschied vollständige, teilweise und fehlende Belege, Fehlzuordnungen und Fälle mit zusätzlichem Klärungsbedarf.",
        ],
        [
          "Den Einfluss des Stils prüfen",
          "Nach wiederholten Bewertungen verglich ich im Blindversuch Originaltexte mit neutralen und stilistisch überarbeiteten Fassungen bei identischen Fakten. In 88,7 Prozent der Vergleiche blieb die Einstufung gleich. Das misst die Stabilität der Bewertung.",
        ],
        [
          "Finanzdaten zuordnen",
          "Ich verknüpfte Firmennamen mit standardisierten Finanzkennungen und prüfte die Anbindung an Marktdaten für spätere Analysen von Investitionen, Verschuldung und Rentabilität.",
        ],
      ],
      example: [
        "Ein Ziel für 2030 prüfen",
        "Angenommen, ein Unternehmen will seine Emissionen bis 2030 um 40 Prozent senken. Die Tabelle auf Seite 42 nennt 2019 als Basisjahr und erfasst Scope 1 und 2. Anhand der Koordinaten sehen Forschende direkt in der Tabellenzelle, warum die Aussage kein Ziel für Scope 3 belegt.",
      ],
      outcome: "Für 392 Unternehmen aus dem STOXX 600 bewertete ich je 15 Indikatoren im jüngsten Bericht. Die 5.880 diagnostischen Einträge hielt ich getrennt von Forschungsvariablen, die noch eine fachliche Prüfung erfordern.",
      questions: [
        [
          "Bedeutet ein fehlender Beleg, dass die Firma kein Ziel hat?",
          "Nein. Die Suche kann eine Passage übersehen haben. Forschende können die Originalquelle prüfen.",
        ],
        [
          "Ist ein Zusammenhang mit Investitionen nachgewiesen?",
          "Das System bereitet Daten für diese Frage auf. Der Nachweis erfordert geprüfte Variablen und eine eigene finanzwirtschaftliche Analyse.",
        ],
      ],
    },
  },
} satisfies Record<string, Record<"en" | "el" | "de", StudyCopy>>;
