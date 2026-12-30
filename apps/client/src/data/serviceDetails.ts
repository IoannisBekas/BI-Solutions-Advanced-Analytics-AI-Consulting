import type { Locale } from "@/i18n/config";
import { germanServiceDetails } from "./serviceDetails.de";
import { greekServiceDetails } from "./serviceDetails.el";
import { specialistServiceDetails } from "./specialistServiceDetails";

export interface ServiceExampleLink {
  label: string;
  href: string;
  // Set this only when the example uses a fixed language outside the current route.
  language?: Locale;
}

export interface ServiceDetail {
  slug: string;
  path: string;
  title: string;
  heading: string;
  seoTitle: string;
  description: string;
  eyebrow: string;
  introduction: string;
  need: string;
  startingPoint: string;
  fitHeading: string;
  fit: string[];
  decision?: { question: string; answer: string } & ServiceExampleLink;
  deliverables: { title: string; description: string; example?: ServiceExampleLink }[];
  stages: { title: string; description: string }[];
  prerequisites: string[];
  fees: { question: string; answer: string };
  scopeDrivers: string[];
  maintenance: string;
  enquiry: { heading: string; brief: string; action: string };
  mentorshipAction?: string;
  questions: { question: string; answer: string }[];
  resources: { label: string; href: string; description: string }[];
  demonstration?: { title: string; href: string; description: string };
  caseStudy?: { title: string; href: string; description: string };
  relatedService: { label: string; href: string };
  translatedLocales?: readonly Locale[];
}

