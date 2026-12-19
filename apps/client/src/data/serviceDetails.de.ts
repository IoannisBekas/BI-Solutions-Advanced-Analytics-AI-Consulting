import type { ServiceDetail } from "./serviceDetails";
import type { greekServiceDetailLabels } from "./serviceDetails.el";

export const germanServiceDetailLabels: Record<keyof typeof greekServiceDetailLabels, string> = {
  "When to bring us in": "Wann wir helfen können",
  Deliverables: "Leistungen",
  "How we work": "Wie wir vorgehen",
  "Fees & support": "Kosten und Betreuung",
  Questions: "Fragen",
  Breadcrumb: "Brotkrumennavigation",
  "On this page": "Auf dieser Seite",
  "Meet Ioannis Bekas": "Ioannis Bekas kennenlernen",
  "A useful starting point": "So steigen wir ein",
  "Clear scope, agreed fees, review points, and a documented handoff.": "Wir vereinbaren vorab den Umfang, das Honorar und die Prüftermine. Bei der Übergabe erhalten Sie die Dokumentation.",
  "What the engagement can include.": "Was wir für Sie umsetzen können",
  "Select the work that addresses your requirement. The agreed scope defines which deliverables are included.": "Gemeinsam wählen wir die passenden Leistungen aus und halten fest, welche Ergebnisse Sie erhalten.",
  "From the first question to a usable handoff.": "Vom ersten Gespräch bis zur Übergabe",
  "What to prepare": "Was Sie vorbereiten können",
  "A short description is enough for the initial enquiry. Share sensitive files only after access and data-handling arrangements are agreed.": "Für die erste Anfrage reicht eine kurze Beschreibung. Teilen Sie vertrauliche Dateien erst, wenn wir den Zugriff und den Umgang mit Ihren Daten vereinbart haben.",
  "What determines scope and fees": "Wovon Aufwand und Honorar abhängen",
  "After the handoff": "Nach der Übergabe",
  "Client case study": "Kundenprojekt",
  "Read the case study": "Fallstudie lesen",
  "Independent portfolio demonstration": "Eigenständiges Beispielprojekt",
  "Explore the demonstration": "Beispiel ansehen",
  "Questions before we start": "Vor dem Projektstart",
  "The practical details.": "Häufige Fragen zur Zusammenarbeit",
  "Further reading": "Zum Weiterlesen",
  "Useful context for the next conversation.": "Zur Vorbereitung auf unser Gespräch",
  "Related service:": "Passende Leistung ·",
  "Start with your requirement": "Ihr Projekt",
};

