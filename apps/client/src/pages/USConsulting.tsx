import { Link } from "wouter";
import { ArrowRight, Check, ChevronRight } from "lucide-react";
import { DirectContactPanel, IntroCallLink } from "@/components/contact/DirectContact";
import { consultancy } from "@/components/seo/consultancy";
import { Seo } from "@/components/seo/Seo";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { useLocale, useLocalizedHref } from "@/i18n/LocaleProvider";
import { withAssetBase } from "@/lib/site";
import { trackEvent } from "@/lib/analytics";
import { usInquiryHref } from "@/lib/leadAttribution";
import founderPhoto from "@/assets/founder-960.webp";
import founderSmall from "@/assets/founder-480.webp";
import NotFound from "@/pages/NotFound";

const offers = {
  "power-bi": {
    path: "/us/power-bi-consulting",
    title: "Remote Power BI Consulting for US Teams",
    description: "Fix slow dashboards, reconcile KPIs and repair refresh issues with Power BI consultant Ioannis Bekas. Remote delivery for US teams with a documented handoff.",
    eyebrow: "Power BI · US teams · Remote delivery",
    headline: "Power BI report repair and consulting for US teams",
    promise: "Show us a slow report, a wrong total or a recurring Dataverse export.",
    introduction: "Ioannis Bekas works remotely from Greece. We agree on time zone overlap, access and scope before kickoff. You can share your budget in US dollars.",
    cta: "Discuss my report",
    scope: "Start with one report. We can quote implementation and support separately.",
    deliverables: [
      ["Reports built around decisions", "Executive and operational dashboards with agreed KPIs, clear filters, and the detail people need to act."],
      ["Models your team can trust", "Power Query, SQL, DAX, relationships, and access rules organized into a documented semantic model."],
      ["A practical handoff", "Refresh setup, performance checks, documentation, and walkthroughs so your team can maintain the work."],
    ],
    startingPoints: ["Fix slow reports or unreliable refreshes", "Replace a recurring spreadsheet reporting process", "Build a dashboard or extend your existing model"],
    brief: "Tell us who uses the reports, where the data lives, what is failing, and when you need progress. A finished specification is not required.",
    faqs: [
      ["Can you improve an existing Power BI setup?", "Yes. We can scope a review of your model, DAX measures, refresh process, or report performance before deciding what needs to change."],
      ["Can we start with a small project?", "Yes. Start with a defined reporting problem or diagnostic. We agree the deliverables and fees before implementation; ongoing support can be discussed separately."],
      ["What access do you need?", "We first discuss the data sources and security requirements. Any access, sample data, or workspace permissions are agreed as part of the scope. Do not send confidential data in the initial inquiry."],
    ],
  },
  "ai-automation": {
    path: "/us/ai-automation",
    title: "AI Invoice and Document Automation for US Teams",
    description: "Test AI invoice checks with your US accounts payable team. Compare exceptions against reviewer decisions and keep payment approval in your existing system.",
    eyebrow: "AI automation · US teams · Remote delivery",
    headline: "Test AI invoice checks with your US finance team",
    promise: "Which invoices should a reviewer see before payment?",
    introduction: "Start with an accounts payable pilot. Compare flagged invoices with your reviewers’ decisions and count missed exceptions, unnecessary reviews and handling time. Your team retains payment approval.",
    cta: "Discuss an invoice pilot",
    scope: "Describe the workflow in words. Please keep invoices and bank details private.",
    deliverables: [
      ["A defined first use case", "Map the inputs, systems, exceptions, and people involved. Agree what a useful result looks like before implementation."],
      ["An integrated workflow", "Document intake, classification, extraction, internal search, or an assistant grounded in approved company knowledge."],
      ["Evaluation and ownership", "Test representative cases, define human review and escalation, and document operation, limitations, and ongoing responsibilities."],
    ],
    startingPoints: ["Route and review incoming documents", "Find answers in approved company knowledge", "Connect an AI step to an existing business process"],
    brief: "Describe the repeated task, the tools involved, the volume of work, and what a good outcome would look like. We assess feasibility before recommending a build.",
    faqs: [
      ["Do we need to choose an AI model first?", "No. Start with the workflow and its requirements. Model choice, integrations, evaluation, and operating costs follow from the problem we agree to solve."],
      ["Will the workflow need human review?", "We define review and escalation points around the consequences of errors. Sensitive decisions and exceptions should have clear human ownership."],
      ["Can you work with our existing systems?", "We assess available APIs, data access, security requirements, and operational constraints during scoping. Integrations and any third-party costs are agreed before implementation."],
    ],
  },
} as const;