export const serviceDetails: ServiceDetail[] = [
  {
    slug: "power-bi-consulting",
    path: "/services/power-bi-consulting",
    title: "Power BI consulting",
    heading: "Power BI consulting for finance and operations teams",
    seoTitle: "Power BI Consulting & Report Repair | BI Solutions Group",
    description:
      "Build a first Power BI dashboard, trace a disputed total to its source or diagnose slow DAX. Work remotely with Ioannis Bekas in Greece.",
    eyebrow: "Power BI · Ioannis Bekas · Based in Greece",
    introduction:
      "We build and repair Power BI reports. When Excel and Power BI disagree, we trace one figure back to its source. For a new dashboard, we start with a decision your team makes every week.",
    need: "business-intelligence",
    startingPoint:
      "When a dashboard feels slow, time the same filter change on two pages. If one takes much longer, start with the visuals and measures on that page. Record the steps so someone else can reproduce the delay.",
    fitHeading: "When can a Power BI consultant help?",
    decision: {
      question: "Repair one report or rebuild the model?",
      answer: "If one visual is wrong, check its filters and measure first. If several reports disagree on the same KPI, trace the shared definitions and relationships. Our Power BI Solutions workspace can help you identify model issues to investigate before deciding on a rebuild.",
      href: "/power-bi-solutions/workspace/",
      language: "en",
      label: "Inspect a sample Power BI model",
    },
    fit: [
      "Finance and operations teams need consistent KPIs across reports, spreadsheets, and business systems.",
      "An existing Power BI model has slow visuals, difficult DAX, failed refreshes, or unclear relationships.",
      "A growing reporting process needs documented definitions, access rules, and a maintainable handoff.",
    ],
    deliverables: [
      {
        title: "Reporting assessment",
        description:
          "Review the report, data sources, model, refresh process, and intended decisions. Identify the issues and agree a prioritized implementation scope.",
      },
      {
        title: "Semantic models and DAX",
        description:
          "Design tables, relationships, Power Query transformations, and reusable DAX measures around agreed business definitions. Document the logic behind the numbers.",
      },
      {
        title: "Dashboards built for decisions",
        description:
          "Create executive or operational report pages with useful filters, drill paths, clear metric definitions, and the detail needed to investigate exceptions.",
      },
      {
        title: "Refresh, access, and handoff",
        description:
          "Scope scheduled refresh, gateway requirements, workspace access, and row-level security where needed. Review performance and leave operating notes and a walkthrough.",
      },
    ],
    stages: [
      {
        title: "Define the reporting decision",
        description:
          "Agree who uses the report, which decisions it supports, how KPIs are defined, and what a correct result looks like.",
      },
      {
        title: "Review the data and scope",
        description:
          "Inspect approved sample data or the existing setup, identify source and access dependencies, then agree deliverables, responsibilities, and fees.",
      },
      {
        title: "Build and validate",
        description:
          "Develop the model and report in reviewable steps. Reconcile important totals with agreed source records and test filters, access, and refresh behavior.",
      },
      {
        title: "Publish and hand over",
        description:
          "Agree the publishing arrangement, document measures and operation, and walk the team through maintenance. Further support can be scoped separately.",
      },
    ],
    prerequisites: [
      "A named business owner and examples of the decisions or reports that need to improve.",
      "A list of relevant data sources and any existing Power BI files or metric definitions.",
      "Agreement on data handling, permissions, licensing, and access before implementation.",
    ],
    fees: {
      question: "How much does Power BI consulting cost?",
      answer:
        "For an estimate, tell us how many reports and data sources are involved and whether you need a repair or a new rollout. A failed refresh may need one connection checked. A rollout also takes time for modelling, reconciliation, permissions and training. We agree the fee before work starts and list Microsoft licences separately.",
    },
    scopeDrivers: [
      "Number, condition, and accessibility of data sources",
      "Complexity of business logic, DAX, and the semantic model",
      "Report pages, audiences, access rules, and refresh requirements",
      "Migration, reconciliation, documentation, and training needs",
    ],
    maintenance:
      "Ongoing support can cover refresh failures, source changes, measure updates and report performance. We agree who handles each issue, how to grant access and when to expect a response.",
    enquiry: {
      heading: "Which report needs attention?",
      brief: "Tell us who uses it, where the data comes from and what goes wrong. A short description is enough. Please leave out confidential data and files.",
      action: "Describe my Power BI issue",
    },
    questions: [
      {
        question: "Why do my Power BI and Excel sales totals disagree?",
        answer: "Different date fields, filters or treatment of returns can change a sales total. Compare one month by invoice number. A €500 order placed on 30 June and invoiced on 1 July counts in different months if Excel uses the order date and Power BI uses the invoice date. Align the dates, then check credits and missing or repeated lines.",
      },
      {
        question: "Can you fix an existing Power BI report?",
        answer:
          "Yes. An engagement can begin with a review of the existing file, model, measures, refresh process, or report performance. The assessment determines whether a targeted repair or a broader model change is appropriate.",
      },
      {
        question: "What is the difference between a Power BI report and a semantic model?",
        answer:
          "The report is the visual interface people use. The semantic model holds the tables, relationships, calculations, and business definitions behind it. Consulting can address either layer or both, depending on where the problem sits.",
      },
      {
        question: "Can we start with a small, defined problem?",
        answer:
          "Yes. A failing refresh, a specific DAX calculation, or one reporting process can be a useful starting point. We agree what the engagement will investigate or deliver before implementation begins.",
      },
      {
        question: "Do you work with remote and international teams?",
        answer:
          "Yes. BI Solutions Group supports international teams remotely. Meeting times, access requirements, communication, milestones, and handoff arrangements are agreed as part of the project scope.",
      },
      {
        question: "Are Power BI licenses included?",
        answer:
          "Licensing and workspace requirements are reviewed during scoping. Consulting fees and any Microsoft licenses or other platform costs are identified separately so the required setup is clear before delivery.",
      },
      {
        question: "Can you replace a monthly Excel reporting process?",
        answer:
          "Yes. We can start with one completed month, map the spreadsheet formulas to Power Query or DAX and check the new totals against the signed-off report. We then test the next refresh and document any steps your team still needs to run.",
      },
    ],
    resources: [
      {
        label: "Define dashboard requirements",
        href: "/blog/dashboard-requirements-before-power-bi-build",
        description: "Decisions, users, KPIs, sources, refresh needs, and ownership.",
      },
      {
        label: "Understand semantic modeling",
        href: "/blog/semantic-modeling-power-bi-clean-models",
        description: "Why the model matters as much as the visual layer.",
      },
      {
        label: "Create a KPI dictionary",
        href: "/blog/kpi-dictionary-business-intelligence",
        description: "Agree how to calculate a metric, which records to include and who approves changes.",
      },
    ],
    caseStudy: {
      title: "Workforce planning in Power BI for Risenfire",
      href: "/case-studies/risenfire-workforce-reporting",
      description:
        "For Risenfire in Orangeville, Ontario, Canada, we connected Dataverse to a Power BI semantic model and set up scheduled refreshes. The dashboard shows staff availability, assigned hours and remaining work by project.",
    },
    demonstration: {
      title: "Explore an audit-compliance reporting concept",
      href: "/case-studies/unicef-audit-compliance",
      description:
        "An independent Power BI portfolio demonstration using synthetic data. Explore how audit results, country risk, and recommendation progress can fit into a reporting flow. This work was not commissioned by, affiliated with, or endorsed by UNICEF.",
    },
    relatedService: {
      label: "AI workflow automation",
      href: "/services/ai-automation",
    },
  },
  {
    slug: "ai-automation",
    path: "/services/ai-automation",
    title: "AI workflow automation",
    heading: "Automate routine checks and keep approvals with your team",
    seoTitle: "AI Consulting in Greece | Invoice & Workflow Automation",
    description:
      "Test invoice checks with Ioannis Bekas in Greece. Measure errors and review time, route exceptions and keep payment approval with your team.",
    eyebrow: "AI consulting · Based in Greece",
    introduction:
      "An invoice is €50 above the purchase order. Who should see it? Ioannis Bekas works remotely with your team to test matching rules and route exceptions. We agree on the document and review languages before testing.",
    need: "ai-automation",
    startingPoint:
      "Take a week of support requests. Ask the system to suggest a destination for each one. Compare its choices with the team’s decisions and flag cases that need more information.",
    fitHeading: "Which workflows are worth automating?",
    decision: {
      question: "How do we test an exception before going live?",
      answer: "Take a sample invoice and submit it twice. The second copy should reach a reviewer with the matching invoice number, supplier and source document. If it creates another payable item, fix the duplicate check before processing live invoices.",
      href: "/blog/ai-document-workflows-professional-services",
      label: "See how to document and review AI outputs",
    },
    fit: [
      "A team repeatedly reads, classifies, extracts, summarizes, or routes similar documents and requests.",
      "An AI prototype needs integrations, evaluation, permissions, and a clear path into everyday operation.",
      "Work passes between several tools and people, with unclear exceptions or repeated manual re-entry.",
    ],
    deliverables: [
      {
        title: "Workflow and opportunity assessment",
        description:
          "Map the process, current effort, users, source systems, and exceptions. Identify which steps suit rules, AI assistance, or human judgment, then define the pilot scope.",
      },
      {
        title: "Document and knowledge workflows",
        description:
          "Scope intake, extraction, classification, summarization, or retrieval over approved knowledge. Define expected outputs, source traceability, and review requirements.",
      },
      {
        title: "Integration and human review",
        example: { href: "/power-bi-solutions/workspace/", language: "en", label: "Try an AI-assisted Power BI model review" },
        description:
          "Connect agreed systems through available APIs or workflow tools. Implement permissions, validation, approval queues, failure handling, and an auditable handoff where required.",
      },
      {
        title: "Evaluation and operating guidance",
        description:
          "Test representative cases and important failure modes. Document acceptance criteria, monitoring, ownership, recurring usage costs, and the steps for operating or updating the workflow.",
      },
    ],
    stages: [
      {
        title: "Map one useful workflow",
        description:
          "Describe the trigger, inputs, expected output, users, and current handling. Establish the business baseline and the decisions requiring human approval.",
      },
      {
        title: "Prototype with representative cases",
        description:
          "Use approved material to test feasibility and identify difficult cases. Agree measurable acceptance criteria before expanding the implementation.",
      },
      {
        title: "Integrate and evaluate",
        description:
          "Connect the agreed tools and permissions. Test output quality, exceptions, retries, access boundaries, latency, and cost against the defined requirements.",
      },
      {
        title: "Pilot and establish ownership",
        description:
          "Review the workflow with its users, document operation and escalation, and agree monitoring and change responsibilities before broader use.",
      },
    ],
    prerequisites: [
      "A process owner who can explain current steps, difficult cases, and the acceptable level of error.",
      "Representative, approved examples plus the rules for using confidential or personal data.",
      "A list of existing tools, available APIs, access constraints, and the people who can approve changes.",
    ],
    fees: {
      question: "How much does AI workflow automation cost?",
      answer:
        "The project fee covers design, connections and tests. For an invoice pilot, give us an approximate monthly invoice count, typical page count and how often a reviewer must intervene. We use those figures to estimate model usage and review time, with hosting, subscriptions and support listed separately.",
    },
    scopeDrivers: [
      "Variation, volume, language, and quality of incoming material",
      "Number of integrations and the capabilities of their APIs",
      "Evaluation, permissions, review, and audit requirements",
      "Hosting, model usage, monitoring, and operational support",
    ],
    maintenance:
      "AI workflows need review when models, prompts, documents, or connected systems change. Support can include failed-run investigation, evaluation updates, quality and usage-cost monitoring, and integration maintenance. Responsibilities and support expectations are agreed separately.",
    enquiry: {
      heading: "Which task would you automate first?",
      brief: "Tell us how often it happens, which tools you use and who checks the result. Describe one common exception without sharing personal data or confidential documents.",
      action: "Discuss my workflow",
    },
    questions: [
      {
        question: "How do I automate invoice checks and keep payment approval with a person?",
        answer: "Give the workflow permission to prepare a draft and reserve payment authority for a named approver. Match the supplier, order number and amount against the purchase order. If an invoice shows €1,250 against a €1,200 order, show the €50 difference with both documents. Even an exact match still needs the approver’s decision.",
      },
      {
        question: "What is a suitable first AI automation project?",
        answer:
          "A narrow, repeated process with accessible inputs, a named owner, and a result that can be checked. Document classification, internal summaries, or request triage can be candidates, but suitability depends on your examples, risks, and review requirements.",
      },
      {
        question: "Does every step need an AI model?",
        answer:
          "No. Fixed rules, templates, validation, and conventional integrations often handle predictable steps better. The workflow design identifies where AI interpretation is useful and where deterministic behavior or human judgment is required.",
      },
      {
        question: "Can the workflow use our existing tools?",
        answer:
          "Often, yes. Feasibility depends on available APIs, permissions, licensing, and your environment. The assessment identifies which systems can connect, where a manual handoff remains useful, and whether additional infrastructure is needed.",
      },
      {
        question: "How do you decide whether an AI output is good enough?",
        answer:
          "We agree acceptance criteria using representative cases. Depending on the workflow, evaluation can cover field accuracy, missing information, source support, routing decisions, error handling, latency, cost, and the need for human correction.",
      },
      {
        question: "How is sensitive business data handled?",
        answer:
          "We agree on access, model providers, retention and review controls before implementation. Use the initial enquiry to describe the workflow and its constraints without including confidential documents or personal data.",
      },
      {
        question: "How do we know if the pilot saves time?",
        answer:
          "Compare the manual process and the pilot on the same set of requests. Count the time people spend reviewing, correcting and handling exceptions. Check the error rate alongside minutes per completed request before deciding whether to expand the pilot.",
      },
    ],
    resources: [
      {
        label: "Client feedback on automation",
        href: "/#homepage-reviews",
        description: "Read Vasilis Antonakakis’s account of working with Ioannis on automation and analytics at an accounting firm.",
      },
      {
        label: "From a prompt to a repeatable process",
        href: "/blog/prompt-workflow-design-business-teams",
        description: "Inputs, outputs, review points, and operating rules.",
      },
      {
        label: "Monitor a workflow after launch",
        href: "/blog/model-monitoring-ai-workflows",
        description: "Quality, cost, latency, and changes over time.",
      },
    ],
    relatedService: {
      label: "Power BI consulting",
      href: "/services/power-bi-consulting",
    },
  },
  {
    slug: "data-strategy-cloud",
    path: "/services/data-strategy-cloud",
    need: "data-strategy",
    title: "Data strategy and cloud consulting",
    heading: "Reconcile CRM and ERP totals before they reach Power BI",
    seoTitle: "CRM & ERP Data Integration for Power BI Reporting",
    description: "Connect CRM, ERP and spreadsheet data without counting sales twice. BI Solutions Group maps your sources, builds cloud pipelines and checks report totals.",
    eyebrow: "Data engineering · Integration and governance",
    introduction:
      "Pick one order that appears twice. We trace it across systems, agree which record owns the total and design checks for the next refresh. If you are assessing Microsoft Fabric, start with the same report.",
    startingPoint: "Pick one report that breaks when somebody changes a spreadsheet. Trace each column back to its source and identify who can correct the data.",
    fitHeading: "Where does your data process break down?",
    fit: [
      "Finance has to combine exports from multiple systems before closing the month.",
      "Customer or order IDs do not match across sales and operations.",
      "An upcoming migration needs a way to check historical totals and control access.",
    ],
    decision: {
      question: "Do we need a cloud data warehouse?",
      answer: "A direct connection can be enough for one reliable source. At Risenfire, we connected Dataverse to a Power BI model with scheduled refreshes. Consider a warehouse when several reports need the same cleaned records, historical snapshots or shared access rules.",
      href: "/case-studies/risenfire-workforce-reporting",
      label: "See the Dataverse connection at Risenfire",
    },
    deliverables: [
      {
        title: "Source and ownership map",
        example: { href: "/projects/opendoor-telemetry", label: "Explore the data behind the Opendoor dashboard" },
        description: "Trace the route from the original transaction to the metric. Assign an owner to each source, calculation and correction.",
      },
      {
        title: "Cloud architecture and costs",
        description: "Compare a direct connection, a warehouse and a lakehouse against your data volume, refresh schedule, existing tools and operating budget.",
      },
      {
        title: "Data pipelines and quality checks",
        example: { href: "/bnb-companies/", language: "en", label: "Compare company holdings on the BNB dashboard" },
        description: "Import and transform records, flag duplicate keys and missing batches, and give the team a way to rerun a failed load.",
      },
      {
        title: "Access and operating instructions",
        description: "Document who can view each dataset, how to request a change and who investigates a failed check.",
      },
    ],
    stages: [
      {
        title: "Select a report",
        description: "Agree which figures must reconcile and when the team needs them.",
      },
      {
        title: "Check the sources",
        description: "Compare identifiers, units, timestamps and the rules for late changes.",
      },
      {
        title: "Test a complete load",
        description: "Run the proposed feed alongside the current report. Trace any difference to individual records.",
      },
      {
        title: "Switch over",
        description: "Verify permissions and recovery steps with the owner before retiring the old export.",
      },
    ],
    prerequisites: [
      "One recurring report and the systems behind it.",
      "An example of a missing, duplicated or late record, described without personal data.",
      "The people responsible for access and for confirming the totals.",
    ],
    fees: {
      question: "What does a cloud data project cost?",
      answer: "A source review can end with a diagram and a costed implementation plan. Building and running the pipelines is a separate step. Tell us how much history you need and whether reports must update hourly or daily so we can estimate recurring storage, processing and licensing costs.",
    },
    scopeDrivers: [
      "Number of sources and available connectors",
      "History to migrate and frequency of updates",
      "Data quality issues, access rules and recovery needs",
    ],
    maintenance: "We document what to do when a source changes or a load fails. Monitoring, incident handling and updates to connectors can be included in a support agreement.",
    enquiry: {
      heading: "Which data sources need to work together?",
      brief: "Name the systems, the report they feed and where the numbers stop agreeing.",
      action: "Discuss a data integration problem",
    },
    questions: [
      {
        question: "How do we combine CRM and ERP data without counting orders twice?",
        answer: "Choose one source for confirmed orders and match records by order ID. An ERP order for €300 might have two lines of €100 and €200. Repeating the order total on both lines gives €600. Sum the lines by order before matching each order to a single CRM record. Check the order count and total against the ERP.",
      },
      {
        question: "Can we keep our ERP and CRM?",
        answer: "Often, yes. We check the exports or APIs they offer and whether they expose stable keys, updates and deletions. Missing information can limit how often the feed runs.",
      },
      {
        question: "What happens if an import runs twice?",
        answer: "For an order feed, we can use the order and line IDs to update existing records. We rerun a sample batch and compare counts and totals to verify that the same sales appear only once.",
      },
      {
        question: "How do we check a migration before switching?",
        answer: "Compare record counts and signed-off totals by period, then test refunds, late corrections and restricted users. Keep the original route available until the agreed checks pass.",
      },
    ],
    resources: [
      {
        label: "Spreadsheets or a warehouse?",
        href: "/blog/cloud-data-warehouse-vs-spreadsheets",
        description: "Identify the point where shared history and recurring updates justify a warehouse.",
      },
      {
        label: "Data quality checklist",
        href: "/blog/data-quality-checklist-analytics-projects",
        description: "Check keys, missing values and relationships before building reports.",
      },
      {
        label: "Your first 90 days",
        href: "/blog/analytics-roadmap-first-90-days",
        description: "Choose a first reporting need and sequence the work around it.",
      },
    ],
    relatedService: {
      label: "Power BI consulting",
      href: "/services/power-bi-consulting",
    },
  },
  {
    slug: "web-development-seo",
    path: "/services/web-development-seo",
    need: "web-app",
    title: "Web development and SEO",
    heading: "Websites and booking journeys for service businesses",
    seoTitle: "Web Development and Technical SEO for Greek Businesses",
    description: "Build a mobile-friendly website or web app with BI Solutions Group. Improve technical SEO, connect bookings and track which pages bring in enquiries.",
    eyebrow: "Websites · Applications · Organic search",
    introduction:
      "See how a therapy centre in Acharnes helps parents find a programme and make an enquiry. We build mobile service pages, booking features and web applications around the steps your customers take.",
    startingPoint: "Search for the service as a customer would. Open the landing page on a phone, find a relevant example and try the contact form. Check that the request reaches the right person.",
    fitHeading: "What should visitors be able to do?",
    fit: [
      "Find a specific service and understand what it covers before requesting a quote.",
      "Book an appointment, place an order or use a client portal without switching between tools.",
      "Reach the correct language version from search and complete the form on mobile.",
    ],
    decision: {
      question: "Should we improve the current site or rebuild it?",
      answer: "Start with the journey that matters most. For a service business, the e-synergo portfolio shows the path from therapy programmes to an enquiry. Keep a working platform if you can fix that path in the current templates. Consider a rebuild when integration or publishing limits block the task.",
      href: "/projects/e-synergo",
      label: "Explore the e-synergo website",
    },
    deliverables: [
      {
        title: "Customer journeys and content",
        example: { href: "/projects/stavros-flamouridis", label: "See how visitors request a first appointment" },
        description: "Map each service to a page that answers customer questions, shows relevant work and offers a clear next step.",
      },
      {
        title: "Website or web application",
        example: { href: "/projects/paroli-direct-ordering", label: "Try the PAROLI ordering demo" },
        description: "Build responsive pages, accessible forms and the agreed booking, CRM or API connections. Test error and confirmation states.",
      },
      {
        title: "Technical SEO and AI search",
        description: "Review crawl access, canonical URLs, language links and redirects. Make answers easy to find and match structured data to visible evidence.",
      },
      {
        title: "Enquiry measurement",
        description: "Separate visits and contact clicks from completed requests. Define how to review lead quality with the team that responds.",
      },
    ],
    stages: [
      {
        title: "Review the current site",
        description: "Identify useful existing URLs, search demand and where visitors abandon a task.",
      },
      {
        title: "Test one page",
        description: "Review a mobile service page, its evidence and its contact path before extending the layout.",
      },
      {
        title: "Build and connect",
        description: "Implement templates and integrations. Test keyboard navigation, languages and form delivery.",
      },
      {
        title: "Release and verify",
        description: "Check redirects, page availability and measurement on the live site. Hand over editing instructions.",
      },
    ],
    prerequisites: [
      "Your current URL or an example of a customer task.",
      "Priority services, audiences and languages.",
      "Who receives enquiries and which tools they use.",
    ],
    fees: {
      question: "How much does a business website cost?",
      answer: "A service website can reuse a few layouts. A booking tool or portal also needs data connections, permissions and tests. For a useful quote, list your page types, languages and what must happen after a customer submits a request. We list hosting, software and ongoing support separately.",
    },
    scopeDrivers: [
      "Page layouts, languages and material to migrate",
      "Forms, booking systems, accounts and third-party integrations",
      "Search fixes, measurement and launch checks",
    ],
    maintenance: "We agree who updates pages and software, checks form delivery and reviews search traffic. Ongoing work can focus on the pages that attract relevant enquiries.",
    enquiry: {
      heading: "What should a customer do on your site?",
      brief: "Share your public URL, the service or product you want people to find and the step that is difficult today.",
      action: "Plan my website",
    },
    questions: [
      {
        question: "Does my business need a website or a web application?",
        answer: "A website is usually enough to explain your services, show your work and collect enquiries. A repair shop can add a booking link to a service page. If customers need to sign in, check repair status and approve a quote, they need application features. Check whether your existing software offers them before commissioning a portal.",
      },
      {
        question: "Can you improve SEO without a redesign?",
        answer: "Yes. We can review priority URLs, navigation, page titles, indexability and content gaps, then check the changes against search impressions and enquiries.",
      },
      {
        question: "How do SEO, AEO and GEO differ?",
        answer: "SEO helps people discover pages through search. Answer engine optimization (AEO) focuses on clear answers to specific questions. Generative engine optimization (GEO) makes facts, examples and sources easier for AI systems to interpret. Rankings and citations remain outside our control.",
      },
      {
        question: "What happens to our existing links during a redesign?",
        answer: "Keep useful URLs where possible. Map changed addresses to their closest replacements, update internal links and test the old URLs after launch.",
      },
      {
        question: "How do we know which service pages bring in enquiries?",
        answer: "Record the landing page and the service selected when a visitor submits a form successfully, subject to consent. Compare confirmed enquiries with form starts and errors by page. A booking link click alone tells you only that someone opened the booking tool.",
      },
    ],
    resources: [
      {
        label: "Websites and applications",
        href: "/projects",
        description: "Compare layouts and customer tasks across the portfolio.",
      },
      {
        label: "Website or web app?",
        href: "/blog/website-web-app-development-greece-business-needs",
        description: "Choose a starting point for a business in Greece.",
      },
      {
        label: "Build or buy a tool?",
        href: "/blog/internal-tools-vs-saas-build-buy",
        description: "Weigh workflow fit, maintenance and ownership before commissioning an application.",
      },
      {
        label: "Multilingual accounting website template",
        href: "/projects/accounting-website-template",
        description: "Find payroll services, switch languages and check where to request a consultation.",
      },
      {
        label: "Pilates class booking",
        href: "/projects/boutique-pilates-wellness",
        description: "Follow the path from choosing a Reformer class to checking available times on a phone.",
      },
      {
        label: "EveryWatch market dashboard",
        href: "/projects/everywatch-market-dashboard",
        description: "Compare watch sales across two channels using the demo’s filters and synthetic data.",
      },
    ],
    relatedService: {
      label: "Content operations and digital products",
      href: "/services/content-operations-digital-products",
    },
  },
  {
    slug: "content-operations-digital-products",
    path: "/services/content-operations-digital-products",
    need: "content-operations",
    title: "Content operations and digital products",
    heading: "Turn a recorded workshop into a course and practical guides",
    seoTitle: "Webinar Repurposing and Online Course Development",
    description: "Turn webinars and interviews into courses, guides and newsletters. Set up editorial review, publication and digital product delivery with BI Solutions Group.",
    eyebrow: "Editorial workflows · Digital products",
    introduction:
      "Choose one task your audience wants to practise. We turn the recording into a lesson, exercise and guide, then review the material with the speaker. See how we publish our own AI learning packs.",
    startingPoint: "Choose a recording and one question the audience asked. Draft a short answer for a newsletter and a checklist readers can use. Ask the speaker to verify both against the recording.",
    fitHeading: "Where does publication slow down?",
    fit: [
      "Recordings sit unused because the team has to start each article from scratch.",
      "Versions and approvals get lost across documents, chat and email.",
      "Customers need a way to choose the right template or guide and receive it after signing up.",
    ],
    decision: {
      question: "Should we publish an article or build a product?",
      answer: "An article works when a reader needs an explanation. A product earns its place when people repeat a task and need something reusable. Our AI learning packs let readers choose exercises by experience, subject and language before requesting a PDF.",
      href: "/resources/ai-prompt-packs",
      label: "Try the AI learning pack selector",
    },
    deliverables: [
      {
        title: "Source library",
        description: "Organise approved recordings, transcripts, permissions and source references so editors can check each claim.",
      },
      {
        title: "Editorial templates",
        description: "Adapt one idea to an article, newsletter or short post. Give each format its own audience, purpose and review checklist.",
      },
      {
        title: "Publishing workflow",
        description: "Connect the editorial calendar, draft, approval and publishing steps. Keep final sign-off with a named reviewer.",
      },
      {
        title: "Product delivery",
        description: "Build a catalogue or selection form, connect access and fulfilment, and test that each user receives the correct version.",
      },
    ],
    stages: [
      {
        title: "Choose a source",
        description: "Confirm reuse permissions, the reader and the question the material answers.",
      },
      {
        title: "Make one sample",
        description: "Review a draft and a reusable asset with the subject expert.",
      },
      {
        title: "Connect the steps",
        description: "Set up version tracking, sign-off and delivery. Test corrections and failed sends.",
      },
      {
        title: "Measure use",
        description: "Check which readers request or use the asset. Document how the team updates it.",
      },
    ],
    prerequisites: [
      "A description of material you can reuse and who owns it.",
      "The audience and one action you want readers to take.",
      "Your current publishing tools and the person who approves changes.",
    ],
    fees: {
      question: "What determines the cost of a content workflow?",
      answer: "A pilot can cover one recording and one guide. A course library also needs selection, access, delivery and maintenance. Tell us the length of the source, the formats you need and who approves edits. We price setup, recurring editorial work and platform costs separately.",
    },
    scopeDrivers: [
      "Length, quality and language of the source material",
      "Number of formats, channels and review steps",
      "Access, payment and delivery integrations",
    ],
    maintenance: "Agree who updates the source, replaces outdated versions and responds to delivery issues. Recurring production and performance reviews can be scoped separately.",
    enquiry: {
      heading: "What material would you like to reuse?",
      brief: "Describe one recording, guide or template, its audience and how you want people to receive it.",
      action: "Plan a course from my recording",
    },
    questions: [
      {
        question: "How do I turn a webinar into a course and reusable guides?",
        answer: "Give each lesson one task and turn the steps into a guide people can use without the video. For a webinar on checking a sales report, pair the demonstration with a sample spreadsheet, a reconciliation exercise and an answer key. Ask a learner to try the guide on a second month and revise any step they cannot follow.",
      },
      {
        question: "How do we keep a course and its guides in sync?",
        answer: "Keep a list linking each lesson to the source recording, exercises and downloads. When a step changes, update the linked files, have the speaker check them and test the download as a learner before publishing the new version.",
      },
      {
        question: "What can AI draft safely for review?",
        answer: "Use approved excerpts to suggest headings, summaries and variations. An editor checks names, figures, quotations and permissions against the source before publication.",
      },
      {
        question: "How do we know which format helps?",
        answer: "Choose one reader action per format. For a newsletter, track visits to the guide. For the guide, track completed requests, delivery problems and follow-up enquiries.",
      },
    ],
    resources: [
      {
        label: "Build a repeatable drafting process",
        href: "/blog/prompt-workflow-design-business-teams",
        description: "Define the source material, output format and editorial checks.",
      },
      {
        label: "Set rules for AI use",
        href: "/blog/ai-assistant-governance-company-policy",
        description: "Agree which material can enter an assistant and who reviews the result.",
      },
      {
        label: "Explore product interfaces",
        href: "/tools",
        description: "Compare how a diagnostic tool and a loyalty demo guide users through different tasks.",
      },
    ],
    relatedService: {
      label: "Web development and SEO",
      href: "/services/web-development-seo",
    },
  },
  {
    slug: "training-mentorship",
    path: "/services/training-mentorship",
    need: "team-enablement",
    title: "Team training and mentoring",
    heading: "Power BI workshops, AI training and individual mentoring",
    seoTitle: "Power BI & AI Training for Teams and Analysts | BI Solutions",
    description: "Choose a Power BI workshop, hands-on AI training or one-to-one mentoring with Ioannis Bekas. Practise on a report and get feedback on your analysis.",
    eyebrow: "Practical workshops · Individual mentoring",
    introduction:
      "In a team workshop, practise checking a report total or verifying an AI answer against a source. For individual feedback, bring a model or portfolio project and one decision you want to explain better.",
    startingPoint: "Give two people the same sales question and ask them to explain their answers. A difference in filters, calculation or interpretation makes a useful workshop exercise.",
    fitHeading: "What do you want to do independently?",
    fit: [
      "Analysts want to trace a Power BI measure and explain why a total changed.",
      "Colleagues need to practise checking an AI draft against an approved source.",
      "You want feedback on an analysis, portfolio project or technical interview explanation.",
    ],
    decision: {
      question: "What should I bring to a mentoring session?",
      answer: "Bring one piece of work you can share and a decision you found difficult. For a portfolio dashboard, explain who would use it and why you chose one metric. A useful review gives you a change to try and a way to check whether it helps.",
      href: "/services#mentorship-reviews",
      label: "Read feedback from people Ioannis has mentored",
    },
    deliverables: [
      {
        title: "Skills assessment",
        description: "Identify a specific task and the step where participants need help. Set a practical goal for the next attempt.",
      },
      {
        title: "Power BI workshop",
        description: "Work through filters, relationships and DAX on a sample report. Reconcile one measure against its source.",
      },
      {
        title: "AI practice session",
        description: "Draft an answer from approved material, check its claims and decide which exceptions require human review.",
      },
      {
        title: "Individual project review",
        description: "Review your analysis and presentation together. Prioritise revisions and plan how to explain a technical choice to a non-technical audience.",
      },
    ],
    stages: [
      {
        title: "Define the goal",
        description: "Choose a task that matches the role or team and agree what a good result looks like.",
      },
      {
        title: "Prepare an exercise",
        description: "Select a public, synthetic or approved example at the right level.",
      },
      {
        title: "Practise and review",
        description: "Participants complete the task, explain their choices and get specific feedback.",
      },
      {
        title: "Check progress",
        description: "Try a variation independently and identify where further practice will help.",
      },
    ],
    prerequisites: [
      "Your role or the roles attending a workshop.",
      "One task or topic and the tools available.",
      "Current experience and an example of what you would like to improve.",
    ],
    fees: {
      question: "How are workshops and mentoring priced?",
      answer: "For a workshop quote, tell us the group size, experience level and one task everyone needs to practise. For individual mentoring, describe the work you want reviewed and how much follow-up you need. We agree the format and fee before booking.",
    },
    scopeDrivers: [
      "Participant roles, experience and group size",
      "Custom exercises and project reviews",
      "Sessions, follow-up feedback and office hours",
    ],
    maintenance: "Participants can use the exercise and review notes to practise independently. Follow-up sessions can cover a revised project or questions from day-to-day use.",
    enquiry: {
      heading: "What would you like to learn?",
      brief: "Tell us whether you are enquiring for yourself or a team. Include one task, your current experience and the result you want to demonstrate.",
      action: "Plan a team workshop",
    },
    mentorshipAction: "Ask about mentoring",
    questions: [
      {
        question: "Should our analysts choose a team workshop or individual mentoring?",
        answer: "Choose a workshop when several analysts need a common method, such as calculating customer retention from the same data. Choose individual mentoring when one analyst needs feedback on a specific model or presentation. If the team agrees on the formula but one person struggles to implement it in DAX, follow the workshop with a focused review.",
      },
      {
        question: "Can a beginner join a Power BI workshop?",
        answer: "Yes. A first exercise can cover importing a table, filtering it and checking a total. A more experienced group can work on model relationships or DAX.",
      },
      {
        question: "Can we use real company data?",
        answer: "We can work with an approved example once access and handling rules are agreed. Synthetic data can reproduce a calculation or workflow without exposing customer records.",
      },
      {
        question: "Can you review my portfolio before an interview?",
        answer: "Yes. We can walk through the business question, data choices and limitations, then practise explaining one finding. You complete the revisions and present the work yourself.",
      },
    ],
    resources: [
      {
        label: "Practise on a sample dashboard",
        href: "/projects/subscription-bizops-dashboard",
        description: "Use synthetic subscription data to explain customer retention.",
      },
      {
        label: "Define a KPI",
        href: "/blog/kpi-dictionary-business-intelligence",
        description: "Write a metric definition a colleague can reproduce.",
      },
      {
        label: "Plan AI training",
        href: "/blog/ai-literacy-teams-adopt-ai-without-operational-risk",
        description: "Choose practical exercises and review responsibilities for each role.",
      },
    ],
    relatedService: {
      label: "Power BI consulting",
      href: "/services/power-bi-consulting",
    },
  },
  ...specialistServiceDetails,
];

export function getServiceDetailBySlug(slug: string, locale: Locale = "en") {
  const service = serviceDetails.find((detail) => detail.slug === slug);
  const localizedCopy = locale === "el" ? greekServiceDetails[slug]
    : locale === "de" ? germanServiceDetails[slug] : undefined;
  return service && localizedCopy ? { ...service, ...localizedCopy } : service;
}
