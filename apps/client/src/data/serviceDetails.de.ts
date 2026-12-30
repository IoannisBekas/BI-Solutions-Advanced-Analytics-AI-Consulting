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
    heading: "Power BI-Berichte prüfen und Ladezeiten verkürzen",
    seoTitle: "Power BI-Beratung für Controlling und Vertrieb | DAX",
    description:
      "Lädt Ihr Power BI-Bericht langsam oder weichen die Umsätze von Excel ab? Ioannis Bekas prüft das Datenmodell und testet die Lösung mit Ihrem Team.",
    eyebrow: "Business Intelligence · Berichte und Datenmodelle",
    introduction:
      "Zeigen Excel und Power BI unterschiedliche Umsätze? Ioannis Bekas prüft mit Ihrem Team die Datenquellen, Filter und DAX-Berechnungen. Bei langsamen Berichten messen wir, welcher Schritt Zeit kostet. Wir arbeiten von Griechenland aus mit Ihnen zusammen.",
    startingPoint:
      "Bei einem langsamen Bericht messen Sie, wie lange derselbe Filterwechsel auf zwei Seiten dauert. Braucht eine Seite deutlich länger, prüfen Sie dort zuerst die Diagramme und Berechnungen. Halten Sie die Schritte für einen zweiten Test fest.",
    fitHeading: "Wann lohnt sich eine Power BI-Beratung?",
    decision: {
      question: "Einen Bericht reparieren oder das Modell neu aufbauen?",
      answer: "Ist eine einzelne Grafik falsch, prüfen Sie zuerst deren Filter und Berechnung. Weichen mehrere Berichte bei derselben Kennzahl voneinander ab, untersuchen Sie die gemeinsamen Definitionen und Beziehungen. Unser Werkzeug Power BI Solutions zeigt mögliche Ansatzpunkte im Datenmodell.",
      href: "/power-bi-solutions/workspace/",
      language: "en",
      label: "Ein Power BI-Beispielmodell prüfen (Englisch)",
    },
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
      answer: "Für ein Angebot nennen Sie uns die Anzahl der Berichte und Datenquellen sowie die geplante Änderung. Bei einer fehlgeschlagenen Aktualisierung genügt mitunter die Prüfung einer Verbindung. Für neue Berichte kalkulieren wir auch das Modell, den Zahlenabgleich, Zugriffsrechte und Schulungen ein. Wir vereinbaren das Honorar vor der Umsetzung und weisen Microsoft-Lizenzen separat aus.",
    },
    enquiry: {
      heading: "Welchen Bericht möchten Sie verbessern?",
      brief: "Wer nutzt den Bericht, aus welchen Quellen stammen die Daten und wo tritt das Problem auf? Eine kurze Beschreibung ohne vertrauliche Daten oder Dateien genügt.",
      action: "Berichtsprüfung anfragen",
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
        question: "Warum unterscheiden sich die Umsatzsummen in Power BI und Excel?",
        answer: "Unterschiedliche Datumsfelder, Filter oder Gutschriften können die Summe verändern. Vergleichen Sie einen Monat nach Rechnungsnummer. Eine Bestellung über 500 € vom 30. Juni mit Rechnungsdatum 1. Juli zählt in Excel zum Juni und in Power BI zum Juli, wenn Excel das Bestelldatum und Power BI das Rechnungsdatum nutzt. Gleichen Sie die Datumsfelder ab und prüfen Sie Gutschriften sowie fehlende oder doppelte Positionen.",
      },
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
    heading: "Prüfungen automatisieren, Freigaben im Team behalten",
    seoTitle: "KI-Beratung und Automatisierung von Geschäftsprozessen",
    description:
      "Dokumente prüfen, Anfragen zuordnen und interne Informationen finden. Testen Sie mit BI Solutions Group einen Ablauf und schätzen Sie die laufenden Kosten ab.",
    eyebrow: "Angewandte KI · Prozessautomatisierung",
    introduction:
      "Eine Rechnung liegt 50 € über dem Bestellwert. Wer prüft die Abweichung? Ioannis Bekas arbeitet von Griechenland aus mit Ihrem Team zusammen. Gemeinsam legen Sie die Sprachen für Belege und Prüfung fest und testen die Abgleichregeln.",
    startingPoint:
      "Nehmen Sie die Supportanfragen einer Woche. Lassen Sie die KI für jede Anfrage ein zuständiges Team vorschlagen. Vergleichen Sie die Vorschläge mit den tatsächlichen Zuweisungen und prüfen Sie, wo Informationen fehlen.",
    fitHeading: "Welche Abläufe eignen sich für die Automatisierung?",
    decision: {
      question: "Wie testen wir einen Sonderfall vor dem Start?",
      answer: "Reichen Sie dieselbe Testrechnung zweimal ein. Die zweite Fassung sollte zusammen mit Rechnungsnummer, Lieferant und Original zur Prüfung vorliegen. Entsteht eine zweite Verbindlichkeit, muss die Dublettenprüfung vor dem Einsatz mit echten Rechnungen korrigiert werden.",
      href: "/blog/ai-document-workflows-professional-services",
      label: "Die Prüfung von KI-Ergebnissen dokumentieren",
    },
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
        example: { href: "/power-bi-solutions/workspace/", language: "en", label: "Ein Power BI-Modell mit KI prüfen (Englisch)" },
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
      answer: "Das Projekthonorar deckt Planung, Schnittstellen und Tests ab. Für einen Pilotversuch nennen Sie uns die monatliche Rechnungsmenge, die typische Seitenzahl und die Häufigkeit manueller Eingriffe. Damit schätzen wir Modellnutzung und Prüfaufwand ab. Hosting, Abonnements und Betreuung weisen wir separat aus.",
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
        question: "Wie automatisiere ich die Rechnungsprüfung, wenn ein Mensch die Zahlung freigeben soll?",
        answer: "Lassen Sie die Automatisierung einen Entwurf erstellen. Nur eine dazu berechtigte Person darf die Zahlung freigeben. Gleichen Sie Lieferant, Bestellnummer und Betrag mit der Bestellung ab. Stellen Sie bei einer Rechnung über 1.250 € und einer Bestellung über 1.200 € die Differenz von 50 € neben beiden Belegen dar. Auch bei vollständiger Übereinstimmung bleibt die Freigabe erforderlich.",
      },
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
        label: "Kundenstimmen zur Automatisierung",
        href: "/#homepage-reviews",
        description: "Vasilis Antonakakis berichtet über die Zusammenarbeit mit Ioannis bei der Automatisierung und Datenanalyse in einer Buchhaltungskanzlei.",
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
  "data-strategy-cloud": {
    title: "Datenstrategie und Cloud-Beratung",
    heading: "CRM- und ERP-Umsätze vor dem Import in Power BI abgleichen",
    seoTitle: "Datenstrategie und Cloud-Beratung | CRM und ERP verbinden",
    description: "Verbinden Sie CRM, ERP und Excel, ohne Umsätze doppelt zu zählen. BI Solutions Group automatisiert Datenflüsse und gleicht Berichte mit den Quelldaten ab.",
    eyebrow: "Datenintegration · Datenqualität",
    introduction:
      "Wählen Sie einen Auftrag, der doppelt auftaucht. Wir verfolgen ihn durch beide Systeme, legen die maßgebliche Datenquelle fest und planen Kontrollen für die nächste Aktualisierung.",
    startingPoint: "Wählen Sie einen Bericht, der nach einer Änderung an einer Excel-Datei ausfällt. Verfolgen Sie jede Spalte bis zur Quelle und klären Sie, wer dort Fehler korrigieren kann.",
    fitHeading: "Wo stockt die Datenverarbeitung?",
    fit: [
      "Vor dem Monatsabschluss führt die Buchhaltung Exporte aus mehreren Systemen zusammen.",
      "Vertrieb und Logistik verwenden unterschiedliche Kunden- oder Auftragsnummern.",
      "Bei einem Systemwechsel müssen historische Zahlen und bestehende Zugriffsrechte überprüfbar bleiben.",
    ],
    decision: {
      question: "Brauchen wir ein Cloud Data Warehouse?",
      answer: "Bei einer verlässlichen Quelle reicht oft eine direkte Verbindung. Für Risenfire haben wir Dataverse mit einem Power BI-Modell verbunden und die Aktualisierung geplant. Ein Data Warehouse lohnt sich eher, wenn mehrere Berichte dieselben bereinigten Daten, frühere Datenstände oder gemeinsame Zugriffsregeln benötigen.",
      href: "/case-studies/risenfire-workforce-reporting",
      label: "Die Dataverse-Anbindung bei Risenfire ansehen",
    },
    deliverables: [
      {
        title: "Datenquellen und Zuständigkeiten",
        example: { href: "/projects/opendoor-telemetry", label: "Die Daten hinter dem Opendoor-Dashboard ansehen" },
        description: "Wir dokumentieren den Weg vom Geschäftsvorfall bis zur Kennzahl und klären, wer für die Quelle, die Berechnung und Korrekturen zuständig ist.",
      },
      {
        title: "Architektur und Kosten",
        description: "Wir vergleichen Direktanbindung, Data Warehouse und Lakehouse anhand der Datenmenge, der Aktualisierungsintervalle und des laufenden Budgets.",
      },
      {
        title: "Datenflüsse und Prüfungen",
        example: { href: "/bnb-companies/", language: "en", label: "BNB-Bestände der Unternehmen vergleichen (Englisch)" },
        description: "Wir richten Importe und Umwandlungen ein, erkennen doppelte Schlüssel und fehlende Lieferungen und ermöglichen die Wiederholung fehlgeschlagener Ladevorgänge.",
      },
      {
        title: "Zugriff und Betrieb",
        description: "Ihr Team erhält eine Übersicht über Berechtigungen, den Ablauf bei Änderungen und die Zuständigkeit bei fehlgeschlagenen Prüfungen.",
      },
    ],
    stages: [
      {
        title: "Bericht auswählen",
        description: "Wir vereinbaren, welche Zahlen wann vorliegen und übereinstimmen müssen.",
      },
      {
        title: "Quellen prüfen",
        description: "Wir vergleichen Kennungen, Einheiten, Zeitstempel und Regeln für nachträgliche Änderungen.",
      },
      {
        title: "Daten testweise laden",
        description: "Wir führen beide Verfahren parallel aus und verfolgen Abweichungen bis zum einzelnen Datensatz.",
      },
      {
        title: "Umstellen",
        description: "Die Verantwortlichen prüfen Berechtigungen und Wiederherstellung, bevor der alte Export entfällt.",
      },
    ],
    prerequisites: [
      "Einen wiederkehrenden Bericht und die beteiligten Systeme.",
      "Die Beschreibung eines fehlenden, doppelten oder verspäteten Eintrags ohne personenbezogene Daten.",
      "Ansprechpersonen für den Zugriff und die Bestätigung der Summen.",
    ],
    fees: {
      question: "Was kostet die Datenintegration in der Cloud?",
      answer: "Die Bestandsaufnahme kann mit einem Schaubild und einer Aufwandsschätzung abschließen. Aufbau und Betrieb der Datenflüsse vereinbaren wir separat. Teilen Sie uns mit, wie weit Ihre Daten zurückreichen müssen und ob eine stündliche oder tägliche Aktualisierung nötig ist. So lassen sich die laufenden Speicher-, Rechen- und Lizenzkosten abschätzen.",
    },
    scopeDrivers: [
      "Anzahl der Quellen und verfügbare Schnittstellen",
      "Umfang der historischen Daten und Aktualisierungsintervalle",
      "Datenqualität, Zugriffsregeln und Wiederherstellung",
    ],
    maintenance: "Wir dokumentieren, wie Ihr Team auf geänderte Quellen und abgebrochene Importe reagiert. Für Überwachung, Störungsbehebung und Pflege der Schnittstellen können Sie laufende Betreuung vereinbaren.",
    enquiry: {
      heading: "Welche Systeme sollen Daten austauschen?",
      brief: "Nennen Sie die Systeme, den zugehörigen Bericht und die Stelle, an der die Zahlen voneinander abweichen.",
      action: "Datenintegration besprechen",
    },
    questions: [
      {
        question: "Wie verknüpfen wir CRM- und ERP-Daten, ohne Bestellungen doppelt zu zählen?",
        answer: "Legen Sie eine Quelle für bestätigte Bestellungen fest und verknüpfen Sie die Daten über die Bestellnummer. Eine ERP-Bestellung über 300 € enthält zum Beispiel zwei Positionen zu 100 € und 200 €. Wer pro Position den Gesamtbetrag ansetzt, erhält 600 €. Summieren Sie die Positionen je Bestellung vor der Zuordnung zu einem einzelnen CRM-Eintrag. Prüfen Sie Anzahl und Gesamtwert anhand des ERP.",
      },
      {
        question: "Können wir ERP und CRM behalten?",
        answer: "Oft ja. Wir prüfen, ob Exporte oder Schnittstellen eindeutige Schlüssel, Änderungen und Löschungen bereitstellen. Davon hängt auch ab, wie häufig sich Daten aktualisieren lassen.",
      },
      {
        question: "Was passiert bei einem doppelten Import?",
        answer: "Bei Aufträgen können wir vorhandene Einträge anhand der Auftrags- und Positionsnummer aktualisieren. Wir laden denselben Testbestand erneut und prüfen, ob Anzahl und Umsatz unverändert bleiben.",
      },
      {
        question: "Wie sichern wir eine Migration vor der Umstellung ab?",
        answer: "Wir vergleichen die Anzahl der Datensätze und bestätigte Summen je Zeitraum. Danach prüfen wir Retouren, späte Korrekturen und eingeschränkte Zugriffe. Der bisherige Weg bleibt verfügbar, bis die vereinbarten Prüfungen bestanden sind.",
      },
    ],
    resources: [
      {
        label: "Excel oder Data Warehouse?",
        href: "/blog/cloud-data-warehouse-vs-spreadsheets",
        description: "Wann sich der Wechsel für frühere Datenstände und regelmäßige Aktualisierungen lohnt.",
      },
      {
        label: "Checkliste zur Datenqualität",
        href: "/blog/data-quality-checklist-analytics-projects",
        description: "Prüfen Sie Schlüssel, fehlende Werte und Beziehungen vor der Auswertung.",
      },
      {
        label: "Die ersten 90 Tage",
        href: "/blog/analytics-roadmap-first-90-days",
        description: "Wählen Sie den ersten Bericht aus und planen Sie die dafür nötigen Schritte.",
      },
    ],
    relatedService: {
      label: "Power BI-Beratung",
      href: "/services/power-bi-consulting",
    },
  },
  "web-development-seo": {
    title: "Webentwicklung und SEO",
    heading: "Websites und Onlinebuchung für Dienstleister",
    seoTitle: "Webentwicklung und technische SEO aus Griechenland",
    description: "Planen Sie mit BI Solutions Group eine Website oder Webanwendung. Verbessern Sie die technische SEO und messen Sie, welche Seiten Anfragen bringen.",
    eyebrow: "Websites · Anwendungen · Organische Suche",
    introduction:
      "In einem Therapiezentrum in Acharnes finden Eltern über die Website ein passendes Angebot und fragen direkt an. Wir entwickeln mobile Seiten, Buchungsfunktionen und Anwendungen entlang der Schritte, die Ihre Kunden gehen.",
    startingPoint: "Suchen Sie wie ein Kunde nach Ihrer Leistung. Öffnen Sie die Seite am Smartphone, suchen Sie ein passendes Beispiel und testen Sie das Formular. Erreicht die Anfrage die richtige Person?",
    fitHeading: "Was sollen Besucher erledigen können?",
    fit: [
      "Eine bestimmte Leistung finden und ihren Umfang verstehen, bevor sie ein Angebot anfragen.",
      "Einen Termin buchen, eine Bestellung aufgeben oder ein Kundenportal nutzen, ohne zwischen Anwendungen zu wechseln.",
      "Über die Suche auf der richtigen Sprachversion landen und das Formular am Smartphone ausfüllen.",
    ],
    decision: {
      question: "Bestehende Website verbessern oder neu aufbauen?",
      answer: "Prüfen Sie zuerst den wichtigsten Weg. Bei e-synergo gelangen Eltern von den Therapieangeboten direkt zur Anfrage. Wenn sich ein solcher Ablauf mit Ihren Vorlagen verbessern lässt, behalten Sie die Plattform. Ein Neuaufbau kommt infrage, wenn Schnittstellen oder redaktionelle Grenzen die Umsetzung verhindern.",
      href: "/projects/e-synergo",
      label: "Die Website von e-synergo ansehen",
    },
    deliverables: [
      {
        title: "Seitenstruktur und Inhalte",
        example: { href: "/projects/stavros-flamouridis", label: "So fragen Besucher einen ersten Termin an" },
        description: "Für jede Leistung planen wir eine Seite mit Antworten auf Kundenfragen, passenden Beispielen und einem klaren Kontaktweg.",
      },
      {
        title: "Website oder Webanwendung",
        example: { href: "/projects/paroli-direct-ordering", label: "Die PAROLI-Bestelldemo ausprobieren" },
        description: "Wir entwickeln responsive Seiten, zugängliche Formulare und vereinbarte Anbindungen an Buchungssysteme, CRM oder APIs. Wir testen Fehlermeldungen und Bestätigungen.",
      },
      {
        title: "Technische SEO und KI-Suche",
        description: "Wir prüfen den Zugriff für Suchmaschinen, kanonische URLs, Sprachverweise und Weiterleitungen. Strukturierte Daten stimmen wir auf die sichtbaren Inhalte ab.",
      },
      {
        title: "Anfragen auswerten",
        description: "Wir unterscheiden Besuche, Kontaktklicks und abgeschickte Anfragen und legen mit Ihrem Team fest, wie es deren Qualität beurteilt.",
      },
    ],
    stages: [
      {
        title: "Bestand prüfen",
        description: "Wir ermitteln wichtige URLs, relevante Suchanfragen und Abbruchstellen.",
      },
      {
        title: "Eine Seite testen",
        description: "Sie prüfen die mobile Leistungsseite mit Beispielen und Kontaktweg, bevor wir das Layout ausweiten.",
      },
      {
        title: "Entwickeln und verbinden",
        description: "Wir bauen die Vorlagen und Anbindungen und testen Tastaturbedienung, Sprachen und Formularzustellung.",
      },
      {
        title: "Veröffentlichen",
        description: "Wir prüfen Erreichbarkeit, Weiterleitungen und Messung im Betrieb. Sie erhalten eine Anleitung zur Pflege.",
      },
    ],
    prerequisites: [
      "Ihre aktuelle Webadresse oder ein Beispiel für eine Kundenaufgabe.",
      "Die wichtigsten Leistungen, Zielgruppen und Sprachen.",
      "Die Zuständigkeit für Anfragen und die eingesetzten Systeme.",
    ],
    fees: {
      question: "Was kostet eine Unternehmenswebsite?",
      answer: "Für eine Unternehmenswebsite genügen oft wenige Seitenvorlagen. Ein Buchungssystem oder Kundenportal erfordert zusätzlich Datenanbindungen, Berechtigungen und Tests. Für ein Angebot nennen Sie uns Seitentypen, Sprachen und den gewünschten Ablauf nach einer Anfrage. Hosting, Software und laufende Betreuung weisen wir separat aus.",
    },
    scopeDrivers: [
      "Vorlagen, Sprachen und zu übernehmende Inhalte",
      "Formulare, Buchungen, Konten und externe Systeme",
      "SEO-Korrekturen, Erfolgsmessung und Tests zur Veröffentlichung",
    ],
    maintenance: "Wir vereinbaren, wer Inhalte und Software aktualisiert, Formulare testet und Suchzugriffe auswertet. Anschließend können Sie gezielt die Seiten verbessern, über die passende Anfragen eingehen.",
    enquiry: {
      heading: "Was sollen Kunden auf Ihrer Website tun?",
      brief: "Senden Sie uns die öffentliche URL, das gesuchte Angebot und den Schritt, der heute Schwierigkeiten bereitet.",
      action: "Website besprechen",
    },
    questions: [
      {
        question: "Braucht mein Unternehmen eine Website oder eine Webanwendung?",
        answer: "Für Leistungen, Arbeitsproben und Anfragen reicht meist eine Website. Eine Werkstatt kann dort einen Link zur Terminbuchung einbinden. Wenn Kunden sich anmelden, den Reparaturstand einsehen und einen Kostenvoranschlag freigeben sollen, brauchen sie Anwendungsfunktionen. Prüfen Sie vor der Entwicklung eines eigenen Portals, ob Ihre Software diese Aufgaben bereits abdeckt.",
      },
      {
        question: "Ist SEO ohne Neugestaltung möglich?",
        answer: "Ja. Wir prüfen wichtige URLs, Navigation, Seitentitel, Indexierbarkeit und fehlende Inhalte. Nach den Änderungen beobachten wir die Einblendungen in der Suche und die Anfragen.",
      },
      {
        question: "Was unterscheidet SEO, AEO und GEO?",
        answer: "SEO erleichtert es, Seiten über die Suche zu finden. AEO stellt klare Antworten auf konkrete Fragen in den Mittelpunkt. GEO ordnet Fakten, Beispiele und Quellen so, dass KI-Systeme sie leichter einordnen können. Platzierungen und Quellenverweise lassen sich nicht garantieren.",
      },
      {
        question: "Was geschieht mit bestehenden Links?",
        answer: "Bewährte URLs bleiben möglichst erhalten. Bei Änderungen richten wir Weiterleitungen zur jeweils passendsten Seite ein, aktualisieren interne Links und testen die alten Adressen nach dem Start.",
      },
      {
        question: "Welche Leistungsseiten führen zu Anfragen?",
        answer: "Erfassen Sie mit Einwilligung des Besuchers bei einer erfolgreichen Anfrage die Einstiegsseite und die gewählte Leistung. Vergleichen Sie je Seite, wie oft Besucher das Formular beginnen, auf Fehler stoßen oder es erfolgreich abschicken. Ein Klick auf den Buchungslink allein belegt keine Buchung.",
      },
    ],
    resources: [
      {
        label: "Websites und Anwendungen",
        href: "/projects",
        description: "Vergleichen Sie Beispiele aus verschiedenen Branchen und die jeweiligen Kundenaufgaben.",
      },
      {
        label: "Website oder Webanwendung?",
        href: "/blog/website-web-app-development-greece-business-needs",
        description: "Welche Lösung zu einem Unternehmen in Griechenland passt.",
      },
      {
        label: "Kaufen oder selbst entwickeln?",
        href: "/blog/internal-tools-vs-saas-build-buy",
        description: "Vergleichen Sie Funktionen, Pflege und Zuständigkeiten.",
      },
      {
        label: "Mehrsprachige Website-Vorlage für eine Steuerkanzlei",
        href: "/projects/accounting-website-template",
        description: "Suchen Sie die Lohnbuchhaltung, wechseln Sie die Sprache und prüfen Sie, wo Sie ein Gespräch anfragen können.",
      },
      {
        label: "Pilates-Kurs buchen",
        href: "/projects/boutique-pilates-wellness",
        description: "So wählen Sie am Smartphone einen Reformer-Kurs aus und prüfen die freien Termine.",
      },
      {
        label: "EveryWatch-Dashboard für den Uhrenmarkt",
        href: "/projects/everywatch-market-dashboard",
        description: "Vergleichen Sie mit den Filtern der Demo zwei Vertriebskanäle anhand synthetischer Verkaufsdaten.",
      },
    ],
    relatedService: {
      label: "Redaktionsprozesse und digitale Produkte",
      href: "/services/content-operations-digital-products",
    },
  },
  "content-operations-digital-products": {
    title: "Redaktionsprozesse und digitale Produkte",
    heading: "Vom aufgezeichneten Workshop zum Kurs mit Praxisleitfaden",
    seoTitle: "Redaktionsprozesse | Onlinekurse und digitale Produkte",
    description: "Machen Sie aus Webinaren und Interviews Kurse, Leitfäden und Newsletter. BI Solutions Group organisiert Redaktion, Veröffentlichung und Auslieferung.",
    eyebrow: "Redaktion · Digitale Produkte",
    introduction:
      "Welche Aufgabe sollen Teilnehmende selbstständig lösen können? Wir erstellen aus der Aufnahme eine Lektion, eine Übung und eine Anleitung. Anschließend prüfen wir die Inhalte mit der vortragenden Person.",
    startingPoint: "Wählen Sie eine Aufnahme und eine Frage aus dem Publikum. Entwerfen Sie eine kurze Antwort für den Newsletter und eine Checkliste. Lassen Sie beides anhand der Aufnahme fachlich prüfen.",
    fitHeading: "Wo verzögert sich die Veröffentlichung?",
    fit: [
      "Aufnahmen bleiben ungenutzt, weil die Redaktion jeden Artikel von Grund auf neu schreiben muss.",
      "Versionen und Freigaben gehen zwischen Dokumenten, Chats und E-Mails verloren.",
      "Kunden sollen eine passende Vorlage oder Anleitung auswählen und nach der Anmeldung erhalten.",
    ],
    decision: {
      question: "Wann wird aus einem Artikel ein digitales Produkt?",
      answer: "Ein Artikel erklärt ein Thema. Ein Produkt hilft bei einer wiederkehrenden Aufgabe, etwa wenn ein Team jeden Monat die Kundenbindung auswertet. Unser Beispiel mit synthetischen Abodaten zeigt, wie Leser Kennzahlen selbst untersuchen können.",
      href: "/projects/subscription-bizops-dashboard",
      label: "Das Beispiel zur Kundenbindung ansehen",
    },
    deliverables: [
      {
        title: "Quellenarchiv",
        description: "Wir ordnen freigegebene Aufnahmen, Transkripte, Nutzungsrechte und Quellenangaben so, dass sich Aussagen überprüfen lassen.",
      },
      {
        title: "Redaktionelle Vorlagen",
        description: "Wir bereiten eine Idee für Artikel, Newsletter und Kurzbeiträge auf. Jedes Format erhält eine Zielgruppe, ein Ziel und eine Prüfliste.",
      },
      {
        title: "Veröffentlichung",
        description: "Wir verbinden Redaktionskalender, Entwurf, Freigabe und Veröffentlichung. Eine benannte Person gibt die endgültige Fassung frei.",
      },
      {
        title: "Produktauslieferung",
        example: { href: "/resources/ai-prompt-packs", language: "en", label: "Ein KI-Übungspaket auswählen (Englisch)" },
        description: "Wir erstellen einen Katalog oder eine Auswahlhilfe, regeln den Zugang und prüfen, ob Nutzer die richtige Fassung erhalten.",
      },
    ],
    stages: [
      {
        title: "Quelle wählen",
        description: "Wir klären Nutzungsrechte, Zielgruppe und die Frage, die das Material beantwortet.",
      },
      {
        title: "Muster erstellen",
        description: "Eine Fachperson prüft den Entwurf und das wiederverwendbare Arbeitsmittel.",
      },
      {
        title: "Ablauf einrichten",
        description: "Wir richten Versionsverwaltung, Freigabe und Versand ein und testen Korrekturen und fehlgeschlagene Zustellungen.",
      },
      {
        title: "Nutzung auswerten",
        description: "Wir prüfen, wer das Material anfordert oder nutzt, und dokumentieren die Pflege.",
      },
    ],
    prerequisites: [
      "Eine Beschreibung des verfügbaren Materials und der Nutzungsrechte.",
      "Die Zielgruppe und eine gewünschte Handlung der Leser.",
      "Die eingesetzten Redaktionswerkzeuge und die Zuständigkeit für Freigaben.",
    ],
    fees: {
      question: "Was kostet die Einrichtung eines Redaktionsprozesses?",
      answer: "Ein Pilotprojekt kann eine Aufnahme und einen Leitfaden umfassen. Bei einer Kursbibliothek kommen Auswahl, Zugang, Auslieferung und Pflege hinzu. Nennen Sie uns die Länge der Aufnahme, die gewünschten Formate und die für die Freigabe zuständige Person. Einrichtung, laufende Redaktion und Plattformkosten kalkulieren wir getrennt.",
    },
    scopeDrivers: [
      "Länge, Qualität und Sprache des Ausgangsmaterials",
      "Anzahl der Formate, Kanäle und Freigaben",
      "Anbindungen für Zugang, Zahlung und Versand",
    ],
    maintenance: "Wir klären, wer die Quelle aktualisiert, alte Fassungen ersetzt und bei Problemen mit der Zustellung hilft. Regelmäßige Produktion und Auswertung können Sie separat vereinbaren.",
    enquiry: {
      heading: "Welches Material möchten Sie weiterverwenden?",
      brief: "Beschreiben Sie eine Aufnahme, Anleitung oder Vorlage, die Zielgruppe und den gewünschten Zugang.",
      action: "Redaktionsprojekt planen",
    },
    questions: [
      {
        question: "Wie mache ich aus einem Webinar einen Onlinekurs und praktische Leitfäden?",
        answer: "Wählen Sie für jede Lektion eine Aufgabe und schreiben Sie die Schritte so auf, dass sie auch ohne Video verständlich sind. Ergänzen Sie etwa ein Webinar zur Umsatzprüfung um eine Beispieltabelle, eine Übung zum Zahlenabgleich und eine Musterlösung. Lassen Sie jemanden mit dem Leitfaden einen zweiten Monat prüfen und überarbeiten Sie unklare Schritte.",
      },
      {
        question: "Wie halten wir Kurs und Leitfäden auf demselben Stand?",
        answer: "Ordnen Sie jeder Lektion die Aufnahme, Übungen und Downloads zu. Ändert sich ein Schritt, aktualisieren Sie die zugehörigen Dateien. Lassen Sie die Inhalte fachlich prüfen und testen Sie den Download aus Sicht eines Teilnehmers, bevor Sie die neue Version veröffentlichen.",
      },
      {
        question: "Welche Entwürfe kann KI vorbereiten?",
        answer: "Aus freigegebenen Auszügen kann sie Überschriften, Zusammenfassungen und Varianten vorschlagen. Die Redaktion prüft Namen, Zahlen, Zitate und Nutzungsrechte vor der Veröffentlichung.",
      },
      {
        question: "Wie erkennen wir, welches Format hilft?",
        answer: "Wählen Sie pro Format eine Handlung. Beim Newsletter zählen etwa Besuche auf der Seite des Leitfadens. Beim Leitfaden selbst prüfen Sie vollständige Anfragen, Zustellprobleme und Rückmeldungen.",
      },
    ],
    resources: [
      {
        label: "Wiederholbare Entwürfe",
        href: "/blog/prompt-workflow-design-business-teams",
        description: "Legen Sie Quellen, Ausgabeformat und redaktionelle Prüfungen fest.",
      },
      {
        label: "Regeln für den KI-Einsatz",
        href: "/blog/ai-assistant-governance-company-policy",
        description: "Klären Sie, welches Material zulässig ist und wer das Ergebnis prüft.",
      },
      {
        label: "Digitale Produkte ansehen",
        href: "/tools",
        description: "Vergleichen Sie die Nutzerführung eines Diagnosewerkzeugs und einer Bonusprogramm-Demo.",
      },
    ],
    relatedService: {
      label: "Webentwicklung und SEO",
      href: "/services/web-development-seo",
    },
  },
  "training-mentorship": {
    title: "Teamschulungen und Mentoring",
    heading: "Power BI-Workshops, KI-Schulungen und Einzelmentoring",
    seoTitle: "Power BI-Mentoring und Workshops für Datenanalyse und KI",
    description: "Wählen Sie einen Power BI-Workshop, eine KI-Schulung oder Einzelmentoring mit Ioannis Bekas. Üben Sie an einem Bericht und erhalten Sie gezieltes Feedback.",
    eyebrow: "Praxisworkshops · Persönliches Mentoring",
    introduction:
      "Im Team prüfen Sie eine Berichtssumme oder vergleichen eine KI-Antwort mit der Quelle. Im Einzelmentoring arbeiten Sie an Ihrem Modell oder Portfolio und üben, eine Entscheidung anhand Ihrer Analyse zu erklären.",
    startingPoint: "Geben Sie zwei Personen dieselbe Frage zum Umsatz. Lassen Sie beide erklären, wie sie auf ihre Antwort gekommen sind. Unterschiede bei Filtern, Formeln oder der Auslegung ergeben eine praktische Übung.",
    fitHeading: "Was möchten Sie selbstständig beherrschen?",
    fit: [
      "Analysten wollen eine Power BI-Kennzahl nachvollziehen und erklären, warum sich die Summe verändert hat.",
      "Ihr Team soll üben, einen KI-Entwurf anhand freigegebener Quellen zu prüfen.",
      "Sie möchten Rückmeldung zu einer Analyse, einem Portfolioprojekt oder Ihrer Präsentation im Bewerbungsgespräch.",
    ],
    decision: {
      question: "Was sollte ich zum Mentoring mitbringen?",
      answer: "Bringen Sie eine Arbeitsprobe mit, die Sie teilen dürfen, und eine Entscheidung, die Ihnen schwergefallen ist. Erklären Sie bei einem Dashboard aus Ihrem Portfolio, wer es nutzen soll und warum Sie eine bestimmte Kennzahl gewählt haben. Vereinbaren Sie eine konkrete Änderung und eine Möglichkeit, deren Wirkung zu prüfen.",
      href: "/services#mentorship-reviews",
      label: "Erfahrungsberichte zum Mentoring lesen",
    },
    deliverables: [
      {
        title: "Standortbestimmung",
        description: "Wir ermitteln, an welchem Schritt einer Aufgabe Unterstützung nötig ist, und setzen ein praktisches Ziel für den nächsten Versuch.",
      },
      {
        title: "Power BI-Workshop",
        description: "An einem Beispielbericht prüfen wir Filter, Beziehungen und DAX. Eine Kennzahl gleichen wir mit ihrer Quelle ab.",
      },
      {
        title: "KI-Übungen",
        description: "Wir entwerfen eine Antwort aus freigegebenem Material, prüfen die Aussagen und entscheiden, welche Fälle eine Person beurteilen muss.",
      },
      {
        title: "Persönliche Projektbesprechung",
        description: "Wir prüfen Analyse und Präsentation, priorisieren Änderungen und üben, eine technische Entscheidung für Fachfremde zu erklären.",
      },
    ],
    stages: [
      {
        title: "Ziel vereinbaren",
        description: "Wir wählen eine Aufgabe aus Ihrem Arbeitsalltag und legen fest, woran Sie ein gutes Ergebnis erkennen.",
      },
      {
        title: "Übung vorbereiten",
        description: "Wir wählen ein öffentliches, synthetisches oder freigegebenes Beispiel auf passendem Niveau.",
      },
      {
        title: "Ausprobieren",
        description: "Die Teilnehmenden lösen die Aufgabe, erklären ihre Entscheidungen und erhalten konkrete Rückmeldung.",
      },
      {
        title: "Fortschritt prüfen",
        description: "Sie lösen eine Variante selbstständig und erkennen, wo zusätzliche Übung hilft.",
      },
    ],
    prerequisites: [
      "Ihre Rolle oder die Aufgaben der Workshop-Teilnehmenden.",
      "Ein Thema und die verfügbaren Werkzeuge.",
      "Ihren Kenntnisstand und ein Beispiel für die gewünschte Verbesserung.",
    ],
    fees: {
      question: "Was kosten Workshops und Mentoring?",
      answer: "Für ein Workshopangebot nennen Sie uns Gruppengröße, Vorkenntnisse und eine Aufgabe, die alle üben sollen. Beim Einzelmentoring beschreiben Sie die Arbeit, zu der Sie Feedback möchten, und den gewünschten Umfang der Nachbetreuung. Format und Honorar vereinbaren wir vor der Buchung.",
    },
    scopeDrivers: [
      "Rollen, Vorkenntnisse und Gruppengröße",
      "Individuelle Übungen und Projektbesprechungen",
      "Termine, Rückmeldungen und anschließende Sprechstunden",
    ],
    maintenance: "Mit Übung und Notizen können Sie selbstständig weiterarbeiten. In Folgeterminen besprechen wir auf Wunsch ein überarbeitetes Projekt oder Fragen aus dem Arbeitsalltag.",
    enquiry: {
      heading: "Was möchten Sie lernen?",
      brief: "Geben Sie an, ob Sie für sich oder ein Team anfragen. Beschreiben Sie eine Aufgabe, Ihre Vorkenntnisse und das angestrebte Ergebnis.",
      action: "Teamschulung planen",
    },
    mentorshipAction: "Mentoring anfragen",
    questions: [
      {
        question: "Sollten wir für unsere Analysten einen Teamworkshop oder Einzelmentoring wählen?",
        answer: "Ein Workshop passt, wenn mehrere Analysten eine gemeinsame Methode brauchen, etwa zur Berechnung der Kundenbindungsrate aus denselben Daten. Einzelmentoring eignet sich für gezieltes Feedback zu einem Modell oder einer Präsentation. Ist die Formel im Team geklärt und nur eine Person braucht Hilfe bei der Umsetzung in DAX, bietet sich anschließend eine Einzelstunde an.",
      },
      {
        question: "Eignet sich ein Power BI-Workshop für Einsteiger?",
        answer: "Ja. Die erste Übung kann darin bestehen, eine Tabelle zu importieren, zu filtern und eine Summe zu prüfen. Fortgeschrittene arbeiten an Modellbeziehungen oder DAX.",
      },
      {
        question: "Können wir mit Firmendaten üben?",
        answer: "Nach Klärung der Zugriffs- und Verarbeitungsregeln können wir ein freigegebenes Beispiel nutzen. Mit synthetischen Daten lässt sich eine Berechnung auch ohne Kundendaten nachvollziehen.",
      },
      {
        question: "Können Sie vor einem Bewerbungsgespräch mein Portfolio prüfen?",
        answer: "Ja. Wir besprechen die geschäftliche Frage, die Datenauswahl und die Grenzen der Analyse und üben die Erklärung eines Ergebnisses. Sie überarbeiten und präsentieren Ihr Projekt selbst.",
      },
    ],
    resources: [
      {
        label: "Am Beispiel üben",
        href: "/projects/subscription-bizops-dashboard",
        description: "Erklären Sie die Kundenbindung anhand synthetischer Abodaten.",
      },
      {
        label: "Eine Kennzahl definieren",
        href: "/blog/kpi-dictionary-business-intelligence",
        description: "Formulieren Sie eine Definition, die Kollegen nachvollziehen können.",
      },
      {
        label: "KI-Schulung vorbereiten",
        href: "/blog/ai-literacy-teams-adopt-ai-without-operational-risk",
        description: "Wählen Sie passende Übungen und Prüfaufgaben für die jeweiligen Rollen.",
      },
    ],
    relatedService: {
      label: "Power BI-Beratung",
      href: "/services/power-bi-consulting",
    },
  },
};