export default function USConsulting({ service }: { service: keyof typeof offers }) {
  const { locale } = useLocale();
  const localizedHref = useLocalizedHref();
  const offer = offers[service];
  const inquiryHref = usInquiryHref(service);
  if (locale !== "en") return <NotFound />;

  const contactHref = localizedHref(inquiryHref);
  const inquiryClick = () => trackEvent("us_service_inquiry_click", { service, market: "US" });
  return (
    <div className="min-h-screen bg-[#faf9f6] text-gray-950">
      <Seo title={offer.title} description={offer.description} path={offer.path} translatedLocales={["en"]} structuredData={{
        "@context": "https://schema.org", "@type": "Service", name: offer.title,
        "@id": `https://www.bisolutions.group${offer.path}#service`,
        description: offer.description, url: `https://www.bisolutions.group${offer.path}`,
        areaServed: { "@type": "Country", name: "United States" },
        provider: consultancy(locale),
      }} />
      <header className="border-b border-gray-200 bg-white">
        <div className="site-container flex items-center justify-between gap-4 py-5">
          <Link href="/" aria-label="BI Solutions Group home" className="flex items-center gap-3 font-semibold">
            <img src={withAssetBase("bi-solutions-logo.png")} alt="" width={42} height={42} />
            <span className="text-sm sm:text-base">BI Solutions Group</span>
          </Link>
          <Link href="/about" className="text-sm font-medium underline underline-offset-4">Meet Ioannis</Link>
        </div>
      </header>
      <main>
        <section className="site-container grid items-center gap-12 py-14 md:py-20 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.17em] text-gray-600">{offer.eyebrow}</p>
            <h1 className="page-title mt-6 max-[412px]:text-[clamp(1.75rem,8.5vw,2.25rem)]">{offer.headline}</h1>
            <p className={`mt-6 max-w-xl text-xl font-medium leading-relaxed ${service === "power-bi" ? "max-[390px]:min-h-[3lh]" : ""}`}>{offer.promise}</p>
            <p className={`mt-4 max-w-xl text-base leading-relaxed text-gray-600 sm:text-lg ${service === "ai-automation" ? "max-[430px]:min-h-[5lh]" : ""}`}>{offer.introduction}</p>
            <div className="mt-8 grid items-center gap-x-5 gap-y-3 sm:grid-cols-[auto_1fr] lg:grid-cols-1 xl:grid-cols-[auto_1fr]">
              <Button asChild className="h-auto min-h-12 w-full whitespace-normal rounded-full px-6 py-3 text-base sm:w-auto sm:justify-self-start">
                <Link href={inquiryHref} onClick={inquiryClick}>{offer.cta}<ArrowRight className="ml-2 h-4 w-4 shrink-0" /></Link>
              </Button>
              <IntroCallLink
                placement="us-consulting"
                projectHref={contactHref}
                className="inline-flex min-h-11 items-center gap-2 justify-self-start text-sm font-semibold underline underline-offset-4"
              />
            </div>
            <p className="mt-4 text-sm text-gray-600">{offer.scope}</p>
          </div>
          <aside className="surface-card overflow-hidden">
            <img src={founderPhoto} srcSet={`${founderSmall} 480w, ${founderPhoto} 960w`} sizes="(min-width: 1024px) 38vw, 92vw" alt="Ioannis Bekas, founder of BI Solutions Group" width={960} height={1092} className="aspect-[5/4] w-full object-cover object-top" fetchPriority="high" />
            <div className="p-6 sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-widest text-gray-500">Your consulting partner</p>
              <h2 className="article-heading mt-3">Ioannis Bekas</h2>
              <p className="mt-3 text-sm leading-relaxed text-gray-600">Work directly with the founder of BI Solutions Group in Greece. Share your US time zone and meeting windows so we can confirm overlap before you book the work.</p>
              <Link href="/about" className="mt-5 inline-flex items-center text-sm font-semibold underline underline-offset-4">Read experience and background<ChevronRight className="ml-1 h-4 w-4" /></Link>
            </div>
          </aside>
        </section>

        {service === "ai-automation" && (
          <section className="site-container pb-14 md:pb-20" aria-labelledby="invoice-pilot">
            <div className="surface-card grid gap-8 p-6 sm:p-9 lg:grid-cols-2">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-gray-500">Example pilot · Accounts payable</p>
                <h2 id="invoice-pilot" className="section-title mt-4">Which invoices need a human check?</h2>
                <p className="mt-5 leading-relaxed text-gray-600">
                  Compare the vendor, order number and total with the purchase order. Send duplicates, missing fields
                  and mismatches to a reviewer with the original invoice and the reason it was flagged.
                  Keep payment approval in your existing system.
                </p>
                <Link href="/services/ai-document-processing#invoice-check" className="mt-5 inline-flex items-center font-semibold underline underline-offset-4">
                  Try the invoice check <ArrowRight aria-hidden="true" className="ml-2 h-4 w-4" />
                </Link>
              </div>
              <div className="border-t border-gray-300 pt-6">
                <h3 className="card-title">How to decide whether to expand the pilot</h3>
                <p className="mt-3 leading-relaxed text-gray-600">
                  Have a reviewer label a batch of past invoices, including exceptions. Compare the workflow’s
                  decisions with those labels. Count missed exceptions and unnecessary reviews, then compare
                  handling time with the manual process. Agree on limits with the US finance team before launch.
                </p>
                <Link href="/blog/ai-document-workflows-professional-services" className="mt-5 inline-flex items-center font-semibold underline underline-offset-4">
                  Read the workflow guide <ArrowRight aria-hidden="true" className="ml-2 h-4 w-4" />
                </Link>
                <p className="mt-5 text-sm leading-relaxed text-gray-600">
                  For a client’s account of working with Ioannis, read the{" "}
                  <Link href="/case-studies/accounting-firm-automation" className="font-semibold underline underline-offset-4">accounting firm’s review</Link>.
                  The invoice pilot is a separate example.
                </p>
              </div>
            </div>
          </section>
        )}

        {service === "power-bi" && <section className="site-container pb-14 md:pb-20" aria-labelledby="portfolio-title">
          <div className="surface-card overflow-hidden">
            <div className="grid gap-6 border-b border-gray-200 p-6 sm:p-9 lg:grid-cols-2">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-gray-500">First diagnostic</p>
                <h2 className="article-heading mt-3">What should the report show?</h2>
                <p className="mt-3 leading-relaxed text-gray-600">Give us the filters, date range and expected total. We trace one result from source rows through relationships and DAX, then document how to check it after refresh.</p>
              </div>
              <div>
                <h3 className="card-title">If the number is right but the page is slow</h3>
                <p className="mt-3 leading-relaxed text-gray-600">Time the same interaction before and after a proposed change. Check that the total still matches before applying the fix elsewhere.</p>
                <Link href="/services/power-bi-performance-audit#sample-review" className="mt-4 inline-flex items-center font-semibold underline underline-offset-4">See a sample Power BI audit<ArrowRight aria-hidden="true" className="ml-2 h-4 w-4" /></Link>
              </div>
            </div>
            <div className="grid gap-8 p-6 sm:p-9 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-gray-500">Client project · Ontario, Canada</p>
                <h2 id="portfolio-title" className="section-title mt-4">Workforce reporting for Risenfire</h2>
                <p className="mt-5 leading-relaxed text-gray-600">Ioannis connected <Link href="/services/dataverse-power-bi-reporting" className="underline underline-offset-4">Dataverse to Power BI</Link> so managers could compare assigned hours with worker availability by project. The diagram illustrates the setup.</p>
                <Link href="/case-studies/risenfire-workforce-reporting" className="mt-6 inline-flex items-center font-semibold underline underline-offset-4">Read the case study<ArrowRight aria-hidden="true" className="ml-2 h-4 w-4" /></Link>
              </div>
              <img src={withAssetBase("assets/case-studies/risenfire-workflow.svg")} alt="Illustration of Dataverse data feeding a Power BI semantic model and workforce reporting" width={1200} height={675} loading="lazy" className="h-auto w-full rounded-xl border border-gray-200" />
            </div>
          </div>
        </section>}

        <section className="border-y border-gray-200 bg-white">
          <div className="site-container py-14 md:py-20">
            <p className="text-xs font-semibold uppercase tracking-widest text-gray-500">A clear scope, from the start</p>
            <h2 className="section-title mt-4">What we can deliver.</h2>
            <div className="mt-10 grid gap-8 md:grid-cols-3">
              {offer.deliverables.map(([title, description], index) => <article key={title} className="border-t border-gray-300 pt-6">
                <span className="text-sm font-semibold text-gray-500">0{index + 1}</span>
                <h3 className="card-title mt-4">{title}</h3>
                <p className="mt-3 text-base leading-relaxed text-gray-600">{description}</p>
              </article>)}
            </div>
          </div>
        </section>

        <section className="site-container grid gap-10 py-14 md:py-20 lg:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-gray-500">Start with a real business problem</p>
            <h2 className="section-title mt-4">Where should we begin?</h2>
            <p className="mt-5 max-w-xl leading-relaxed text-gray-600">{offer.brief}</p>
          </div>
          <ul className="space-y-4">
            {offer.startingPoints.map(point => <li key={point} className="flex gap-3 rounded-2xl border border-gray-200 bg-white p-5"><Check className="mt-0.5 h-5 w-5 shrink-0" /><span>{point}</span></li>)}
          </ul>
        </section>

        <section id="remote-delivery" className="bg-[#102033] text-white">
          <div className="site-container py-14 md:py-20">
            <p className="text-xs font-semibold uppercase tracking-widest text-white/70">Working together from the US</p>
            <h2 className="section-title mt-4 max-w-2xl">How we scope and quote remote work</h2>
            <div className="mt-10 grid gap-8 md:grid-cols-3">
              {[
                ["01 / Describe the task", "Share your tools, time zone and review deadline. A planning budget in US dollars or euros helps us suggest a first step. Leave out personal data and passwords."],
                ["02 / Choose safe access", "Start with a walkthrough or a redacted sample. If workspace access is necessary, agree with your administrator on permissions and when to remove them."],
                ["03 / Review the quote", "We agree on what we will deliver, who will test it, the fee and meeting times before work begins. The handoff includes written checks your team can repeat."],
              ].map(([title, body]) => <div key={title}><h3 className="text-lg font-semibold">{title}</h3><p className="mt-3 leading-relaxed text-white/75">{body}</p></div>)}
            </div>
          </div>
        </section>

        <section className="site-container py-14 md:py-20">
          <h2 className="section-title">Before we start.</h2>
          <div className="mt-8 max-w-4xl divide-y divide-gray-200 border-y border-gray-200">
            {offer.faqs.map(([question, answer]) => <details key={question} className="group py-5">
              <summary className="cursor-pointer text-lg font-semibold focus-visible:outline-offset-4">{question}</summary>
              <p className="mt-4 max-w-3xl leading-relaxed text-gray-600">{answer}</p>
            </details>)}
          </div>
          <div className="mt-7 flex flex-wrap gap-x-7 gap-y-3">
            {service === "power-bi" ? (
              <>
                <Link href="/services/power-bi-consulting" className="font-semibold underline underline-offset-4">All Power BI consulting services</Link>
                <Link href="/ca/power-bi-consulting" className="font-semibold underline underline-offset-4">Canadian capacity planning example</Link>
              </>
            ) : (
              <Link href="/services/ai-automation" className="font-semibold underline underline-offset-4">Explore other AI workflows</Link>
            )}
          </div>
        </section>
        <section className="site-container pb-16 md:pb-24">
          <div className="content-panel">
            <h2 className="section-title max-w-2xl">Tell us what needs to work better.</h2>
            <p className="mt-4 max-w-2xl leading-relaxed text-gray-600">A short brief is enough to start. We review the context and suggest the next step before you commit to a project.</p>
            <div className="mt-7 max-w-2xl">
              <DirectContactPanel placement="us-consulting" projectHref={contactHref} />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
