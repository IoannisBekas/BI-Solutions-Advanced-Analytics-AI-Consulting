import type { Locale } from "../i18n/config";
import { serviceFamilyFor } from "./leadAttribution";
import { type heroNeedValues, resolveProjectNeed } from "./projectIntent";

type GuidedNeed = Exclude<(typeof heroNeedValues)[number], "not-sure">;
type Brief = { prompt: string; example: string };

const briefs: Record<GuidedNeed, Record<Locale, Brief>> = {
  "business-intelligence": {
    en: {
      prompt: "Which report or decision needs attention? Tell us who uses it and where the numbers come from.",
      example: "Our finance team needs to reconcile the monthly sales figures in Excel and Power BI.",
    },
    el: {
      prompt: "Ποια αναφορά ή απόφαση σας δυσκολεύει; Ποιος χρησιμοποιεί τα στοιχεία και από πού προέρχονται;",
      example: "Το λογιστήριο θέλει να βρει γιατί οι μηνιαίες πωλήσεις διαφέρουν στο Excel και στο Power BI.",
    },
    de: {
      prompt: "Welcher Bericht oder welche Entscheidung bereitet Ihnen Schwierigkeiten? Wer nutzt die Zahlen und woher stammen sie?",
      example: "Unsere Buchhaltung möchte die monatlichen Umsätze aus Excel und Power BI abgleichen.",
    },
  },
  "ai-automation": {
    en: {
      prompt: "Which task repeats, how often, and which steps need a person to check the result?",
      example: "We check invoices against orders every day. We want AI to flag differences for a reviewer.",
    },
    el: {
      prompt: "Ποια εργασία επαναλαμβάνεται, πόσο συχνά και σε ποια βήματα χρειάζεται ανθρώπινος έλεγχος;",
      example: "Κάθε μέρα συγκρίνουμε τιμολόγια με παραγγελίες. Θέλουμε η AI να εντοπίζει τις αποκλίσεις για έλεγχο.",
    },
    de: {
      prompt: "Welche Aufgabe wiederholt sich wie oft und bei welchen Schritten muss ein Mensch das Ergebnis prüfen?",
      example: "Wir gleichen täglich Rechnungen mit Bestellungen ab. Eine KI soll Abweichungen zur Prüfung markieren.",
    },
  },
  "data-strategy": {
    en: {
      prompt: "Which systems need to share data? Where do delays or conflicting numbers show up?",
      example: "We want to combine CRM and ERP data in the cloud without counting orders twice.",
    },
    el: {
      prompt: "Ποια συστήματα πρέπει να ανταλλάσσουν δεδομένα; Πού υπάρχουν καθυστερήσεις ή αποκλίσεις στα στοιχεία;",
      example: "Θέλουμε να ενώσουμε δεδομένα CRM και ERP στο cloud χωρίς να μετράμε δύο φορές την ίδια παραγγελία.",
    },
    de: {
      prompt: "Welche Systeme sollen Daten austauschen? Wo treten Verzögerungen oder widersprüchliche Zahlen auf?",
      example: "Wir möchten CRM- und ERP-Daten in der Cloud zusammenführen, ohne Aufträge doppelt zu zählen.",
    },
  },
  "web-app": {
    en: {
      prompt: "How do people find your site or app? What should they be able to do once they arrive?",
      example: "We want customers to find our services on Google and request a quote from their phone.",
    },
    el: {
      prompt: "Πώς βρίσκουν οι επισκέπτες τον ιστότοπο ή την εφαρμογή σας; Τι θέλετε να μπορούν να κάνουν εκεί;",
      example: "Θέλουμε οι πελάτες να βρίσκουν τις υπηρεσίες μας στο Google και να ζητούν προσφορά από το κινητό.",
    },
    de: {
      prompt: "Wie finden Besucher Ihre Website oder App? Was sollen sie dort tun können?",
      example: "Kunden sollen unsere Leistungen bei Google finden und am Smartphone ein Angebot anfragen können.",
    },
  },
  "content-operations": {
    en: {
      prompt: "What material do you have, who is it for, and what would you like to publish or sell?",
      example: "We want to turn our recorded webinars into a short course and a workbook for new customers.",
    },
    el: {
      prompt: "Τι υλικό έχετε, σε ποιους απευθύνεται και τι θα θέλατε να δημοσιεύσετε ή να πουλήσετε;",
      example: "Θέλουμε να μετατρέψουμε τα βίντεο των σεμιναρίων μας σε σύντομο μάθημα και οδηγό για νέους πελάτες.",
    },
    de: {
      prompt: "Welches Material haben Sie, wen möchten Sie erreichen und was wollen Sie veröffentlichen oder verkaufen?",
      example: "Aus unseren aufgezeichneten Webinaren möchten wir einen Kurzkurs und ein Arbeitsheft für Neukunden erstellen.",
    },
  },
  "team-enablement": {
    en: {
      prompt: "Who needs training, which tools do they use, and what should they be able to do afterwards?",
      example: "Our analysts know Excel. We need a workshop on building and maintaining Power BI reports.",
    },
    el: {
      prompt: "Σε ποιους απευθύνεται η εκπαίδευση, ποια εργαλεία χρησιμοποιούν και τι θέλετε να μπορούν να κάνουν μετά;",
      example: "Οι αναλυτές μας ξέρουν Excel. Χρειαζόμαστε εργαστήριο για τη δημιουργία και συντήρηση αναφορών Power BI.",
    },
    de: {
      prompt: "Wer soll geschult werden? Mit welchen Werkzeugen arbeitet das Team und was soll es danach beherrschen?",
      example: "Unser Team kennt Excel und möchte im Workshop lernen, wie es Power-BI-Berichte erstellt und pflegt.",
    },
  },
  "career-mentorship": {
    en: {
      prompt: "What experience do you have, which role interests you, and where would you like help?",
      example: "I know SQL and want feedback on my portfolio before applying for my first analyst role.",
    },
    el: {
      prompt: "Τι εμπειρία έχετε, ποιος ρόλος σας ενδιαφέρει και πού χρειάζεστε βοήθεια;",
      example: "Γνωρίζω SQL και θα ήθελα σχόλια για το portfolio μου πριν κάνω αίτηση για την πρώτη μου θέση αναλυτή.",
    },
    de: {
      prompt: "Welche Erfahrung haben Sie, welche Rolle interessiert Sie und wobei wünschen Sie Unterstützung?",
      example: "Ich kenne SQL und wünsche mir Feedback zu meinem Portfolio vor der ersten Bewerbung in der Datenanalyse.",
    },
  },
};

export function projectBriefFor(need: string, locale: Locale) {
  return Object.hasOwn(briefs, need) ? briefs[need as GuidedNeed][locale] : undefined;
}

export function projectNeedFromLink(need: string | null, service: string, product: string) {
  return resolveProjectNeed(need)
    ?? resolveProjectNeed(serviceFamilyFor(need, service))
    ?? (product ? resolveProjectNeed("product-walkthrough") : undefined);
}
