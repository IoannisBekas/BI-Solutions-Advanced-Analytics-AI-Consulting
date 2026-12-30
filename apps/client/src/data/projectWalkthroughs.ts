import type { Locale } from "@/i18n/config";

type Walkthrough = {
  heading: string;
  example: string;
  check: string;
  link: string;
};

// Keep these in the detail route. The examples describe the captured interfaces
// in public/assets/projects/<slug>/cover.webp.
const walkthroughs: Partial<Record<string, { href: string } & Record<Locale, Walkthrough>>> = {
  "bark-n-groom": {
    href: "/projects/e-synergo",
    en: {
      heading: "What do I need to know before I call the groomer?",
      example: "A dog owner in Keratsini might need a nail trim today and a haircut later. The first screen lists bathing, haircuts and nail care. The owner can check the price list, look up directions and call to agree on a time.",
      check: "The phone number appears twice, above the menu and beside the photo. A returning visitor can skip the service list and call straight away.",
      link: "Compare how e-synergo handles appointment requests",
    },
    el: {
      heading: "Τι χρειάζεται να ξέρω πριν κλείσω ραντεβού για τον σκύλο μου;",
      example: "Ένας κηδεμόνας στο Κερατσίνι μπορεί να θέλει κόψιμο νυχιών σήμερα και κούρεμα αργότερα. Στην πρώτη οθόνη βλέπει τις επιλογές για μπάνιο, κούρεμα και περιποίηση νυχιών. Μπορεί να συμβουλευτεί τον τιμοκατάλογο, να δει τις οδηγίες πρόσβασης και να συμφωνήσει την ώρα τηλεφωνικά.",
      check: "Το τηλέφωνο εμφανίζεται πάνω από το μενού και δίπλα στη φωτογραφία. Όποιος γνωρίζει ήδη τον χώρο μπορεί να καλέσει αμέσως.",
      link: "Δείτε πώς ζητούν ραντεβού οι γονείς στο ΣυνΕργώ",
    },
    de: {
      heading: "Was möchte ich vor dem Anruf beim Hundesalon wissen?",
      example: "Wer in Keratsini heute die Krallen seines Hundes kürzen und erst später das Fell schneiden lassen möchte, sieht schon auf der ersten Seite die Angebote für Bad, Schur und Krallenpflege. Vor der Terminabsprache am Telefon lassen sich Preise und Anfahrt prüfen.",
      check: "Die Telefonnummer steht über dem Menü und neben dem Foto. Stammkunden können direkt anrufen, ohne die Leistungen erneut durchzugehen.",
      link: "So fragen Eltern bei e-synergo einen Termin an",
    },
  },
  "accounting-website-template": {
    href: "/case-studies/accounting-firm-automation",
    en: {
      heading: "Can a business owner find payroll help in another language?",
      example: "In the Swedish preview, “Tjänster” opens the service list. Look for payroll, then switch languages and find the same service again. The consultation button, “Boka ett samtal”, appears both in the menu and below the introduction.",
      check: "The form is a demo. A useful translation check is whether the visitor can tell which service they are asking about before entering any details.",
      link: "How another accounting firm described its automation project",
    },
    el: {
      heading: "Πώς βρίσκει μια επιχείρηση υπηρεσίες μισθοδοσίας σε άλλη γλώσσα;",
      example: "Στη σουηδική εκδοχή, η επιλογή «Tjänster» οδηγεί στις υπηρεσίες. Βρείτε τη μισθοδοσία, αλλάξτε γλώσσα και αναζητήστε ξανά την ίδια υπηρεσία. Το κουμπί «Boka ett samtal» για τηλεφωνική συνάντηση εμφανίζεται στο μενού και κάτω από την εισαγωγή.",
      check: "Η φόρμα είναι δοκιμαστική. Για να ελέγξετε τη μετάφραση, δείτε αν ο επισκέπτης καταλαβαίνει ποια υπηρεσία αφορά το αίτημα πριν συμπληρώσει τα στοιχεία του.",
      link: "Διαβάστε την εμπειρία ενός άλλου λογιστικού γραφείου από ένα έργο αυτοματοποίησης",
    },
    de: {
      heading: "Wie findet ein Betrieb die Lohnbuchhaltung in einer anderen Sprache?",
      example: "In der schwedischen Ansicht führt „Tjänster“ zu den Leistungen. Suchen Sie die Lohnbuchhaltung, wechseln Sie die Sprache und suchen Sie das Angebot erneut. Die Schaltfläche „Boka ett samtal“ für ein Beratungsgespräch steht im Menü und unter der Einführung.",
      check: "Das Formular dient zur Demonstration. Prüfen Sie bei der Übersetzung, ob vor der Eingabe persönlicher Daten klar ist, um welche Leistung es geht.",
      link: "Zum Erfahrungsbericht einer anderen Kanzlei über ihr Automatisierungsprojekt",
    },
  },
  "boutique-pilates-wellness": {
    href: "/case-studies/multilingual-enquiry-journey",
    en: {
      heading: "Is there a Reformer class that fits my schedule?",
      example: "The studio photo shows the equipment. Directly below the studio name, visitors can see Reformer, Yoga, Aerial and Wellness together. Someone who already knows they want Reformer can go straight to “See availability”.",
      check: "Try the booking flow on a phone. After choosing a class, can you still see its name when comparing times? That detail matters when two classes start at the same hour.",
      link: "See how we tested service choices on mobile in three languages",
    },
    el: {
      heading: "Υπάρχει μάθημα Reformer σε ώρα που με βολεύει;",
      example: "Η φωτογραφία δείχνει τον εξοπλισμό του στούντιο. Κάτω από την επωνυμία φαίνονται μαζί οι επιλογές Reformer, Yoga, Aerial και Wellness. Όποιος έχει ήδη αποφασίσει ότι θέλει Reformer μπορεί να περάσει κατευθείαν στο «See availability» για να δει τη διαθεσιμότητα.",
      check: "Δοκιμάστε την κράτηση από κινητό. Όταν συγκρίνετε ώρες, βλέπετε ακόμη ποιο μάθημα επιλέξατε; Αυτό έχει σημασία όταν δύο μαθήματα ξεκινούν την ίδια ώρα.",
      link: "Πώς ελέγξαμε την επιλογή υπηρεσίας από κινητό σε τρεις γλώσσες",
    },
    de: {
      heading: "Welcher Reformer-Kurs passt in meinen Zeitplan?",
      example: "Auf dem Foto sind die Geräte des Studios zu sehen. Direkt unter dem Namen stehen die Angebote Reformer, Yoga, Aerial und Wellness. Wer schon weiß, dass es Reformer sein soll, kann über „See availability“ gleich die Verfügbarkeit prüfen.",
      check: "Testen Sie die Buchung auf dem Smartphone. Bleibt beim Vergleich der Termine der gewählte Kurs sichtbar? Das hilft besonders, wenn zwei Kurse gleichzeitig beginnen.",
      link: "Wie wir die mobile Leistungsauswahl in drei Sprachen getestet haben",
    },
  },
  "return-lab": {
    href: "/case-studies/ai-learning-products",
    en: {
      heading: "Can you explain a result before running the simulation?",
      example: "Choose a worked example in Curriculum. Look up an unfamiliar symbol in Reference, then change one input in a simulation. Before running it again, predict whether the result will rise or fall and explain why.",
      check: "The reading counter tracks what you have covered. Use Review to check your reasoning, especially when the result surprises you.",
      link: "See how we paired AI lessons with practice tasks",
    },
    el: {
      heading: "Μπορείτε να προβλέψετε το αποτέλεσμα μιας προσομοίωσης;",
      example: "Διαλέξτε ένα λυμένο παράδειγμα από την ενότητα Curriculum. Αναζητήστε ένα άγνωστο σύμβολο στο Reference και αλλάξτε μία μόνο τιμή στην προσομοίωση. Πριν τη δοκιμάσετε ξανά, εξηγήστε αν περιμένετε αύξηση ή μείωση και γιατί.",
      check: "Ο μετρητής δείχνει πόσα κείμενα έχετε διαβάσει. Ελέγξτε το σκεπτικό σας στην ενότητα Review, ιδίως όταν το αποτέλεσμα διαφέρει από την πρόβλεψή σας.",
      link: "Πώς συνδυάσαμε μαθήματα τεχνητής νοημοσύνης με πρακτικές ασκήσεις",
    },
    de: {
      heading: "Können Sie das Ergebnis vor der Simulation erklären?",
      example: "Wählen Sie unter „Curriculum“ ein durchgerechnetes Beispiel. Schlagen Sie ein unbekanntes Symbol unter „Reference“ nach und ändern Sie in der Simulation einen einzigen Eingabewert. Begründen Sie vor dem nächsten Durchlauf, ob das Ergebnis steigen oder sinken dürfte.",
      check: "Der Zähler zeigt, wie viele Texte Sie gelesen haben. Überprüfen Sie unter „Review“ Ihren Lösungsweg, gerade wenn das Ergebnis Sie überrascht.",
      link: "Wie wir KI-Lektionen mit praktischen Übungen verbunden haben",
    },
  },
  "everywatch-market-dashboard": {
    href: "/blog/kpi-dictionary-business-intelligence",
    en: {
      heading: "Why does the dashboard show 83.3% when 219 of 300 watches sold?",
      example: "Dividing 219 sales by all 300 listings gives 73%. The Sell-through card counts only closed listings in its denominator. That explains the higher percentage in the screenshot.",
      check: "Try selecting one brand and comparing two sales channels. Keep the region and listing status fixed. All 300 records are synthetic, so the comparison illustrates the calculation.",
      link: "Document a KPI’s formula and exclusions",
    },
    el: {
      heading: "Γιατί βλέπουμε 83,3% ενώ πουλήθηκαν 219 από τα 300 ρολόγια;",
      example: "Αν διαιρέσουμε τις 219 πωλήσεις με το σύνολο των 300 αγγελιών, προκύπτει 73%. Η κάρτα Sell-through υπολογίζει το ποσοστό μόνο στις αγγελίες που έχουν κλείσει. Έτσι εξηγείται το υψηλότερο ποσοστό στο στιγμιότυπο.",
      check: "Επιλέξτε μία μάρκα και συγκρίνετε δύο κανάλια πώλησης. Κρατήστε σταθερά την περιοχή και την κατάσταση των αγγελιών. Οι 300 εγγραφές είναι συνθετικές και χρησιμεύουν για την επίδειξη του υπολογισμού.",
      link: "Πώς καταγράφουμε τον τύπο ενός δείκτη και τις εξαιρέσεις του",
    },
    de: {
      heading: "Warum stehen dort 83,3 %, wenn 219 von 300 Uhren verkauft wurden?",
      example: "Teilt man die 219 Verkäufe durch alle 300 Inserate, erhält man 73 %. Die Kennzahl „Sell-through“ berücksichtigt im Nenner nur abgeschlossene Inserate. Deshalb ist die Quote im Screenshot höher.",
      check: "Wählen Sie eine Marke und vergleichen Sie zwei Vertriebskanäle. Lassen Sie Region und Inseratsstatus unverändert. Alle 300 Datensätze sind synthetisch und veranschaulichen die Berechnung.",
      link: "Formel und Ausnahmen einer Kennzahl dokumentieren",
    },
  },
};

export function projectWalkthrough(slug: string, locale: Locale) {
  const entry = walkthroughs[slug];
  return entry && { ...entry[locale], href: entry.href };
}
