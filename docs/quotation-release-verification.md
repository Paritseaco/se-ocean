# GitHub source port

This branch ports the Quotation release into the `Paritseaco/se-ocean` repository from the deployed implementation checkout. It preserves the repo's explicit TH/EN routes, `Base` lang interface, native CMS navigation, existing D1/email runtime and design tokens. It does not replace the entire website with the older implementation git history. The original deployed release and its QA record are preserved below; they do not describe deployment from this branch.

Additional source files include the optional Discovery step used by the buyer demo. Local databases, production exports, credentials and QA output are excluded from the commit. The original dirty working trees are unchanged.

# SE Ocean Quotation release verification

Production Worker: `327df3fa-52eb-470c-b8eb-7a0f220eb7b1`.

## Delivered

- Thai `/products/quotation`, English `/en/products/quotation`.
- Buyer demo `/products/quotation/demo` and `/en/products/quotation/demo`, using the supplied Vercel interaction reference: package cards, optional organisation, live price/deposit/final payment, print/save PDF, copy summary, explicit email composer link.
- Separate waitlist and invitation APIs, two additive D1 tables, hashed expiring/revocable bearer codes, and existing durable owner email queue/retry integration.
- Entry points in primary service submenu (desktop/mobile), homepage, Services, footer and Discovery. Product pages omit the floating contact dock to keep form controls clear.
- Demo noindex; landing canonical/hreflang and sitemap verified. No applicant email/code goes to custom analytics or URLs.

## Validation

- `npm run typecheck`: 206 files, 0 errors, 0 warnings, 3 existing hints.
- `npm run build:production`: passed; existing large-chunk build advisory remains.
- `npm run cms:validate`: both seed manifests valid.
- `TEST_BASE_URL=http://127.0.0.1:4432 npm run test:smoke`: 215 sitemap pages, 2 founder aliases and 2 API guards passed.
- `node scripts/test-quotation.mjs`: invalid input/origin, case-normalized duplicates, mocked owner notification, valid/reusable/invalid/expired/revoked invitation, rate limit and storage outage passed on isolated local D1.
- `node scripts/test-quotation-email.mjs`: mocked provider failure preserves request; scheduled retry succeeds; sent job is not repeated. No real email sent.
- Admin CLI create, revoke and list tested on isolated local D1. List does not expose plaintext codes.
- Landing and demo checked at actual CSS viewport widths 375, 390, 768, 1280 and 1440, Thai/English, light/dark. All 40 layout cases had no horizontal document overflow.
- Local browser submissions confirmed email acknowledgement and valid-invitation contact choices. No production test submissions.
- Demo selected Business produced 39,000 / 19,500 / 19,500 THB; Intelligent produced 59,000 / 29,500 / 29,500 THB. Keyboard selection and copy summary verified.
- Print layout hid site header/footer/actions and unselected plans, included optional organisation; generated a valid PDF response (~200 KB).
- Live menu -> product -> demo and TH -> EN navigation verified. Live keyboard package selection recalculated totals.
- Live Services, Contact and Workflow pages in both locales at 1280px retained visible header, one H1 and no horizontal overflow.
- Final live read-only HTTP audit: 217 routes (215 sitemap + 2 demos), all 200, one H1 and correct language. Evidence: `output/release/quotation-live-http.json`.

## Release operations and limitations

Remote D1 was exported before applying only `migrations/20261207-quotation.sql`. Restricted local backup: `output/release/quotation-backup/d1-before-quotation-20261207.sql`. Never publish/commit this backup (contains production data).

Early post-deploy requests briefly returned a missing demo stylesheet/EN route while the release propagated. Ordinary canonical routes and stylesheet URLs subsequently returned 200, and the final 217-route audit passed.

No production invitation was pre-created. Use `docs/quotation-operations.md` and the admin CLI to review requests and create/revoke invitations. The owner sends applicant invitations manually. There is no business dashboard in this early-access release.

Actual applicant submission, owner inbox delivery and applicant invitation delivery were not exercised in production. Physical iOS/VoiceOver testing was not performed. Responsive checks used a desktop browser with explicit viewports. No git push was performed; pre-existing working-tree changes were preserved.
