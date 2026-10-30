# Verification and release — 30 October 2026

## Published result

- Production: https://seocean.co.th and https://seocean.co.th/en
- Final Worker: **3d91ff70-a9e3-4447-8c2b-bfa13ccd2457**. Generated config `dist/server/wrangler.json`, Worker `se-ocean`, D1 `se-ocean-site`, R2 `se-ocean-media`; no traction-os deployment.
- Initial release `aed76e03-5211-4b41-941c-a39de8f990dd` was followed by a verified client correction to suppress an inherited Google destination. It is not the final version.
- Previous pre-work production Worker: `0b02cf4b-d119-4f65-b06c-3347c927ee4a`.
- Updated one CMS dataset (`data-company-depth`), added one (`data-company-release`), and changed two site_media file references to immutable PDF objects. No schema reseed or wholesale content import.
- GA4 uses the owner-selected existing property `431226490`, stream `7618657504`, `G-8QT728RB52`. GTM is not loaded. Meta remains disabled.

## Local gates

- Node 24.22.1. Homebrew’s installed Node 24 failed to start because its simdjson dylib was missing; an official Node 24.22.1 archive was used under /tmp. No repository dependency upgrade or system-library workaround.
- Seed validation and CMS source validation passed: 17 articles, 311 narrative blocks, 201 authored table cells, 5,966 CMS text references, 151 website records.
- Final typecheck: 392 files, 0 errors, 0 warnings, 15 hints. Existing hints are recorded in the log. Build succeeded; dependency comment/chunk-size warnings remain and are not described as a warning-free build.
- Final smoke: 108 pages/files, 1 knowledge registry, 17 redirects, 1 admin redirect and 8 API contracts; bilingual resource/PDF checks passed.
- 13 consent/measurement contract tests passed: defaults; no pre-consent queue; one page view; withdrawal/cross-tab changes; local/staging/admin/preview/test suppression; DNT/GPC; input filtering; parameter reset; controlled UTM tuple; Google denied defaults; manual page_view; obsolete destination disable flag.
- Local browser: 32 TH/EN states for Home, Services, Start and Privacy at 320/390/768/1440px. No page overflow. A decorative arrow overflow discovered in service artifact flows was fixed and remeasured to zero. Diagram negative margins are decorative; no universal assertion that every DOM scrollWidth equals clientWidth is made.
- Native consent dialogs checked on Thai mobile and English 320px: unchecked default, fit within viewport, Escape and focus return.
- Local opt-in network capture: 139 requests, zero measurement requests, not truncated; Google/Meta were not loaded on local.
- Synthetic inquiry submitted from the real local form. Durable reference returned, success content received focus. Stored notification result was `failed / local_test_notifications_disabled`; owner notification outbox did not exist. No real inbox/Telegram notification was used for this test. The durable-save path did not ask the visitor to resubmit because notification was disabled.

## Live HTTP and document checks

Read-only live verification passed 20 bilingual routes, two PDF downloads and five machine/admin endpoints. Main pages contain privacy controls, correct service details, no old mounted analytics bridges and no Google analytics script in server HTML before client consent. Metadata/canonicals remain language-specific; existing smoke contracts cover route/redirect vocabulary.

Both PDF endpoints return HTTP 200, `application/pdf`, `Content-Disposition: attachment` and exact SHA-256 matches to the reviewed files:

- TH: `f19e54b551e2e0fae2f4390461a6cffc8e91d2cacab06307ff9b68c7a447111d`
- EN: `5198360fb28952e8599f849344124b29ffd6db4e6a070e2208257fae1007cefe`

Each has eight pages and 13 links. All 16 pages were rendered and visually inspected; Sarabun is embedded, no replacement characters were found. DOCX and Markdown sources plus reproducible builder are included. The UI promises download; an online/mobile PDF viewer is not claimed. Desktop/mobile website access to the files was checked; no physical-phone PDF reader or assistive-technology certification is claimed.

## Live measurement — findings and corrections

1. Fresh/rejected visitors initially made no Google/Meta/D1 measurement requests, but broader capture found an existing Cloudflare Web Analytics beacon injected at the edge. The earlier narrow negative assertion is not treated as proof of zero trackers.
2. An initial analytics opt-in exposed an inherited Google destination `G-8BLSHM85PZ` receiving an automatic scroll. The final client sets its GA disable flag before loading the tag. No account/property or historical analytics data was deleted. The final capture contains only the selected `G-8QT728RB52`, one manual initial page_view, G101 and HTTP 204.
3. Cloudflare Web Analytics site `1bf9bedfda7e46edb6f442a1944b3b59` for seocean.co.th was set to Disable through the authenticated Dashboard. The setting was read back after reload. API access was denied by the existing OAuth scope; no token permissions were expanded. Paritsea settings were not changed.
4. Final live responsive QA: 32 states, no page/artifact overflow, zero analytics/advertising/Cloudflare beacon scripts in measurement_test sessions. Google Fonts remain functional font requests; “no analytics scripts” does not mean no requests to Google-owned font servers.
5. Live main-property delivery: page_view, service_view and company_profile_download captured in Google’s batch POST with HTTP 204. Optional service fields cleared when switching to document intent. Registered UTM mapped to standard campaign fields; synthetic email/query/hash values were absent from measurement payloads.
6. English case: page_view and case_study_view, locale=en, case_slug=trust-under-constraints, G101, both HTTP 204. Contact intent was observed in the first-party D1 path; a complete Google contact-click capture across navigation was not established and is not claimed.
7. Withdrawal was checked after Google loaded, then across EN → TH: zero subsequent Google/Meta/Cloudflare/D1 measurement requests, zero tracker scripts, complete non-truncated capture. Test browser was left declined.
8. Initial new-visitor Google suppression and final withdrawn/rejected suppression were checked live. A second attempt to reset localStorage through raw CDP was unsupported and did not run; post-edge-fix fresh-state behavior also relies on the contract tests and removal of edge injection, rather than a claimed second pristine-browser capture.
9. Production inquiry was not submitted, so no live generate_lead was manufactured. The actual local durable form save and success-only client contract cover this path. Notification deliverability to real company channels remains an operational verification, not established by the synthetic local test.

