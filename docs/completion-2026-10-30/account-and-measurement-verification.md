# Account and measurement follow-up — 30 October 2026

## Existing company accounts

- Search Console: existing Domain property `sc-domain:seocean.co.th`, accessible in the signed-in owner's browser. No property, account or verification token was created.
- Existing submitted sitemap: `https://seocean.co.th/sitemap.xml`. It originally showed a 26 October submission and “Couldn't fetch”. Resubmission was accepted on 30 October, but the table/detail still showed a read failure during this session. This is not evidence of successful sitemap processing or indexing; Google Live URL Test subsequently confirmed “URL is available to Google”, crawl allowed Yes and page fetch Successful at 13:56:12 Asia/Bangkok. The Sitemaps table still retained “Couldn’t fetch” without a new last-read value after the native-path submission. These are distinct checks; parsing/indexing remains unconfirmed.
- Existing GA4: account 305626434, owner-selected property 431226490, ID `G-8QT728RB52`. Its actual Realtime UI loaded successfully this session. No alternate property or Paritsea tag was used.

## Consented controlled live test

These were QA actions, not business results. Exclude them when interpreting the day's low-volume traffic. Consent was explicitly granted through the existing public UI and returned to rejected at the end. No inquiry was submitted and no external email, Telegram or other message was sent.

- A deliberately reloaded services page sent one observed Google `page_view` request to `G-8QT728RB52`, canonical page_location `https://seocean.co.th/en/services`, with HTTP 204. The complete capture was not truncated.
- GA4 Realtime showed `page_view`, `service_view`, `contact_click`, `case_study_view` and `company_profile_download` from the controlled visit. Contact intent appeared twice after two deliberate form-link clicks. This closes the earlier uncertainty about whether Google received contact intent.
- Network capture during navigation did not expose every old-document Google beacon, so the actual GA4 receiving UI is the stronger evidence for contact/download events. First-party `contact_click` was also observed. No analytics implementation change was made in response to that capture limitation.
- Google also reported its normal first_visit/session_start/user_engagement events after consent. Cookie withdrawal and a subsequent opt-in create a new browser identity; these counts must not be interpreted as distinct customers.
- `generate_lead` was intentionally not manufactured in production. Its success-only and once-only behavior passed the local measurement contracts; durable inquiry behavior was verified in the earlier release. Production notification delivery remains a separate operational observation on a real inquiry.
- After rejecting consent, navigating to Resources produced zero Google/Meta/journey measurement requests in a complete, non-truncated capture. Reading the site remained available.
- The browser automation's download-event wait timed out for the menu PDF click. Separately, both complete live PDF responses were HTTP 200 attachments with exact reviewed SHA-256 hashes, and GA4 recorded the actual download intent. Do not present the automation timeout as proof of a saved file in the user's Downloads folder.

## Local contracts

`node scripts/test-company-measurement.mjs`: 15 tests passed, including saved-consent EmDash preview/editor suppression and server-side edit/referrer guards.

`node scripts/test-owner-email.mjs`: local isolation, Thai content, project/resource notices, consent, deduplication, concurrent lease, retry, recovery and history boundary passed with an in-memory database and a fake email binding. No external email sent.

GTM remains unused; Meta remains off. No account configuration was changed in this follow-up. Browser/server measurement guards were strengthened to exclude EmDash preview/edit sessions; ordinary consented delivery remains covered by the original contracts. Existing timezone, retention and custom dimensions are documented in the earlier verified measurement release.
