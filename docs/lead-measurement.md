# Measuring project enquiries

Compare four full weeks before release with four full weeks after release, using the same weekdays and timezone. Record traffic, enquiry counts and wins together. Separate paid campaigns, language and landing page when the samples allow it.

| Question | Measure |
| --- | --- |
| Are search visitors finding us? | Compare organic clicks, impressions and click-through rate by query and page in Search Console. Break out branded queries. |
| Which sources drive enquiries? | In GA4, compare sessions with `generate_lead` against sessions with `search_referral` or `ai_search_referral` for the same provider. Require the referral before the enquiry in that session. |
| Where do visitors drop out? | For the project form, count sessions at each step from `contact_form_start` to `contact_form_attempt` to `generate_lead`. Break down `contact_form_error` by `reason` and device. |
| Are we winning suitable work? | Each week count unique recorded enquiries, qualified opportunities, proposals and new paying clients. Exclude tests, spam and duplicates. Compare paying clients with qualified opportunities from the same enquiry cohort after an equal follow-up period. |

Use the [contact delivery records](contact-inquiries.md) for all recorded form submissions, including visitors who declined measurement. Include direct emails and booked calls in the sales review. Count a lead as qualified only after confirming a relevant business problem, decision-maker and feasible next step with the prospect.

## GA4 setup and interpretation

- Use [Google’s recommended lead event](https://support.google.com/analytics/answer/9267735?hl=en) `generate_lead` as the single GA4 enquiry key event. Check for an existing derived event or Ads import first. The legacy `contact_form_submit` and `restaurant_form_submit` events still fire for continuity. Adding these together double-counts enquiries. The separate Google Ads conversion is already instrumented.
- Register event-scoped dimensions as needed for `service_family`, `form_name`, `locale`, `entry_point`, `selected_need`, `next_step`, `referral_channel`, `referral_source`, `landing_path` and `reason`. Keep private details out of URLs and campaign tags per [Google’s guidance](https://support.google.com/analytics/answer/6366371?hl=en). Budget and timing stay in the enquiry.
- Compare `homepage_service_click`, `service_card_click`, `article_to_service`, `hero_intent_submit` and `contact_cta_click` with confirmed leads by `service_family`. The six values are `business-intelligence`, `ai-automation`, `data-strategy`, `web-app`, `content-operations` and `team-enablement`. Mentorship belongs to team enablement and restaurant ordering to web development. The submitted need determines the final family. Leave ambiguous requests under `unspecified`.
- A confirmed response from the default endpoint includes the matching enquiry reference. HTTP 202 means the message was recorded and notification delivery is pending. A link click, form attempt or call request does not establish a booking, sale or revenue amount.
- Start the new form-completion baseline on release day. Project starts now require a field change or submission, so historical focus-only counts differ. Use legacy submission counts for earlier periods.
- Analytics requires permission. Search attribution uses a recognized referrer or source tag in the current tab. Some visits lack this information, and a Google Search referral cannot identify an AI Overview. Referral counts measure observable visits, never total AI mentions or citations.

## Reading the service journey

- On the initial page load, consenting visitors contribute a language and, where known, a service family to the page view and recognized search referral. A general landing page may have no family. Later choices can change which service gets the enquiry.
- Compare sessions with a service example or review click (`service_example_click`), a worksheet download (`service_brief_download`), or a direct contact link click (`contact_click`) against sessions with confirmed enquiries. These actions show interest. A downloaded brief stays on the visitor's device and a click on an email link does not confirm delivery.
- For each of the six families, compare sessions with a confirmed enquiry to sessions that reached the service. Show both counts alongside the percentage. Report direct form arrivals separately. Use the same language, consent settings and complete reporting window for both periods.
- For answer visibility, repeat the same buyer questions below in all three languages. Record the date, tool, question, linked page and whether the answer actually cites the business. Keep cited answers separate from referral visits and confirmed enquiries. Allow a full reporting period after release before drawing conclusions about changes.

## Campaign attribution

Use UTMs on inbound campaign links only. Keep the original source and medium together. Internal placements use `entry_point` or `placement`, and outbound evidence links use `proof_source`. An incoming GitHub referral is separate from a visitor clicking a GitHub example. Use the GA4 session acquisition report for channel totals. Missing referral information can still produce direct or unassigned traffic. These changes apply prospectively.

After analytics opt-in, the site keeps the public landing path, recognized provider and permitted campaign labels in the current tab for up to 30 minutes between document navigations. A 30-second destination path marker recognizes same-tab links under the site's no-referrer policy. A new external arrival, direct visit or campaign replaces the prior attribution. Withdrawing analytics clears it. Google click IDs can appear in the initial Google tag landing URL with ad permission. The site's attribution storage and enquiry messages omit the identifiers themselves.

## Comparing the six service areas

Filter the Search Console Pages report by a service path below. Include its English, Greek and German versions. Compare impressions, clicks, click-through rate and average position by country. In GA4, use the matching service family to compare sessions with a service click, a form start and a confirmed lead. Each report measures a different step, so keep its own denominator. Google’s generative AI report overlaps with Web search.

| Page under `/services/` | GA4 service family | Example buyer question |
| --- | --- | --- |
| power-bi-consulting | business-intelligence | Why do my Power BI and Excel sales totals disagree? |
| ai-automation | ai-automation | How do I automate invoice checks and keep payment approval with a person? |
| data-strategy-cloud | data-strategy | How do we combine CRM and ERP data without counting orders twice? |
| web-development-seo | web-app | Does my business need a website or a web application? |
| content-operations-digital-products | content-operations | How do I turn a webinar into a course and reusable guides? |
| training-mentorship | team-enablement | Should our analysts choose a team workshop or individual mentoring? |

For a repeatable discovery check, ask one equivalent question per row in each language, using the same market, device and search surface each time. Record the date, exact question and cited page separately from ordinary search results. A crawler request alone cannot establish a citation. For new URLs, check Google’s selected canonical and crawl date in URL Inspection before diagnosing a ranking change.

## Local checks

Run `node script/service-journey-smoke.mjs` with `SMOKE_BASE_URL` set to the built preview. It tests all 18 localized paths from the homepage to an acknowledged enquiry, including fast clicks during hydration. Contact delivery and third-party tracking are intercepted. The same test supports the canonical live origin for post-deploy verification.

Run `node --test script/analytics-host-separation.test.mjs` and `node --import tsx --test script/lead-acquisition.test.ts`. For a built preview with default consent and booking settings, point `SMOKE_BASE_URL` at the local server and run `node script/google-ads-consent-smoke.mjs`. The latter requires Playwright and Chrome and intercepts contact delivery and third-party requests.
