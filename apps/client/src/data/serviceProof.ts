import type { Locale } from "@/i18n/config";

type ServiceProof = {
  kind: "client" | "review" | "internal";
  evidenceHref: string;
  copy: Record<Locale, {
    example: string;
    evidence: string;
    reviewPrompt: string;
    proofLabel: string;
  }>;
};

export const serviceProof: Record<string, ServiceProof> = {
  "power-bi-consulting": {
    kind: "client",
    evidenceHref: "https://www.linkedin.com/posts/ioannisbekas_heres-what-we-managed-to-do-with-dave-parfitt-activity-7482097945606062080-MgQz",
    copy: {
      en: {
        example: "Staff availability at Risenfire",
        evidence: "For Risenfire in Ontario, Canada, Ioannis Bekas connected Microsoft Dataverse to Power BI. The report shows each person’s assigned hours, remaining availability and projects. Ioannis describes the work in his public project post. The dashboard and staff records remain private.",
        reviewPrompt: "Describe one decision your team faced and how well the report answered the question.",
        proofLabel: "Read Ioannis’s project post on LinkedIn",
      },
      el: {
        example: "Διαθεσιμότητα προσωπικού στη Risenfire",
        evidence: "Για τη Risenfire στο Οντάριο του Καναδά, ο Ιωάννης Μπέκας συνέδεσε το Microsoft Dataverse με το Power BI. Η αναφορά δείχνει ανά εργαζόμενο τις ώρες που έχουν δεσμευτεί, τον διαθέσιμο χρόνο και τα έργα του. Ο Ιωάννης περιγράφει το έργο σε ανάρτησή του. Η αναφορά και τα στοιχεία προσωπικού παραμένουν ιδιωτικά.",
        reviewPrompt: "Περιγράψτε μια απόφαση που έπρεπε να πάρει η ομάδα σας και πόσο καλά απάντησε η αναφορά στο ερώτημά σας.",
        proofLabel: "Διαβάστε την ανάρτηση του Ιωάννη στο LinkedIn",
      },
      de: {
        example: "Personalplanung bei Risenfire",
        evidence: "Für Risenfire in der kanadischen Provinz Ontario verband Ioannis Bekas Microsoft Dataverse mit Power BI. Der Bericht zeigt je Person die bereits verplanten Stunden, die freie Zeit und die zugehörigen Projekte. Ioannis beschreibt die Umsetzung in einem Beitrag. Das Dashboard und die Personaldaten bleiben vertraulich.",
        reviewPrompt: "Beschreiben Sie eine Entscheidung Ihres Teams und wie gut der Bericht die dazugehörige Frage beantwortet hat.",
        proofLabel: "Projektbeitrag von Ioannis auf LinkedIn lesen",
      },
    },
  },
  "ai-automation": {
    kind: "review",
    evidenceHref: "https://maps.app.goo.gl/dRfe4tXaRSymdoxz5",
    copy: {
      en: {
        example: "Automation in an accounting firm",
        evidence: "Vasilis Antonakakis describes working with Ioannis Bekas on automation and data analysis at his accounting firm. He singles out how well Ioannis understood the firm’s day-to-day operations. His review gives no figures for time saved and names no specific AI model.",
        reviewPrompt: "Describe a routine task and what, if anything, changed for the person checking the work.",
        proofLabel: "Read the accounting firm’s review on Google",
      },
      el: {
        example: "Αυτοματοποίηση σε λογιστικό γραφείο",
        evidence: "Ο Vasilis Antonakakis περιγράφει τη συνεργασία του με τον Ιωάννη Μπέκα στην αυτοματοποίηση εργασιών και την ανάλυση δεδομένων στο λογιστικό του γραφείο. Ξεχωρίζει πόσο καλά κατανόησε ο Ιωάννης την καθημερινή λειτουργία του γραφείου. Η αξιολόγηση δεν αναφέρει συγκεκριμένο μοντέλο AI ή μετρήσεις εξοικονόμησης χρόνου.",
        reviewPrompt: "Περιγράψτε μια επαναλαμβανόμενη εργασία και τι άλλαξε, αν άλλαξε κάτι, για τον άνθρωπο που ελέγχει το αποτέλεσμα.",
        proofLabel: "Διαβάστε την αξιολόγηση του λογιστικού γραφείου στο Google",
      },
      de: {
        example: "Automatisierung in einem Buchhaltungsbüro",
        evidence: "Vasilis Antonakakis berichtet über die Zusammenarbeit mit Ioannis Bekas bei der Automatisierung von Abläufen und der Datenanalyse in seinem Buchhaltungsbüro. Er hebt hervor, wie gut Ioannis den Arbeitsalltag im Büro verstand. Seine Bewertung nennt weder ein bestimmtes KI-Modell noch eine gemessene Zeitersparnis.",
        reviewPrompt: "Beschreiben Sie eine Routineaufgabe und ob sich für die Person, die das Ergebnis prüft, etwas geändert hat.",
        proofLabel: "Bewertung des Buchhaltungsbüros auf Google lesen",
      },
    },
  },
  "data-strategy-cloud": {
    kind: "review",
    evidenceHref: "https://www.linkedin.com/services/page/281b263286b3198352/",
    copy: {
      en: {
        example: "From survey responses to project reports",
        evidence: "Michalis Diakantonis, director of the Hellenic Institute of Cultural Diplomacy, describes Ioannis Bekas’s work there in 2019. Ioannis designed surveys, set up data collection in Excel and managed relational databases. The director credits automated reports with giving the institute timely information for project reviews.",
        reviewPrompt: "Describe how your team checked one figure against its source and any difficulties that remained.",
        proofLabel: "Find the director’s review on LinkedIn",
      },
      el: {
        example: "Από τα ερωτηματολόγια στις αναφορές έργων",
        evidence: "Ο Michalis Diakantonis, διευθυντής του Ελληνικού Ινστιτούτου Πολιτιστικής Διπλωματίας, περιγράφει τη δουλειά του Ιωάννη Μπέκα στο Ινστιτούτο το 2019. Ο Ιωάννης σχεδίασε ερωτηματολόγια, οργάνωσε τη συλλογή δεδομένων στο Excel και διαχειρίστηκε σχεσιακές βάσεις δεδομένων. Σύμφωνα με τον διευθυντή, οι αυτοματοποιημένες αναφορές έδιναν έγκαιρα στοιχεία για την αξιολόγηση των έργων.",
        reviewPrompt: "Περιγράψτε πώς η ομάδα σας έλεγξε ένα αριθμητικό στοιχείο στην αρχική πηγή και ποιες δυσκολίες τυχόν παρέμειναν.",
        proofLabel: "Βρείτε την αξιολόγηση του διευθυντή στο LinkedIn",
      },
      de: {
        example: "Von Umfrageantworten zu Projektberichten",
        evidence: "Michalis Diakantonis, Direktor des Hellenic Institute of Cultural Diplomacy, beschreibt die Arbeit von Ioannis Bekas am Institut im Jahr 2019. Ioannis entwarf Fragebögen, richtete die Datenerfassung in Excel ein und verwaltete relationale Datenbanken. Laut Diakantonis lieferten die automatisierten Berichte rechtzeitig Zahlen für die Projektbewertung.",
        reviewPrompt: "Beschreiben Sie, wie Ihr Team eine Zahl mit der ursprünglichen Quelle abgeglichen hat und welche Schwierigkeiten gegebenenfalls blieben.",
        proofLabel: "Bewertung des Direktors auf LinkedIn finden",
      },
    },
  },
  "web-development-seo": {
    kind: "client",
    evidenceHref: "https://e-synergo.gr/",
    copy: {
      en: {
        example: "Finding a therapy programme at e-synergo",
        evidence: "The e-synergo centre in Acharnes, Greece, credits BI Solutions with its website design and development. Families can explore seven services, including speech and occupational therapy. Each service links to a contact page with opening hours, directions and options to request an appointment by phone or email.",
        reviewPrompt: "Describe a task a visitor tried on your website and where they found it easy or difficult.",
        proofLabel: "Visit the e-synergo website in Greek",
      },
      el: {
        example: "Αναζήτηση θεραπευτικού προγράμματος στο ΣυνΕργώ",
        evidence: "Το κέντρο ΣυνΕργώ στις Αχαρνές αναφέρει την BI Solutions ως υπεύθυνη για τον σχεδιασμό και την ανάπτυξη της ιστοσελίδας του. Οι οικογένειες μπορούν να δουν επτά υπηρεσίες, μεταξύ τους τη λογοθεραπεία και την εργοθεραπεία. Κάθε υπηρεσία οδηγεί σε σελίδα με ωράριο, οδηγίες πρόσβασης, τηλέφωνο και email για ραντεβού.",
        reviewPrompt: "Περιγράψτε τι προσπάθησε να κάνει ένας επισκέπτης στον ιστότοπό σας και σε ποια σημεία η διαδικασία ήταν εύκολη ή δύσκολη.",
        proofLabel: "Επισκεφθείτε την ιστοσελίδα του ΣυνΕργώ",
      },
      de: {
        example: "Ein Therapieangebot bei e-synergo finden",
        evidence: "Das Zentrum e-synergo in Acharnes, Griechenland, nennt BI Solutions als Partner für Webdesign und Entwicklung. Familien können sich über sieben Angebote informieren, darunter Logopädie und Ergotherapie. Jedes Angebot führt zur Kontaktseite mit Öffnungszeiten, Anfahrt und der Möglichkeit, telefonisch oder per E-Mail einen Termin anzufragen.",
        reviewPrompt: "Beschreiben Sie, was jemand auf Ihrer Website erledigen wollte und welche Schritte leicht oder schwierig waren.",
        proofLabel: "Griechische Website von e-synergo besuchen",
      },
    },
  },
  "content-operations-digital-products": {
    kind: "internal",
    evidenceHref: "/resources/ai-prompt-packs",
    copy: {
      en: {
        example: "From a sample exercise to the right PDF",
        evidence: "We organised our own AI exercises into 16 packs by professional task. Readers can compare learning goals and try a sample before choosing an English or Greek PDF. We send a private download link by email. Readers can access the file without creating an account.",
        reviewPrompt: "Describe one piece of content you published and how the handover from draft to delivery went.",
        proofLabel: "Preview the AI learning packs",
      },
      el: {
        example: "Από το δείγμα άσκησης στο σωστό PDF",
        evidence: "Οργανώσαμε τις δικές μας ασκήσεις AI σε 16 πακέτα ανά επαγγελματική δραστηριότητα. Οι αναγνώστες συγκρίνουν τους μαθησιακούς στόχους και δοκιμάζουν μια άσκηση πριν επιλέξουν το PDF στα ελληνικά ή στα αγγλικά. Στέλνουμε με email έναν ιδιωτικό σύνδεσμο λήψης. Η πρόσβαση στο αρχείο δεν απαιτεί λογαριασμό.",
        reviewPrompt: "Περιγράψτε ένα παράδειγμα περιεχομένου που δημοσιεύσατε και πώς κύλησε η συνεργασία από το προσχέδιο μέχρι την παράδοση.",
        proofLabel: "Δείτε τα πακέτα ασκήσεων AI στα αγγλικά και τα ελληνικά",
      },
      de: {
        example: "Von der Probeaufgabe zur passenden PDF-Datei",
        evidence: "Wir haben unsere eigenen KI-Übungen nach beruflichen Aufgaben in 16 Pakete gegliedert. Interessierte können Lernziele vergleichen und eine Aufgabe ausprobieren, bevor sie eine PDF-Datei auf Englisch oder Griechisch auswählen. Den persönlichen Downloadlink erhalten sie per E-Mail. Dafür brauchen sie kein Benutzerkonto.",
        reviewPrompt: "Beschreiben Sie anhand einer Veröffentlichung, wie die Zusammenarbeit vom ersten Entwurf bis zur Auslieferung verlief.",
        proofLabel: "KI-Lernpakete auf Englisch und Griechisch ansehen",
      },
    },
  },
  "training-mentorship": {
    kind: "review",
    evidenceHref: "https://share.google/CPYkT1I5n5lTqU1aZ",
    copy: {
      en: {
        example: "Mentoring for a hospital efficiency study",
        evidence: "A learner writing as ATHANASIOS describes three hours of mentoring each week with Ioannis Bekas. They covered data analysis, model setup and the DEA and AHP methods for a study of hospital efficiency. The learner discusses the pace and clarity of the teaching.",
        reviewPrompt: "Describe a task you tried after a session and which parts, if any, still required guidance.",
        proofLabel: "Read the learner’s review on Google",
      },
      el: {
        example: "Καθοδήγηση για μελέτη αποδοτικότητας νοσοκομείων",
        evidence: "Ο εκπαιδευόμενος που υπογράφει ως ATHANASIOS περιγράφει τρεις ώρες καθοδήγησης την εβδομάδα με τον Ιωάννη Μπέκα. Δούλεψαν πάνω στην ανάλυση δεδομένων, τη διαμόρφωση μοντέλων και τις μεθόδους DEA και AHP για μια μελέτη αποδοτικότητας νοσοκομείων. Ο ίδιος σχολιάζει τον ρυθμό και τη σαφήνεια της διδασκαλίας.",
        reviewPrompt: "Περιγράψτε μια εργασία που δοκιμάσατε μετά τη συνάντηση και σε ποια σημεία χρειαστήκατε επιπλέον βοήθεια, αν υπήρχαν.",
        proofLabel: "Διαβάστε την αξιολόγηση του εκπαιδευόμενου στο Google",
      },
      de: {
        example: "Mentoring für eine Studie zur Effizienz von Krankenhäusern",
        evidence: "Ein Teilnehmer berichtet unter dem Namen ATHANASIOS von drei Stunden Mentoring pro Woche mit Ioannis Bekas. Für eine Studie zur Effizienz von Krankenhäusern bearbeiteten sie Fragen zur Datenanalyse, zum Modellaufbau und zu den Methoden DEA und AHP. Der Teilnehmer beschreibt das Lerntempo und die Verständlichkeit der Erklärungen.",
        reviewPrompt: "Beschreiben Sie eine Aufgabe, die Sie nach einer Sitzung ausprobiert haben, und ob Sie dabei noch Unterstützung brauchten.",
        proofLabel: "Bewertung des Teilnehmers auf Google lesen",
      },
    },
  },
};
