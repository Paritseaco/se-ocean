# Verification — service design, 30 October 2026

## Local validation

- Node 24.22.1; EmDash seed validation and CMS source validation passed. 151 website records, 17 articles, 311 narrative blocks, 201 authored table cells; schema and other seed collections unchanged in this task.
- Final typecheck: 397 files, 0 errors, 0 warnings, 15 hints. Build/minification passed; existing dependency annotation/chunk warnings remain.
- Final smoke passed: 108 pages/files, 1 knowledge registry, 17 redirects, 1 admin redirect, 8 API contracts. Bilingual resource and PDF checks passed.
- Local rendered QA: 32 responsive states at 320/390/768/1440px, no page-level horizontal overflow. Keyboard disclosure, advisory context and synthetic form success focus passed. The form used an explicit response stub; this test did not establish production notification delivery or create a production inquiry.
- An initial smoke run started before an earlier build completed and was discarded. Later parallel preview/smoke encountered a transient EmDash media-loading error; isolated final smoke runs passed. Existing dev dependency-scan errors were not treated as successful dev validation; final checks used built preview assets.
- Scoped diff whitespace check passed. Existing unrelated work is retained. No traction-os or Paritsea source edits.

## Deployment

- Public company Worker: se-ocean, account 216d45a130dea4ce4bf8ca967623dcff.
- Generated config: dist/server/wrangler.json; D1 se-ocean-site / 574684dd-33d8-4fed-833a-ef51b7f94234; R2 se-ocean-media.
- Final active Worker: **c635eb4b-bf23-43e5-b221-c7a4496a31bd**, confirmed at 100% in deployment listing.
- Pre-task Worker: 3d91ff70-a9e3-4447-8c2b-bfa13ccd2457. Intermediate releases b50bd8fb-006c-4f40-a895-71cbcf820b03 and 2e459bf6-5ff4-4386-b841-157394474a0b are not the final release.
- Six existing CMS website_content records updated through revision-aware EmDash publish APIs. No schema, media, article, case-study or inquiry migration. Full private D1 backup and per-record original content were saved before production changes.
- Git publication is a separate follow-up to this release. The reviewed snapshot includes required public-site CMS/routing dependencies so the service redesign is usable from a checkout. Traction OS, temporary files, private backups and unrelated skill changes are excluded; nothing was reset. See git history for the resulting commit.

## Live QA

- Final browser matrix: **32/32 HTTP 200**, actual HTML language checked for TH/EN at 320/390/768/1440px. Core pages: home, services and inquiry with all three format contexts represented. No page-level horizontal overflow in these states.
- Locale preference can redirect the root homepage. QA explicitly selected each language rather than assuming the root URL always rendered Thai in an existing browser session.
- Keyboard disclosure passed. Advisory-to-inquiry context passed. Service hash and inquiry context survived language switching.
- Homepage Farm Fun Village Organic featured section removed; founder-project evidence retained elsewhere. Smoke prohibits the removed homepage section and the unpublished proposed price.
- No Google/Meta/journey measurement requests observed during the final DNT/no_tracking QA session. Privacy implementation and account configuration were not changed in this task; this is not a repeat certification of every consent transition or GA reporting.
- A Cloudflare 1102 was observed before the task and on an English inquiry page in the first release matrix. English core routes now reuse their corresponding dependency-map keys (15/13/10/10 records instead of the full 151). The final 32-state matrix had no 503s. This is bounded evidence, not a guarantee against future infrastructure resource limits.
- A missing service hash on language switching was found during live QA, fixed and rechecked in the final release.

## Evidence and limitations

Screenshots and complete logs are in the ignored private output/service-design-2026-10-30 directory:
- live-home-390.png / live-home-1440.png
- live-services-390.png / live-services-1440.png
- live-results.json, browser-local.log, browser-live.log, live-http.json
- image-health.log confirms the existing founder image loaded successfully.

No public price, payment flow, automated booking, acquisition timeline or marketing-team commitment was added. Fees and fit are confirmed before booking/payment. Existing Company Profile PDFs retain their previous release; the new advisory presentation is on the website. Production email/Telegram deliverability was not tested by sending messages. Other machine endpoints such as llms.txt were not revalidated in this focused release; earlier verification records its intermittent resource-limit issue.

## Rollback

Keep the reviewed baseline seed and private content snapshot with the release. Run `node scripts/cms/service-design-refresh.mjs --remote --rollback` to restore only the six reviewed CMS values, rejecting unexpected live edits or pending drafts. Roll the company Worker back to 3d91ff70-a9e3-4447-8c2b-bfa13ccd2457 using the verified company target. A full rollback was prepared, not executed. Do not import the whole SQL backup over new inquiries.
