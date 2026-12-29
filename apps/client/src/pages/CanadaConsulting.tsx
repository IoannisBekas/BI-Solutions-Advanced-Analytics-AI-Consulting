import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { DirectContactPanel, trackDirectContact } from "@/components/contact/DirectContact";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { Seo } from "@/components/seo/Seo";
import { consultancy } from "@/components/seo/consultancy";
import { Button } from "@/components/ui/button";
import { useLocale, useLocalizedHref } from "@/i18n/LocaleProvider";
import { CANONICAL_SITE_ORIGIN } from "@/lib/site";
import NotFound from "@/pages/NotFound";

const path = "/ca/power-bi-consulting";
const title = "Power BI Capacity Planning for Canadian Teams";
const description = "Plan crew capacity and project workloads in Power BI. See an Ontario Dataverse project, test a scheduling example and discuss remote consulting with Ioannis Bekas.";
const casePath = "/case-studies/risenfire-workforce-reporting";
const linkClass = "inline-flex min-h-11 items-center gap-2 font-semibold underline decoration-current/40 underline-offset-4";

function hours(value: number) {
  return value + (value === 1 ? " hour" : " hours");
}

function CapacityExample() {
  const [booked, setBooked] = useState(46);
  const crews = [
    { name: "Toronto", booked, hours: 40 },
    { name: "Ottawa", booked: 26, hours: 40 },
  ];
  const balance = crews.reduce((sum, crew) => sum + crew.hours - crew.booked, 0);
  return (
    <aside className="content-panel min-w-0 bg-[#102033] text-white" aria-labelledby="crew-example">
      <p className="text-xs font-semibold uppercase tracking-widest text-white/70">Scheduling example · Sample data</p>
      <h2 className="article-heading mt-4" id="crew-example">Can we take another job?</h2>
      <p className="mt-3 text-sm text-white/75">Both crews have 40 hours this week. Change the Toronto bookings to see what the company total hides.</p>
      <div className="my-7 space-y-5">
        {crews.map((crew) => (
          <div key={crew.name}>
            <div className="flex flex-wrap justify-between gap-1 text-sm tabular-nums">
              <strong>{crew.name}</strong>
              <span>{crew.booked} h booked · {Math.abs(crew.hours - crew.booked)} h {crew.hours >= crew.booked ? "free" : "over"}</span>
            </div>
            <div className="relative mt-2 h-3 rounded-sm bg-white/10" aria-hidden="true">
              <div className="h-full rounded-sm bg-sky-300" style={{ width: Math.min(crew.booked, crew.hours) / 60 * 100 + "%" }} />
              <div className="absolute inset-y-0 left-2/3 bg-amber-300" style={{ width: Math.max(0, crew.booked - crew.hours) / 60 * 100 + "%" }} />
              <div className="absolute -inset-y-1 left-2/3 w-px bg-white" />
            </div>
          </div>
        ))}
      </div>
      <label htmlFor="booked-hours" className="text-sm font-semibold">Toronto bookings in hours</label>
      <input id="booked-hours" type="range" min="0" max="60" value={booked} onChange={(event) => setBooked(Number(event.target.value))}
        className="block h-10 w-full cursor-pointer accent-sky-300" />
      <p className="mt-3 border-t border-white/25 pt-4 text-base leading-relaxed" aria-live="polite">
        {balance >= 0 ? `The company has ${hours(balance)} left in total.` : `The company is ${hours(-balance)} over capacity.`}{" "}
        {booked > 40
          ? `Toronto is already ${hours(booked - 40)} over capacity. Check which jobs Ottawa can cover before accepting more work.`
          : `Toronto has ${hours(40 - booked)} available and Ottawa has 14. Check travel time and skills before assigning a job.`}
      </p>
    </aside>
  );
}

