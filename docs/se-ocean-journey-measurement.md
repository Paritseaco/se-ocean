# Website learning funnel

First-party events are persisted to the main site's D1 table `website_journey_events`. No third-party analytics provider is required. Browser events carry only registered public paths, language, landing path, external referring hostname and bounded campaign slugs. Form text and contact details are never analytics payloads. DNT/GPC disables optional browser measurement. Attribution expires after 30 minutes in session storage; the site and form still work when storage is blocked.

Events: page_viewed, problem_recognition (section visible; a proxy, not proof of understanding), service_path_viewed, founder_view, thinking_view, case_view, linkedin_click, youtube_click, paritsea_click, primary_cta_click, contact_start, contact_submit, booking_view. `contact_submit` is recorded on the server only after inquiry storage succeeds, and carries the inquiry reference. Failed form attempts are not conversions. Actual booking completion remains authoritative in the existing booking records; a booking page view is not a booking.

Do not treat event counts as unique people or infer conversion attribution across separate devices. No persistent visitor ID is created. Measure landing and language cohorts; review which paths precede conversation-quality enquiries. Contact intent is not a qualified opportunity.

## Revenue OS handoff

Traction OS is a separate Worker/D1 application. No direct browser access or unreviewed cross-database write is introduced. Use the inquiry reference as the handoff key in an authorised import or operator workflow. Match `website_journey_events.inquiry_ref` to `engagement_inquiries.ref`, then store that reference with the Revenue OS prospect. Conversation, qualification and revenue remain operator-confirmed downstream facts.

Read-only cohort query:

```sql
SELECT landing, language, source, campaign, event, COUNT(*) AS events
FROM website_journey_events
WHERE created_at >= datetime('now', '-30 days')
GROUP BY landing, language, source, campaign, event;
```

Enquiry handoff query (contains contact data; internal use only):

```sql
SELECT i.ref, i.name, i.email, i.organization, i.status,
       e.landing, e.source, e.campaign, e.language
FROM engagement_inquiries i
LEFT JOIN website_journey_events e
  ON e.inquiry_ref = i.ref AND e.event = 'contact_submit';
```

Suggested operational retention: retain aggregate cohort reports; review and delete raw events older than 90 days. No scheduled deletion is enabled by this implementation. The ingestion endpoint validates origin, event vocabulary and public paths, caps request size and rate-limits through the existing session KV. Best-effort telemetry failure never blocks a successful enquiry.
