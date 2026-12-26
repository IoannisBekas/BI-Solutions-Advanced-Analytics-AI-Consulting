import { ArrowRight, ExternalLink } from "lucide-react";
import { Link } from "wouter";
import { portfolioCopy } from "@/data/portfolio";
import type { Locale } from "@/i18n/config";
import { trackEvent } from "@/lib/analytics";

export const synergoTitles = {
  en: "e-synergo — Therapy centre website in Acharnes, Greece",
  el: "ΣυνΕργώ — Ιστοσελίδα κέντρου θεραπειών στις Αχαρνές",
  de: "e-synergo — Website für ein Therapiezentrum in Acharnes",
};

const copy = {
  en: {
    label: "Website design and development in Greece",
    heading: "How does a parent go from a programme to an enquiry?",
    brief: "One parent may know exactly which service to ask about. Another may want to speak to someone first. The e-synergo homepage offers both routes from the opening screen.",
    steps: [
      ["Choose a starting point", "The appointment link goes straight to the contact page. Parents who want to explore first can browse short descriptions of all seven programmes."],
      ["Find the right section", "The services page groups the programmes in a single list of links. Choosing speech therapy takes the reader to a short explanation, a list of topics and an appointment link."],
      ["Contact the centre", "The link leads to the centre’s hours, phone number, email and directions in Google Maps. The family arranges the appointment directly with the centre."],
    ],
    programmes: "View the programme sections in Greek",
    contact: "See the contact options in Greek",
    evidence: "The centre credits BI Solutions Group for design and development in its website footer. These pages show how to make an enquiry. They give no figures for appointments or changes in enquiry volume.",
    checksTitle: "Try this on your own website",
    checks: [
      "Open a service page on a phone without going through the homepage. Can you tell where the business operates?",
      "Choose one service and follow its next step. Is it clear whether you are requesting an appointment or reserving a time?",
      "Look for a way to get in touch after hours. Can you find it without going back to the main menu?",
    ],
    references: "See web development references",
  },
  el: {
    label: "Σχεδιασμός και ανάπτυξη ιστοσελίδων στην Ελλάδα",
    heading: "Πώς περνά ένας γονιός από την περιγραφή ενός προγράμματος στην επικοινωνία;",
    brief: "Ένας γονιός μπορεί να ξέρει ήδη ποια υπηρεσία τον ενδιαφέρει. Ένας άλλος μπορεί να θέλει πρώτα να μιλήσει με κάποιον. Η αρχική σελίδα του ΣυνΕργώ προσφέρει και τις δύο επιλογές από την πρώτη οθόνη.",
    steps: [
      ["Επιλογή διαδρομής", "Ο σύνδεσμος για ραντεβού οδηγεί απευθείας στη σελίδα επικοινωνίας. Όσοι θέλουν πρώτα να ενημερωθούν μπορούν να διαβάσουν σύντομες περιγραφές και των επτά προγραμμάτων."],
      ["Εντοπισμός της υπηρεσίας", "Η σελίδα υπηρεσιών συγκεντρώνει τα προγράμματα σε μία λίστα συνδέσμων. Με την επιλογή της λογοθεραπείας ο γονιός βρίσκει μια σύντομη περιγραφή, τους τομείς παρέμβασης και σύνδεσμο για ραντεβού."],
      ["Επικοινωνία με το κέντρο", "Ο σύνδεσμος οδηγεί στο ωράριο, το τηλέφωνο, το email και τις οδηγίες πρόσβασης μέσω Google Maps. Η οικογένεια κανονίζει το ραντεβού απευθείας με το κέντρο."],
    ],
    programmes: "Δείτε τις ενότητες των προγραμμάτων",
    contact: "Δείτε τους τρόπους επικοινωνίας",
    evidence: "Στο υποσέλιδο του ιστοτόπου του, το κέντρο αναφέρει την BI Solutions Group για τον σχεδιασμό και την ανάπτυξη. Οι σελίδες αυτές δείχνουν πώς επικοινωνεί ένας γονιός με το κέντρο. Δεν αναφέρουν αριθμό ραντεβού ή μεταβολή στον όγκο των αιτημάτων.",
    checksTitle: "Δοκιμάστε το στη δική σας ιστοσελίδα",
    checks: [
      "Ανοίξτε στο κινητό μια σελίδα υπηρεσίας χωρίς να περάσετε από την αρχική. Φαίνεται σε ποια περιοχή δραστηριοποιείται η επιχείρηση;",
      "Επιλέξτε μία υπηρεσία και ακολουθήστε το επόμενο βήμα. Είναι σαφές αν ζητάτε ραντεβού ή δεσμεύετε συγκεκριμένη ώρα;",
      "Αναζητήστε τρόπο επικοινωνίας εκτός ωραρίου. Μπορείτε να τον βρείτε χωρίς να επιστρέψετε στο κεντρικό μενού;",
    ],
    references: "Δείτε παραδείγματα έργων ανάπτυξης ιστοσελίδων",
  },
  de: {
    label: "Webdesign und Webentwicklung in Griechenland",
    heading: "Wie gelangen Eltern vom Therapieangebot zur Anfrage?",
    brief: "Manche Eltern wissen schon, welches Angebot sie interessiert. Andere möchten zuerst mit jemandem sprechen. Die Startseite von e-synergo bietet beide Wege auf den ersten Blick.",
    steps: [
      ["Einstieg wählen", "Der Link zur Terminanfrage führt direkt zur Kontaktseite. Wer sich zuerst informieren möchte, findet zu allen sieben Angeboten eine kurze Beschreibung."],
      ["Passendes Angebot finden", "Die Leistungsseite verlinkt alle Angebote in einer Liste. Wer Logopädie auswählt, gelangt zu einer kurzen Erklärung, den Themen der Therapie und einem Link zur Terminanfrage."],
      ["Kontakt aufnehmen", "Der Link führt zu Öffnungszeiten, Telefonnummer, E-Mail und Anfahrt über Google Maps. Die Familie vereinbart den Termin direkt mit dem Zentrum."],
    ],
    programmes: "Angebote auf Griechisch ansehen",
    contact: "Kontaktmöglichkeiten auf Griechisch ansehen",
    evidence: "In der Fußzeile nennt das Zentrum die BI Solutions Group als Verantwortliche für Design und Entwicklung. Die Seiten zeigen den Weg zur Anfrage. Sie enthalten keine Angaben zur Anzahl der Termine oder zur Entwicklung des Anfragevolumens.",
    checksTitle: "Testen Sie Ihre eigene Website",
    checks: [
      "Öffnen Sie auf dem Smartphone eine Leistungsseite direkt. Erkennen Sie, in welcher Region das Unternehmen tätig ist?",
      "Wählen Sie ein Angebot und folgen Sie dem nächsten Schritt. Ist klar, ob Sie einen Termin anfragen oder eine feste Uhrzeit buchen?",
      "Suchen Sie nach einer Kontaktmöglichkeit außerhalb der Öffnungszeiten. Finden Sie diese, ohne ins Hauptmenü zurückzukehren?",
    ],
    references: "Referenzen zur Webentwicklung ansehen",
  },
};