export default function CanadaConsulting() {
  const { locale } = useLocale();
  const localizedHref = useLocalizedHref();
  if (locale !== "en") return <NotFound />;

  const params = new URLSearchParams({
    need: "business-intelligence", source: "ca-landing-page", context: "power-bi", market: "CA", currency: "CAD",
  });
  const inquiry = "/start-a-project?" + params;
  return (
    <div className="min-h-screen bg-[var(--surface-paper)] text-gray-950">
      <Seo title={title} description={description} path={path} translatedLocales={["en"]}
        structuredData={{
          "@context": "https://schema.org",
          "@type": "Service",
          "@id": CANONICAL_SITE_ORIGIN + path + "#service",
          url: CANONICAL_SITE_ORIGIN + path,
          name: title,
          description,
          serviceType: "Power BI consulting and workforce capacity reporting",
          areaServed: { "@type": "Country", name: "Canada" },
          provider: consultancy(locale),
        }}
      />
      <Navbar untranslatedPath="/services/power-bi-consulting" />
      <main className="page-main [overflow-wrap:anywhere]">
        <section className="site-container grid items-center gap-10 pb-16 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-16">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-gray-600">Canada · Remote consulting</p>
            <h1 className="page-title mt-5">Plan crew capacity with Dataverse and Power BI</h1>
            <p className="body-lead mt-6 text-gray-700 max-[430px]:min-h-[5lh]">
              Can you accept another job when one crew is already overbooked? Try the example with sample data,
              then see how Risenfire in Ontario connected workforce records to Power BI.
            </p>
            <div className="mt-7 grid items-center justify-items-start gap-x-5 gap-y-3 sm:grid-cols-[auto_1fr] lg:grid-cols-1 xl:grid-cols-[auto_1fr]">
              <Button asChild className="h-auto min-h-12 w-full whitespace-normal rounded-full px-6 py-3 sm:w-auto">
                <Link href={inquiry} onClick={() => trackDirectContact("brief", "ca-consulting")}>
                  Discuss my capacity report <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
              <Link href={casePath} className={linkClass}>See the Ontario project</Link>
            </div>
          </div>
          <CapacityExample />
        </section>

        <section className="border-y border-gray-950/15 bg-white py-14 md:py-20">
          <div className="site-container grid gap-8 lg:grid-cols-2 lg:gap-16">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-gray-600">Client project · Orangeville, Ontario</p>
              <h2 className="section-title mt-4">How Risenfire tracks workload</h2>
              <p className="mt-5 max-w-xl leading-relaxed text-gray-700">
                BI Solutions Group connected Dataverse to a Power BI semantic model and configured scheduled refreshes.
                Risenfire could see worker availability, assigned hours and remaining workload by project.
                The example above uses invented figures to explain the calculation. Risenfire’s records are private.
              </p>
              <Link href={casePath} className={linkClass + " mt-4"}>Read the project account and source <ArrowRight aria-hidden="true" size={16} /></Link>
            </div>
            <div>
              <h2 className="article-heading">Three checks before publishing</h2>
              <ol className="mt-5 space-y-4 leading-relaxed text-gray-700">
                <li><strong>1. Count available hours once.</strong> Subtract leave from each person’s schedule. Joining a 40-hour week to three jobs must never create 120 hours of capacity.</li>
                <li><strong>2. Agree on a reporting date.</strong> A late shift in Vancouver can end on the next calendar day in Toronto. Choose whether each branch closes the day locally or at one shared cutoff.</li>
                <li><strong>3. Reconcile one week.</strong> Match hours back to source records, test the view for a branch manager and show the last successful refresh time with its time zone.</li>
              </ol>
              <Link href="/services/dataverse-power-bi-reporting" className={linkClass + " mt-4"}>Dataverse and Power BI reporting</Link>
            </div>
          </div>
        </section>

        <section className="site-container grid gap-8 py-14 md:py-20 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="section-title">Plan your first report</h2>
            <p className="mt-5 max-w-xl leading-relaxed text-gray-700">
              Work directly with <Link href="/about" className="underline underline-offset-4">Ioannis Bekas</Link> in Greece.
              Share your time zone, data source and one decision your team needs to make.
              You can give a planning budget in Canadian dollars. Start with a description or a redacted example.
              We agree on the first reporting period to check, access, meeting times, fees and handover before work starts.
            </p>
            <Link href="/services/power-bi-consulting" className={linkClass + " mt-4"}>All Power BI consulting services</Link>
          </div>
          <DirectContactPanel placement="ca-consulting" projectHref={localizedHref(inquiry)} />
        </section>
      </main>
      <Footer />
    </div>
  );
}
