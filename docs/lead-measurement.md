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
- Register event-scoped dimensions as needed for `form_name`, `locale`, `entry_point`, `selected_need`, `next_step`, `referral_channel`, `referral_source`, `landing_path` and `reason`. Keep private details out of URLs and campaign tags per [Google’s guidance](https://support.google.com/analytics/answer/6366371?hl=en). Project events now use a fixed list of entry points in place of arbitrary source and context strings. Budget and timing stay in the enquiry.
- A confirmed response from the default endpoint includes the matching enquiry reference. HTTP 202 means the message was recorded and notification delivery is pending. A link click, form attempt or call request does not establish a booking, sale or revenue amount.
- Start the new form-completion baseline on release day. Project starts now require a field change or submission, so historical focus-only counts differ. Use legacy submission counts for earlier periods.
- Analytics requires permission. Search attribution uses a recognized referrer or source tag in the current tab. Some visits lack this information, and a Google Search referral cannot identify an AI Overview. Referral counts measure observable visits, never total AI mentions or citations.

## Local checks

Run `node --test script/analytics-host-separation.test.mjs` and `node --import tsx --test script/lead-acquisition.test.ts`. For a built preview with default consent and booking settings, point `SMOKE_BASE_URL` at the local server and run `node script/google-ads-consent-smoke.mjs`. The latter requires Playwright and Chrome and intercepts contact delivery and third-party requests.