export function SynergoCaseStudy({ locale, site }: { locale: Locale; site: string }) {
  const text = copy[locale];
  const sources = [
    { path: "services/", title: text.programmes },
    { path: "contact/", title: text.contact },
  ];
  const linkStyle = "inline-flex min-h-11 items-center gap-2 font-semibold underline decoration-gray-300 underline-offset-4 hover:decoration-current";
  return (
    <>
      <section translate="no" className="lg:col-span-2">
        <p className="text-sm font-semibold uppercase tracking-wider text-[var(--brand-accent)]">{text.label}</p>
        <h2 className="section-title mt-4 max-w-4xl">{text.heading}</h2>
        <p className="body-lead reading-width mt-5 text-gray-600">{text.brief}</p>
        <ol className="mt-8 grid gap-6 md:grid-cols-3">
          {text.steps.map(([title, detail], index) => (
            <li key={title} className="border-t border-gray-300 pt-5">
              <span className="font-semibold tabular-nums text-[var(--brand-accent)]" aria-hidden="true">0{index + 1}</span>
              <h3 className="card-title mt-3">{title}</h3>
              <p className="mt-3 leading-relaxed text-gray-700">{detail}</p>
            </li>
          ))}
        </ol>
        <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
          {sources.map(({ path, title }) => (
            <a key={path} href={site + path} target="_blank" rel="noopener noreferrer" className={linkStyle}
              onClick={() => trackEvent("proof_source_click", {
                project: "e-synergo", service: "web-development-seo", locale, proof_source: "live_website", target: site + path,
              })}>
              {title}
              <ExternalLink className="size-4 shrink-0" aria-hidden="true" />
              <span className="sr-only">{portfolioCopy.newTab[locale]}</span>
            </a>
          ))}
        </div>
        <p className="mt-4 max-w-4xl text-sm leading-relaxed text-gray-600">{text.evidence}</p>
      </section>
      <section translate="no" className="content-panel">
        <h2 className="article-heading">{text.checksTitle}</h2>
        <ol className="mt-5 list-decimal space-y-4 pl-5 leading-relaxed text-gray-700 marker:font-semibold">
          {text.checks.map(check => <li key={check} className="pl-1">{check}</li>)}
        </ol>
        <Link href="/reviews#web-development-seo" className={linkStyle + " mt-8"}>
          {text.references} <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
        </Link>
      </section>
    </>
  );
}