Google request acceptance (204) is established. The GA4 reporting UI did not load fully after Chrome restarted, so this release does not claim a complete Realtime/reporting-view validation or immediate availability of custom dimensions in standard reports. Recheck receiving reports after processing delay. Small tests are synthetic and are not a visitor or sales baseline.

## Confirmed GA configuration

- Enhanced Measurement off in the selected stream.
- Signals and user-provided collection off (Turn on controls observed; not enabled).
- User/event retention both 2 months, reset on new activity off, saved state reread.
- Reporting timezone Thailand GMT+07; currency THB.
- Eight event-scoped definitions saved: locale, page_type, service_id, case_slug, document_language, channel, placement, campaign_id. Campaign identifiers also map to Google standard campaign fields; use standard campaign reports where appropriate.
- Existing access preserved; no users, permissions, Ads links or cross-domain identity connections were added.
- Client cookie lifetime configured to 60 days without refreshing on activity; withdrawal clears controlled analytics cookie names. New first-party event retention scheduled for 60 days. No aged real rows were deleted merely to test retention.

## Data and scope preservation

The starting working tree had 504 status entries. All remained present with the same status during scope verification. The tracked traction-os diff matched the saved baseline exactly. No reset, bulk stage, commit or push was performed. Production deployment is complete independently of Git publication.

Protected production articles, cases and both inquiry tables matched their pre-work hashes. User account fields matched excluding a changed `updated_at` timestamp produced by the existing auth foundation; the timestamp difference was inspected explicitly rather than silently ignored. No user permissions or inquiry contents were rewritten.

Private production SQL, before-value records and original patch are locally excluded from Git and kept outside public assets. Old PDF objects and legacy measurement history remain, without relabelling old events as consented data.

## Rollback and remaining decisions

- To roll back the matching UI, use Wrangler rollback to `0b02cf4b-d119-4f65-b06c-3347c927ee4a` with the correct Worker target.
- If CMS file references/content must also revert, run `scripts/cms/rollback-company-refresh.mjs --remote --restore-reviewed-values` only after reviewing the saved before-values. It rejects pending drafts and post-release changes, restores only affected values with native revisions, and does not import old inquiry data over current records. New unused dataset and immutable files can remain.
- Do not re-enable Cloudflare auto-injection, the obsolete GA destination or advertising merely because a Worker is rolled back. Those privacy reductions are intentionally retained.
- Meta needs the owner’s authorised dataset, purpose, budget, operator and notice before a separate marketing-consent release.
- The proposed THB 2,500 paid advisory pilot is a strategy draft, not published pricing. Confirm its commercial operations before a later release. See advisory/strategy-th.md.
- Review actual notification delivery privately, inquiry retention operations, GA receiving reports, and any future Google-tag destination changes. No new account, payment, binding terms or expanded access was accepted in this run.

## Evidence locations

`output/company-refresh-2026-10-30/`: logs; live-http-verification.json; local/live-responsive.json; PDF validation/fonts/rendered pages; scope-preservation.json; protected-data-verification.json; local inquiry proof; live-consent-denied.json (initial narrow check); live-initial-tag-anomaly.json; live-analytics-optin.json (final); live-batch-events.json; live-case-event.json; live-withdrawal-final.json; local-network.json; screenshots. Captures record truncated/hasMore flags and omit Google client/session identifiers. Documents are under documents/.

## Review images

![Published company homepage](/Users/paritr/Desktop/SE-OCEAN/output/company-refresh-2026-10-30/screenshots/live-home-final-1440.jpg)

![English privacy dialog at 320px](/Users/paritr/Desktop/SE-OCEAN/output/company-refresh-2026-10-30/screenshots/local-consent-dialog-en-320.jpg)

![Thai credentials: all eight reviewed pages](/Users/paritr/Desktop/SE-OCEAN/output/company-refresh-2026-10-30/documents/rendered/th-all.png)

The local development server started for this run was stopped after QA; the production tab is the review destination.

A repeat broad HTTP run encountered one non-success response at `/ai.txt`; the script did not retain its numeric status. A targeted curl immediately returned HTTP 200 and the expected machine text. The subsequent machine-endpoint status recheck is saved separately as live-machine-recheck.json. This transient is retained as a monitoring limitation rather than described as an entirely failure-free live crawl; the 32 browser states and PDF hash checks passed.

The targeted machine-endpoint recheck returned `/ai.txt` 200, `/llms.txt` 503, sitemap/robots 200 and admin 302. An attempted local dependency-narrowing optimisation for TS machine endpoints failed its smoke contract (`/llms.txt` 404), was not deployed, and was reverted. The published Worker remains `3d91ff70-a9e3-4447-8c2b-bfa13ccd2457`. Machine-text endpoint stability therefore remains an explicit unresolved release limitation; the company UI/documents/consent work is published, and the advisory strategy is a separate reviewable draft.