export const germanServiceDetails: Record<string, Omit<ServiceDetail, "slug" | "path" | "need">> = {
  "power-bi-consulting": {
    title: "Power BI-Beratung",
    seoTitle: "Power BI-Beratung für Dashboards, Datenmodelle und DAX",
    description:
      "Ioannis Bekas entwickelt und optimiert Power BI-Berichte. Er prüft Datenmodelle, DAX und Aktualisierungen und dokumentiert die Lösung für Ihr Team.",
    eyebrow: "Business Intelligence · Berichte und Datenmodelle",
    introduction:
      "Bei BI Solutions Group arbeiten Sie direkt mit Power BI-Berater Ioannis Bekas. Von Griechenland aus unterstützt er Ihr Team dabei, Daten aus verschiedenen Systemen zusammenzuführen, Kennzahlen einheitlich zu berechnen und bestehende Berichte zu beschleunigen.",
    startingPoint:
      "Ihre Monatszahlen in Excel stimmen mit dem Dashboard nicht überein? Zeigen Sie uns, bei welcher Kennzahl die Werte abweichen. Wir verfolgen die Berechnung bis zur Datenquelle zurück.",
    fitHeading: "Wann lohnt sich eine Power BI-Beratung?",
    fit: [
      "Controlling und Vertrieb erhalten für denselben Zeitraum unterschiedliche Umsatzzahlen.",
      "Ein Bericht lädt langsam, eine DAX-Berechnung liefert unerwartete Werte oder die geplante Aktualisierung schlägt fehl.",
      "Ihr Team möchte die Berichte selbst pflegen und braucht dafür klare Kennzahlendefinitionen, Zugriffsregeln und eine Dokumentation.",
    ],
    deliverables: [
      {
        title: "Bestehende Berichte prüfen",
        description:
          "Wir untersuchen die Datenquellen, das Modell und die Aktualisierung. Anschließend erhalten Sie eine Liste der Probleme und eine Empfehlung, in welcher Reihenfolge Sie diese angehen sollten.",
      },
      {
        title: "Semantische Modelle und DAX",
        description:
          "Wir strukturieren Tabellen und Beziehungen, bereiten die Daten mit Power Query auf und erstellen wiederverwendbare DAX-Measures. Zu jeder wichtigen Kennzahl halten wir die fachliche Definition und die Berechnung fest.",
      },
      {
        title: "Dashboards für den Arbeitsalltag",
        description:
          "Wir gestalten Berichtsseiten für Führungskräfte und Fachabteilungen. Mit Filtern und Detailansichten kann Ihr Team etwa eine Abweichung im Monatsumsatz bis zu einer Produktgruppe oder Region zurückverfolgen.",
      },
      {
        title: "Aktualisierung und Berechtigungen",
        description:
          "Wir klären, ob ein Gateway erforderlich ist, planen die Aktualisierung und richten bei Bedarf den Zugriff auf Arbeitsbereiche und einzelne Datenzeilen ein. Ihr Team erhält eine Einweisung und eine Betriebsanleitung.",
      },
    ],
    stages: [
      {
        title: "Ziele festlegen",
        description:
          "Wer nutzt den Bericht für welche Entscheidung? Wir definieren die Kennzahlen und legen fest, mit welchen Vergleichswerten wir das Ergebnis prüfen.",
      },
      {
        title: "Daten und Aufwand prüfen",
        description:
          "Wir sichten freigegebene Beispiele oder das vorhandene Modell. Anschließend vereinbaren wir Zugänge, Aufgaben, Ergebnisse und Honorar.",
      },
      {
        title: "Bericht entwickeln und testen",
        description:
          "Wir zeigen Ihnen Zwischenergebnisse, gleichen Summen mit den Quelldaten ab und testen Filter, Berechtigungen und Aktualisierung.",
      },
      {
        title: "Veröffentlichen und übergeben",
        description:
          "Wir stimmen die Veröffentlichung mit Ihnen ab, dokumentieren die Berechnungen und zeigen Ihrem Team, wie es den Bericht pflegt.",
      },
    ],
    prerequisites: [
      "Eine fachliche Ansprechperson und Beispiele für Entscheidungen, die der Bericht erleichtern soll.",
      "Eine Übersicht über die Datenquellen sowie vorhandene Power BI-Dateien und Kennzahlendefinitionen.",
      "Absprachen zu Datenverarbeitung, Zugriffsrechten und Lizenzen vor der Umsetzung.",
    ],
    fees: {
      question: "Was kostet eine Power BI-Beratung?",
      answer: "Bei einer fehlgeschlagenen Aktualisierung reicht es mitunter, eine einzelne Verbindung zu prüfen. Für neue Berichte kalkulieren wir auch das Datenmodell, den Abgleich der Zahlen, Zugriffsrechte und Schulungen ein. Wir vereinbaren das Honorar vor der Umsetzung und weisen Microsoft-Lizenzen separat aus.",
    },
    enquiry: {
      heading: "Welchen Bericht möchten Sie verbessern?",
      brief: "Wer nutzt den Bericht, aus welchen Quellen stammen die Daten und wo tritt das Problem auf? Eine kurze Beschreibung ohne vertrauliche Daten oder Dateien genügt.",
      action: "Power BI-Projekt besprechen",
    },
    scopeDrivers: [
      "Anzahl, Qualität und Zugänglichkeit der Datenquellen",
      "Aufbau des Datenmodells und Komplexität der DAX-Berechnungen",
      "Berichtsseiten, Nutzergruppen, Berechtigungen und Häufigkeit der Aktualisierung",
      "Aufwand für Migration, Datenabgleich, Dokumentation und Schulung",
    ],
    maintenance:
      "Bei Bedarf unterstützen wir Sie bei fehlgeschlagenen Aktualisierungen, Änderungen an den Datenquellen, neuen Kennzahlen und langen Ladezeiten. Für die laufende Betreuung vereinbaren wir Zuständigkeiten, Prüftermine, Zugänge und Reaktionszeiten.",
    questions: [
      {
        question: "Können Sie einen bestehenden Power BI-Bericht reparieren?",
        answer:
          "Ja. Wir prüfen zunächst die betroffenen Berechnungen, Beziehungen und Datenquellen. So lässt sich klären, ob eine einzelne Korrektur ausreicht oder das Datenmodell angepasst werden muss.",
      },
      {
        question: "Worin unterscheiden sich Bericht und semantisches Modell?",
        answer:
          "Im Bericht sehen und filtern Sie die Ergebnisse. Das semantische Modell enthält die Tabellen, Beziehungen und Berechnungen, auf die der Bericht zugreift. Mehrere Berichte können dadurch dieselbe Definition einer Kennzahl nutzen.",
      },
      {
        question: "Können wir mit einer einzelnen Aufgabe anfangen?",
        answer:
          "Ja. Eine fehlerhafte Aktualisierung, ein bestimmtes DAX-Measure oder ein monatlicher Excel-Bericht kann der Ausgangspunkt sein. Vor Beginn vereinbaren wir, was wir untersuchen oder umsetzen.",
      },
      {
        question: "Wie funktioniert die Zusammenarbeit über Ländergrenzen hinweg?",
        answer:
          "Wir arbeiten per Fernzugriff und Videokonferenz mit internationalen Teams zusammen. Zu Projektbeginn stimmen wir Besprechungszeiten, Zugänge, Zwischenergebnisse und die Übergabe ab.",
      },
      {
        question: "Sind Power BI-Lizenzen im Honorar enthalten?",
        answer:
          "Wir prüfen vorab, welche Lizenzen und Arbeitsbereiche Sie benötigen. Kosten für Microsoft-Lizenzen und andere Plattformen weisen wir getrennt vom Beratungshonorar aus.",
      },
      {
        question: "Können Sie unseren monatlichen Excel-Bericht in Power BI umsetzen?",
        answer:
          "Ja. Wir übertragen die Formeln in Power Query oder DAX und gleichen die Summen mit dem freigegebenen Bericht eines abgeschlossenen Monats ab. Dann testen wir die nächste Aktualisierung und dokumentieren, welche Schritte Ihr Team weiterhin selbst übernimmt.",
      },
    ],
    resources: [
      {
        label: "Anforderungen an Dashboards",
        href: "/blog/dashboard-requirements-before-power-bi-build",
        description: "Welche Fragen Sie zu Kennzahlen, Nutzern, Datenquellen und Aktualisierungen vorab klären sollten.",
      },
      {
        label: "Semantische Modelle in Power BI",
        href: "/blog/semantic-modeling-power-bi-clean-models",
        description: "Wie ein gemeinsames Modell die Vergleichbarkeit mehrerer Berichte verbessert.",
      },
      {
        label: "Kennzahlen einheitlich definieren",
        href: "/blog/kpi-dictionary-business-intelligence",
        description: "Wie Ihr Team die Berechnung, Datenquellen und Zuständigkeiten für jede Kennzahl festlegt.",
      },
    ],
    caseStudy: {
      title: "Kapazitätsplanung mit Power BI für Risenfire",
      href: "/case-studies/risenfire-workforce-reporting",
      description:
        "Für Risenfire in Orangeville, Kanada, haben wir Dataverse mit einem semantischen Modell in Power BI verbunden und die Aktualisierung nach Zeitplan eingerichtet. Das Dashboard zeigt verfügbare Kapazitäten, gebuchte Stunden und den verbleibenden Aufwand je Projekt.",
    },
    demonstration: {
      title: "Prüfergebnisse und offene Maßnahmen im Überblick",
      href: "/case-studies/unicef-audit-compliance",
      description:
        "Dieses eigenständige Power BI-Beispiel zeigt anhand synthetischer Daten, wie sich Prüfungsergebnisse, Länderrisiken und der Stand von Empfehlungen gemeinsam auswerten lassen. Es entstand ohne Auftrag, Mitwirkung oder Empfehlung von UNICEF.",
    },
    relatedService: {
      label: "KI-Automatisierung",
      href: "/services/ai-automation",
    },
  },
  "ai-automation": {
    title: "Abläufe mit KI automatisieren",
    seoTitle: "KI-Automatisierung für Geschäftsprozesse und Dokumente",
    description:
      "Ioannis Bekas entwickelt KI-Workflows für Dokumente und Anfragen. Gemeinsam planen Sie die Anbindung Ihrer Systeme, Qualitätsprüfungen und Freigaben.",
    eyebrow: "Angewandte KI · Prozessautomatisierung",
    introduction:
      "Ihr Team liest täglich ähnliche Anfragen, überträgt Daten aus Dokumenten oder sucht in internen Unterlagen? Ioannis Bekas, Gründer der BI Solutions Group in Griechenland, entwickelt mit Ihnen einen KI-Workflow, der Ihre bestehenden Systeme nutzt und klare Freigaben vorsieht.",
    startingPoint:
      "Nehmen wir eine eingehende Rechnung. Welche Felder muss das System erfassen? Welche Werte lassen sich mit der Bestellung abgleichen? Wer prüft den Vorgang, wenn der Betrag abweicht?",
    fitHeading: "Welche Abläufe eignen sich für die Automatisierung?",
    fit: [
      "Ihr Team sortiert regelmäßig ähnliche E-Mails, erfasst Dokumentendaten oder leitet Anfragen an verschiedene Abteilungen weiter.",
      "Ein erster KI-Prototyp funktioniert in der Demo. Für den Einsatz im Alltag fehlen noch Schnittstellen, Berechtigungen und Qualitätsprüfungen.",
      "Mitarbeitende erfassen dieselben Angaben in mehreren Systemen. Bei unvollständigen oder widersprüchlichen Daten ist die Zuständigkeit unklar.",
    ],
    deliverables: [
      {
        title: "Prozessanalyse und Pilotprojekt",
        description:
          "Wir erfassen den aktuellen Ablauf, den Zeitaufwand und typische Ausnahmen. Für jeden Schritt klären wir, ob feste Regeln, ein KI-Modell oder die fachliche Einschätzung eines Menschen sinnvoll sind.",
      },
      {
        title: "Dokumente und internes Wissen",
        description:
          "Wir planen, wie das System Dokumente einliest, einordnet, zusammenfasst oder gezielt durchsucht. Gemeinsam legen wir fest, welche Quellen es verwenden darf und welche Belege zu einem Ergebnis gehören.",
      },
      {
        title: "Integration und Freigabe",
        description:
          "Wir verbinden die vereinbarten Systeme über verfügbare Schnittstellen. Bei fehlenden Angaben oder Abweichungen kann der Vorgang zur Prüfung an eine zuständige Person gehen. Berechtigungen und Freigaben richten wir nach Ihren Vorgaben ein.",
      },
      {
        title: "Qualitätsprüfung und Betrieb",
        description:
          "Wir testen typische Fälle und kritische Fehler, dokumentieren die Abnahmekriterien und klären, wer Qualität und laufende Kosten überwacht. Ihr Team erhält Anleitungen für Betrieb und Änderungen.",
      },
    ],
    stages: [
      {
        title: "Ablauf auswählen",
        description:
          "Wir beschreiben Auslöser, Eingaben, gewünschte Ergebnisse und bisherigen Aufwand. Wir legen fest, wo eine Person die Entscheidung freigeben muss.",
      },
      {
        title: "Prototyp erproben",
        description:
          "Mit freigegebenen Beispielen prüfen wir die Machbarkeit und suchen gezielt nach schwierigen Fällen. Vor dem Ausbau vereinbaren wir messbare Abnahmekriterien.",
      },
      {
        title: "Systeme verbinden und testen",
        description:
          "Wir prüfen die Qualität der Ergebnisse, Zugriffsrechte, Fehlerbehandlung, Wiederholungsversuche, Laufzeiten und Kosten anhand der vereinbarten Kriterien.",
      },
      {
        title: "Pilotbetrieb auswerten",
        description:
          "Die künftigen Nutzer testen den Ablauf. Vor dem breiteren Einsatz klären wir, wer den Betrieb überwacht, Änderungen prüft und bei Störungen eingreift.",
      },
    ],
    prerequisites: [
      "Eine Ansprechperson, die den Ablauf, typische Ausnahmen und die Folgen möglicher Fehler kennt.",
      "Freigegebene Beispiele und Ihre Vorgaben zum Umgang mit vertraulichen und personenbezogenen Daten.",
      "Eine Übersicht über vorhandene Systeme, Schnittstellen, Zugriffsrechte und Freigabeprozesse.",
    ],
    fees: {
      question: "Was kostet die Automatisierung eines Prozesses mit KI?",
      answer: "Der Projektaufwand hängt vor allem von der Anzahl der Schnittstellen, der Datenaufbereitung und den erforderlichen Prüfungen ab. Hinzu kommen je nach Lösung laufende Kosten für Modelle, Hosting, Software und Betreuung. Wir besprechen beide Kostenarten vor der Umsetzung.",
    },
    enquiry: {
      heading: "Welche Aufgabe würden Sie zuerst automatisieren?",
      brief: "Wie oft fällt die Aufgabe an, welche Software nutzen Sie und wer prüft das Ergebnis? Beschreiben Sie einen typischen Ausnahmefall ohne personenbezogene Daten oder vertrauliche Dokumente.",
      action: "KI-Workflow besprechen",
    },
    scopeDrivers: [
      "Menge, Sprachen, Qualität und Vielfalt der eingehenden Dokumente und Anfragen",
      "Anzahl der angebundenen Systeme und Funktionsumfang der Schnittstellen",
      "Anforderungen an Tests, Berechtigungen, Freigaben und Nachvollziehbarkeit",
      "Hosting, Modellnutzung, Überwachung und laufende Betreuung",
    ],
    maintenance:
      "Ändern sich Dokumentvorlagen, Modelle, Prompts oder angebundene Systeme, sollten Sie die Ergebnisse erneut prüfen. Wir können Fehler untersuchen, Testfälle aktualisieren und Qualität sowie Nutzungskosten überwachen. Den Umfang der Betreuung und die Zuständigkeiten vereinbaren wir gesondert.",
    questions: [
      {
        question: "Welcher Prozess eignet sich für ein erstes KI-Projekt?",
        answer:
          "Gut geeignet ist ein häufiger, klar abgegrenzter Vorgang mit einer zuständigen Person und einem überprüfbaren Ergebnis. Ein Beispiel ist die Zuordnung eingehender Anfragen zu Fachabteilungen. Für die Auswahl prüfen wir, wie zuverlässig die Zuordnung sein muss und welche Folgen ein Fehler hätte.",
      },
      {
        question: "Braucht jeder Schritt ein KI-Modell?",
        answer:
          "Nein. Für Pflichtfelder, Betragsgrenzen und Benachrichtigungen reichen oft feste Regeln. Ein KI-Modell kann helfen, wenn das System unterschiedlich formulierte Texte verstehen oder Angaben in wechselnden Dokumentformaten finden soll.",
      },
      {
        question: "Können wir unsere vorhandene Software weiterverwenden?",
        answer:
          "Das hängt von Schnittstellen, Zugriffsrechten und Lizenzen ab. Wir prüfen, welche Systeme sich direkt verbinden lassen, wo ein manueller Schritt sinnvoll bleibt und ob zusätzliche Infrastruktur erforderlich ist.",
      },
      {
        question: "Wie prüfen Sie die Qualität der KI-Ergebnisse?",
        answer:
          "Wir vergleichen die Ergebnisse mit geprüften Beispielen. Bei der Verarbeitung von Rechnungen können wir etwa messen, wie oft Rechnungsnummer, Datum und Betrag korrekt erfasst wurden und wie viele Vorgänge eine Nachbearbeitung erfordern.",
      },
      {
        question: "Wie gehen Sie mit sensiblen Daten um?",
        answer:
          "Vor der Umsetzung klären wir, welche Daten verarbeitet werden dürfen, wer Zugriff erhält, welche Anbieter beteiligt sind und wie lange Daten gespeichert werden. Bitte senden Sie mit der ersten Anfrage keine vertraulichen Dokumente oder personenbezogenen Beispieldaten.",
      },
      {
        question: "Wie prüfen wir, ob das Pilotprojekt Zeit spart?",
        answer:
          "Vergleichen Sie beide Abläufe anhand derselben Anfragen. Rechnen Sie die Zeit für Prüfungen, Korrekturen und Sonderfälle ein. Bewerten Sie vor einer Ausweitung sowohl die Fehlerquote als auch die Arbeitszeit pro abgeschlossener Anfrage.",
      },
    ],
    resources: [
      {
        label: "Dokumente mit KI verarbeiten",
        href: "/blog/ai-document-workflows-professional-services",
        description: "Wie Dienstleister Dokumente vom Eingang bis zur Freigabe bearbeiten können.",
      },
      {
        label: "Vom Prompt zum festen Ablauf",
        href: "/blog/prompt-workflow-design-business-teams",
        description: "Wie Ihr Team Eingaben, Ergebnisse und Kontrollschritte definiert.",
      },
      {
        label: "KI-Workflows im Betrieb prüfen",
        href: "/blog/model-monitoring-ai-workflows",
        description: "Wie sich Änderungen bei Qualität, Kosten und Antwortzeiten erkennen lassen.",
      },
    ],
    relatedService: {
      label: "Power BI-Beratung",
      href: "/services/power-bi-consulting",
    },
  },
};
