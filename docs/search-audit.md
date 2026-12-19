# BI Solutions Group search and enquiry audit

19 December 2026 · [www.bisolutions.group](https://www.bisolutions.group/) · English, Greek and German

## Findings

People looking for Power BI or automation help could reach every marketing page, but often had to connect a generic service description to a relevant example themselves. The revised pages explain the decision a buyer faces, show relevant work, and carry the selected need into a project enquiry. The largest technical reduction came from loading translation data only for the current language.

The public [sitemap](https://www.bisolutions.group/sitemap.xml) matched the 205 paths in the main-branch baseline at `8fc2e8d`. All 205 live URLs responded successfully, without a redirect, a canonical mismatch or a detected noindex directive. That checks public access. Search Console and GA4 data were unavailable, so indexing, impressions, lead volume, revenue and field performance remain unverified.

## Before and after

The homepage, navigation and structured data now list the same six service areas. The enquiry form starts with a neutral choice. The two local production builds used the same route set. Counts below cover 202 marketing pages. The three self-contained treasury dashboards received separate metadata and schema checks. Payment pages and product workspaces stay outside the marketing sitemap.

| Measure | Baseline | Revised |
| --- | ---: | ---: |
| Distinct internal page-to-page links, excluding self-links | 3,539 | 3,758 |
| German links through a redirect to learning resources | 130 | 0 |
| Marketing pages with a WebPage node or subtype | 24 | 202 |
| Pages with breadcrumb markup | 115 | 172 |
| Pages unreachable from the homepage | 0 | 0 |
| Maximum clicks from the homepage | 3 | 3 |
| Duplicate titles or descriptions | 0 | 0 |
| English homepage JavaScript | 207,292 B | 120,844 B (−42%) |
| Greek homepage JavaScript | 473,563 B | 296,505 B (−37%) |
| German homepage JavaScript | 473,563 B | 270,257 B (−43%) |

JavaScript figures count each imported file once per language, compressed separately with Node gzip level 6. The measurement covers the entry module, homepage, static dependencies and applicable dictionary. It excludes HTML, fonts, images, styles and subsequent navigation. `npm run check:seo` prints this measurement for the current build.

## Loading and usability

The timing and Lighthouse results below come from the first review build (b92ed68), before the six-service homepage revision. Local measurements used the English homepage, with three cold Chrome navigations per build and the median largest contentful paint (LCP). Desktop used an unthrottled connection. Mobile used a 390 × 844 viewport, 4× CPU slowdown, 80 ms latency and a 4 Mbps downlink.

| Lab measurement | Baseline | Revised |
| --- | ---: | ---: |
| Desktop LCP | 255 ms | 277 ms |
| Mobile LCP | 1,476 ms | 872 ms |
| Median mobile cumulative layout shift | 0.0061 | 0 |
| Mobile Lighthouse SEO / accessibility / best practices | 100 / 100 / 100 | 100 / 100 / 100 |

The main heading painted 604 ms sooner on the simulated phone and 22 ms later on desktop. Individual mobile results ranged from 1,392 to 2,172 ms before the changes and 844 to 1,072 ms afterwards. These small samples are directional. The new build serves variable fonts directly, gives the heading font priority over the body font and reserves media dimensions. Compare production mobile and desktop field data after release, especially font delivery and time to first byte. Use the 75th percentile targets of 2.5 seconds for LCP, 200 ms for interaction to next paint and 0.1 for cumulative layout shift from [Web Vitals guidance](https://web.dev/articles/vitals).

On first visit at 390 × 844, the project button cleared the consent notice by 128 px in English, 53 px in Greek and 114 px in German. Consent choices remain separate. A visitor can enter a brief and switch to requesting a call without losing their text.

## What changed for buyers

| Buyer question | Entry point | Evidence and next step |
| --- | --- | --- |
| Can our team take on another project? | [Power BI consulting](https://www.bisolutions.group/services/power-bi-consulting) | The [Risenfire case study](https://www.bisolutions.group/case-studies/risenfire-workforce-reporting) describes Dataverse inputs, assigned hours and remaining capacity. It makes no financial or time-saving claims. |
| Can we process documents while retaining review? | [AI automation](https://www.bisolutions.group/services/ai-automation) | A [document processing guide](https://www.bisolutions.group/blog/ai-document-workflows-professional-services) explains which exceptions go to a person. The enquiry carries the business need. |
| What should I prepare before contacting a consultant? | [Service catalogue](https://www.bisolutions.group/services) | Search by problem or tool. Detail pages explain fit, prerequisites, fee considerations and the next step. Four specialist routes remain English-only. |
| Has someone built something similar? | [Projects](https://www.bisolutions.group/projects) and [Insights](https://www.bisolutions.group/blog) | Added descriptive titles for 25 portfolio projects across three languages. All 19 articles have localized answers, related reading and a path to the relevant service. Concept work remains distinct from client deliveries. |

The revised HTML connects each page to its primary subject, publisher and applicable breadcrumbs. Articles retain original publication dates. The sitemap reflects substantive edits. German resource links identify English-only content. Payment and missing-page responses no longer inherit homepage language links or hero preloads.

## Search and AI visibility

Google's [guidance on generative search](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) emphasizes discoverable, original content and clear internal paths. It requires no special AI schema or separate AI text file. The existing [llms.txt](https://www.bisolutions.group/llms.txt) remains a supplementary directory. Tests verify its links against canonical routes and section anchors.

The [robots file](https://www.bisolutions.group/robots.txt) already permits Googlebot, OAI-SearchBot, PerplexityBot and Claude-SearchBot. Existing training preferences were preserved. After release, check edge logs for denied search crawler requests. OpenAI distinguishes [search access from training](https://developers.openai.com/api/docs/bots) and explains that [ChatGPT placement is not guaranteed](https://help.openai.com/en/articles/9237897-searching-the-web-with-chatgpt).

## Competitive evidence

These public pages appeared in searches for relevant consulting services. They are comparisons of buyer information, with no inference about competitors’ traffic or sales.

- In Greece, [Winsolv](https://winsolv.com/services/power-bi/) and [Protogramma](https://protogramma.gr/en/solutions/microsoft-365-copilot/power-platform/microsoft-power-bi/) describe sources and dashboard requirements. BI Solutions now helps a visitor identify the decision, data source and intended user before asking for a quote.
- [PwC Greece’s HELLENiQ ENERGY case study](https://www.pwc.com/gr/en/publications/helleniq-energy.html) shows the value of a named deployment. Risenfire is the relevant first-party example here. The next evidence gap is a client-approved before-and-after measure with a defined period.
- In Canada, [MSP Corp](https://mspcorp.ca/our-expertise/power-bi/) explains how scope and data readiness affect timelines. In the US, [Cognixlab](https://cognixlab.co/services/ai-automation) outlines a measured pilot. The revised service pages explain what shapes an estimate without borrowing their rates or promising their timelines.

## Verification and release measurement

The production build, TypeScript, encoding checks, 45 search, translation and portfolio tests, and 24 lead and analytics tests passed. The crawler checked 10,159 internal anchors and 1,984 fragment links. Chrome rendered 202 pages at both 390 and 1,440 px with no horizontal overflow or browser errors. All 97 production route checks passed. In each language, browser tests exercised service and article search, homepage preferences and project enquiry prefills. Nine consent and submission scenarios used mocked delivery and analytics.

1. **At release**, record the release time and use Search Console to check the sitemap, selected canonical and rendered copy for each homepage, a service, an article and the Risenfire page. Confirm the hosting layer serves the localized bundles and fonts without errors.
2. **Every week**, count distinct confirmed enquiries, qualified opportunities and paying clients separately. Follow the [lead measurement guide](./lead-measurement.md) to avoid counting the same submission twice. A goal of ten new clients a week requires ten recorded wins. At a hypothetical 20% close rate, that means 50 qualified opportunities each week.
3. **After four full weeks**, compare with the preceding four weeks, separating branded from non-branded searches, language, country, landing page, device and paid campaigns. Report clicks, impressions, click-through rate, qualified enquiry rate and wins. Use the release date as the baseline for new events. Record absolute counts beside ratios.
4. **Monthly**, repeat a fixed sample of buyer questions in English, Greek and German in search and AI products. Include “Who can connect Dataverse to a workforce capacity dashboard?” and “How should an invoice workflow route exceptions for review?” Log date, region, provider, cited URL and whether the answer accurately describes the work. Compare citations with observed AI referrals. Referrals alone cannot measure mentions without clicks.

For the 10× ambition, use weekly qualified enquiries from unpaid search as the primary measure. Define a qualified enquiry as a distinct prospective buyer with a relevant need and an agreed next step. Establish the baseline first. If the starting count is zero, track the absolute increase.
