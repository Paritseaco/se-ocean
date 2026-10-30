# Measurement and operations — SE Ocean

## Confirmed account inventory

- Search Console: existing domain property `sc-domain:seocean.co.th`, accessible in the owner’s current Google session. Overview observed 9 total search clicks and 86 indexed / 195 not-indexed pages; these overview figures have no controlled comparison period and are not a monthly baseline or a diagnosis of indexing problems.
- GA4: owner selected account `305626434`, property `431226490`, stream `7618657504`, URL `https://seocean.co.th`, ID `G-8QT728RB52`. A second property `532458554` exists and is not used or deleted.
- GTM: account `6221236891`, container `179748461`, `GTM-MCGF8JP9`. Workspace had zero tags and zero pending changes. Not loaded; use the direct Google tag to avoid a second delivery path. No account was created.
- A Google-tag container `G-8QT728RB52` also appears in the existing Tag Manager inventory. It is not a separate new measurement implementation.
- Final live QA found an inherited Google destination `G-8BLSHM85PZ`; the client disables it before tag load. Existing Cloudflare Web Analytics auto-injection for seocean.co.th was disabled in the Dashboard and reread after reload. Recheck both if tag/edge settings change.
- Paritsea property/container are separate and are not used. No cross-domain identity linking, Signals, user-provided data or advertising identity is added.
- Cloudflare Worker `se-ocean`, D1 `se-ocean-site`, R2 `se-ocean-media`. New first-party aggregate table is `company_measurement_events`; legacy `website_journey_events` is not relabelled or deleted.

## Event contract

| Event | Trigger | Controlled parameters | Meaning / verification |
|---|---|---|---|
| page_view | Once per rendered public page after opt-in | locale, page_type | Manual Google event with `send_page_view=false`; count requests and receiving report |
| service_view | Service chapter header visible after consent, service anchor selected, or service detail page | service_id when one of the four groups | Once per group per page; interest, not purchase |
| case_study_view | Published case detail page after consent | case_slug from published registry | Reading intent, not proof that the whole case was read |
| company_profile_download | Click a company-profile PDF link | document_language, placement | Download intent; separate HTTP/file hash checks verify file delivery |
| contact_click | Company form or email link clicked | channel, placement | Intent; mail client opening is not lead success |
| generate_lead | Successful inquiry response after durable save | no inquiry ID or contact fields | One event per form page after success; no thanks-page replay. D1/GA statistics count only consenting visitors |

All events reset optional fields to null before adding controlled values. Unknown parameter keys and free-text values are dropped server-side. Paths come from the published route vocabulary, not query/hash. Free search terms, form contents, names, email, phone and inquiry identifiers never enter measurement. First-party rows contain a random event ID, not a user/session identifier; they cannot be joined to an inquiry by a supplied key. GA still uses its own consenting-browser identifiers.

UTM registry: `src/data/company-campaigns.json`. The initial allowed tuple is `utm_source=company_profile`, `utm_medium=pdf`, `utm_campaign=company_profile_2026`; campaign ID `company-profile-2026`. All three must occur exactly once and match. Other UTMs are ignored; they are not saved to sessionStorage. Attribution is page-local, not a cross-session attribution model. Google receives canonical page_location with no free query/hash. Referrer receives only an allowed HTTPS origin; all other origins/paths/queries are omitted.

## Consent and configuration

- Analytics and marketing start denied. Google tag loads only after analytics consent (Basic Consent Mode). Advertising storage, user data and personalisation stay denied. GTM/Meta/Clarity/advertising tags remain absent.
- The non-fixed privacy notice and settings are at the end of public pages, avoiding content/CTA overlays. Visitors may read, download and submit without opting in. Native dialog supports labels, Escape and focus return.
- Browser localStorage key `seocean-privacy-v1` stores version, analytics choice, `marketing:false` and selection time. It persists across routes/languages and syncs across tabs. Storage failure leaves analytics off.
- Withdrawal sets the GA disable flag before clearing controlled cookies, then reloads when Google was loaded. No pre-consent events are retained or replayed. Legacy attribution storage is removed rather than reused.
- Exact HTTPS production host only; local, workers.dev/staging, admin, preview, `measurement_test`, `no_tracking`, DNT and GPC sessions do not send events. Public redirects do not substitute for host checks.
- Enhanced Measurement disabled in the existing company stream. Manual page_view only. No automatic history/form/search/download/outbound collection is enabled.
- User/event retention set to 2 months; reset on new activity disabled. These settings do not erase aggregate reporting and may take 24 hours to apply. New D1 aggregate events have a 60-day scheduled deletion. Existing inquiry records have no automatic deletion policy; review and deletion requests are handled privately.
- GA custom definitions and timezone verification are recorded in verification.md; do not assume they were saved merely because this plan names them.

## Monthly review (Asia/Bangkok)

1. Record period, release/config changes, known test sessions and data gaps.
2. Search Console: impressions, clicks, CTR and search/service landing pages. Review indexing reasons before treating excluded URLs as faults. Query reports can be incomplete; do not copy free search terms into event parameters.
3. Consented analytics: page/service/case interest, profile download clicks and contact intent. Separate languages and controlled service IDs. Do not divide all inquiries by consenting visitors and call that a universal conversion rate.
4. Private inquiry register: actual received inquiries, qualified context, conversations, proposals and agreed work. Record qualification reasoning, not an invented score or click count.
5. Select one supported improvement and a review date. Establish a baseline before setting conversion targets. Consent choices, blockers, processing delay and low volume limit interpretation.

Keep completed contact registers outside the public repository and analytics. Template: `contact-register-template.csv`. Suggested stages are received, reviewed, conversation, proposal, agreed, closed; activity is not an outcome. No automatic newsletter or advertising opt-in is attached to inquiry submission.

## Meta enablement gate

Still disabled. Owner must identify the authorised business/dataset, campaign purpose, budget, operator and review period. Prepare notice and separate marketing opt-in, then test marketing-only, analytics-only, rejection and withdrawal with real requests. Never use existing analytics consent for advertising. New terms, account verification, payments or broader permissions remain owner actions.

## Technical references

[Google Basic Consent Mode](https://developers.google.com/tag-platform/security/concepts/consent-mode) and [data layer processing](https://developers.google.com/tag-platform/devguides/datalayer). The running configuration and captured delivery, not these references alone, determine release status.
