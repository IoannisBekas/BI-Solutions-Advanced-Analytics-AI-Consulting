import { useState } from "react";
import { Check, Copy, Download } from "lucide-react";
import { decisionSheets } from "@/data/decisionSheets";
import { pathForLocale } from "@/i18n/config";
import { useLocale } from "@/i18n/LocaleProvider";
import { trackEvent } from "@/lib/analytics";
import { CANONICAL_SITE_ORIGIN, withSiteBase } from "@/lib/site";

const labels = {
  en: {
    label: "Worksheet",
    download: "Download worksheet (CSV)",
    copy: "Copy citation",
    copied: "Citation copied",
    manual: "Select and copy the citation below.",
    notes: (column: string) => "The CSV includes a blank “" + column + "” column for you to fill in.",
  },
  el: {
    label: "Φύλλο εργασίας",
    download: "Λήψη φύλλου εργασίας (CSV)",
    copy: "Αντιγραφή παραπομπής",
    copied: "Η παραπομπή αντιγράφηκε",
    manual: "Επιλέξτε και αντιγράψτε την παρακάτω παραπομπή.",
    notes: (column: string) => "Στο CSV θα βρείτε την κενή στήλη «" + column + "» για να τη συμπληρώσετε.",
  },
  de: {
    label: "Arbeitsblatt",
    download: "Arbeitsblatt herunterladen (CSV)",
    copy: "Quellenangabe kopieren",
    copied: "Quellenangabe kopiert",
    manual: "Markieren und kopieren Sie die folgende Quellenangabe.",
    notes: (column: string) => "In der CSV-Datei können Sie die leere Spalte „" + column + "“ ausfüllen.",
  },
};

const columns = "md:grid md:grid-cols-[1fr_2fr_2fr] md:gap-6";
const action = "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-5 py-3 text-center text-sm font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gray-950";

export function DecisionSheet({ service, slug }: { service: string; slug: string }) {
  const { locale } = useLocale();
  const [feedback, setFeedback] = useState<{ citation: string; status: "copied" | "manual" }>();
  const sheet = decisionSheets[service]?.[locale];
  if (!sheet) return null;

  const copy = labels[locale];
  const filename = service + "-" + locale + ".csv";
  const url = CANONICAL_SITE_ORIGIN + pathForLocale("/case-studies/" + slug, locale) + "#worksheet";
  const citation = "BI Solutions Group. " + sheet.title + " — " + url;
  const status = feedback?.citation === citation ? feedback.status : undefined;
  const context = { service, case_study: slug, locale };

  async function copyReference() {
    try {
      await navigator.clipboard.writeText(citation);
    } catch {
      setFeedback({ citation, status: "manual" });
      return;
    }
    setFeedback({ citation, status: "copied" });
    trackEvent("case_reference_copy", context);
  }

  return (
    <section id="worksheet" aria-labelledby="worksheet-title" translate="no" className="scroll-mt-28 [overflow-wrap:anywhere]">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gray-600">{copy.label}</p>
      <h2 id="worksheet-title" className="section-title mt-3 text-gray-950">{sheet.title}</h2>
      <p className="mt-4 max-w-3xl leading-relaxed text-gray-700">{sheet.description}</p>

      <div className="mt-6 overflow-hidden rounded-2xl border border-gray-200 bg-white">
        <div aria-hidden="true" className={columns + " hidden bg-gray-950 px-6 py-4 text-sm font-semibold text-white"}>
          {sheet.columns.slice(0, 3).map(label => <span key={label}>{label}</span>)}
        </div>
        <ol className="divide-y divide-gray-200" role="list">
          {sheet.rows.map(([check, input, result]) => (
            <li key={check} className={columns + " px-5 py-5 leading-relaxed md:px-6"}>
              <h3 className="font-heading font-bold text-gray-950">{check}</h3>
              <dl className="text-gray-700 md:contents">
                <dt className="mt-3 text-sm font-semibold text-gray-600 md:sr-only">{sheet.columns[1]}</dt>
                <dd>{input}</dd>
                <dt className="mt-3 text-sm font-semibold text-gray-600 md:sr-only">{sheet.columns[2]}</dt>
                <dd>{result}</dd>
              </dl>
            </li>
          ))}
        </ol>
      </div>

      <p className="mt-4 text-sm leading-relaxed text-gray-600">{copy.notes(sheet.columns[3])}</p>
      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <a
          href={withSiteBase("/worksheets/" + filename)}
          download={filename}
          data-worksheet-download=""
          className={action + " bg-gray-950 text-white hover:bg-gray-800"}
          onClick={() => trackEvent("case_worksheet_download", context)}
        >
          <Download aria-hidden="true" className="size-4 shrink-0" />
          {copy.download}
        </a>
        <button
          type="button"
          data-worksheet-copy=""
          className={action + " border border-gray-300 bg-white text-gray-950 hover:bg-gray-50"}
          onClick={copyReference}
        >
          {status === "copied" ? <Check aria-hidden="true" className="size-4 shrink-0" /> : <Copy aria-hidden="true" className="size-4 shrink-0" />}
          <span role="status" aria-live="polite">{status === "copied" ? copy.copied : copy.copy}</span>
        </button>
      </div>
      {status === "manual" && (
        <label className="mt-4 block text-sm font-medium text-gray-800">
          {copy.manual}
          <textarea
            ref={field => { field?.select(); }}
            className="mt-2 block w-full rounded-lg border border-gray-300 bg-white p-3 font-normal"
            rows={4}
            readOnly
            value={citation}
            onFocus={event => event.currentTarget.select()}
            onCopy={() => trackEvent("case_reference_copy", context)}
          />
        </label>
      )}
    </section>
  );
}
