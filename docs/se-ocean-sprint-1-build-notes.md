# SE Ocean Sprint 1 Build Notes

Status: Historical Sprint 1 checkpoint — superseded by completed Phase 8 closeout
Date: 27 June 2026  
Scope: Technical foundations plus conditional Apply/Admin foundation

This is an implementation note, not an architecture document.

Current state: Sprint 1 through Sprint 5 are complete. Production GitHub OAuth, Apply storage, EmDash admin visibility, Telegram delivery, route migration, smoke tests, and deployment were verified later. Use `docs/se-ocean-program-closeout-2026.md` for current status; the tables below preserve the original checkpoint and must not be treated as current blockers.

Phase 8 is approved with conditions. Apply form backend, Telegram notification, backend submission visibility, and GitHub admin login foundation are allowed before broader page migration. Broader page migration must not begin until this foundation is working.

## Approved Gates

| Gate | Status | Evidence |
| --- | --- | --- |
| Phase 8 | Approved with conditions | `docs/se-ocean-development-execution-plan.md`; user-approved foundation-first instruction |
| Implementation backlog | Approved; Sprint 1 active | `docs/se-ocean-implementation-backlog.md` |
| Technical Decision Register | Sprint 1 decisions approved | `docs/se-ocean-technical-decision-register.md` |
| TDR-006 | Approved | Typed route registry in `src/lib/route-registry.ts`. |
| TDR-007 | Approved | Redirect registry in `src/lib/route-registry.ts`, consumed by `src/middleware.ts`. |
| TDR-008 | Approved | Quarantined route list recorded in `src/lib/route-registry.ts`. |
| TDR-009 | Approved | Native EmDash OAuth path approved with GitHub as initial admin login; admin identity uses `hello@paritsea.co`. |
| TDR-010 | Approved | D1 + EmDash collection storage path approved for Context Submissions; runtime self-healing remains compatibility fallback. |
| TDR-011 | Approved | Telegram-only launch notification path approved with database notification status; optional email remains deferred. |

## Sprint 1 Implementation Started

| Backlog task | Status | Notes |
| --- | --- | --- |
| S1-T01 Baseline architecture review gate | Complete for Sprint 1 start | Master Roadmap, Governance, TDR, Phase 8, and backlog reviewed. |
| S1-T02 Current repo baseline audit | In progress | Current stack confirmed: Astro 6, EmDash 0.4, Cloudflare adapter, D1, R2, Worker entrypoint, middleware redirects, static route/SEO sources. |
| S1-T03 Establish validation command baseline | Complete for current checkpoint | Seed validation, typecheck, and build pass. Smoke test is stale and fails on old homepage expectation. |
| S1-T04 Route inventory | In progress | Current routes include canonical pages, legacy `/services`, `/advisory`, `/en`, booking/payment, API, AI files, and Thai alternates. |
| S1-T05 Route registry implementation | Started | Added `src/lib/route-registry.ts` and moved canonical SEO source toward registry. |
| S1-T06 Redirect registry implementation | Started | Added shared redirect registry and connected middleware to `getRedirectTarget()`. |
| S1-T07 Architecture drift guardrails | In progress | Registry centralizes restricted legacy redirects; smoke test rewrite remains later Sprint 5 work. |
| S1-T08 Admin/auth capability verification | Foundation implemented locally | Native EmDash OAuth routes are available; setup-loop foundation creates/updates admin user `hello@paritsea.co` as role 50/admin when EmDash tables exist. Production GitHub OAuth secrets still need live verification. |
| S1-T09 Operational secrets and notification inventory | Foundation implemented locally | Required secret names are known; no secret values were recorded. Local Apply API stores submissions and records Telegram notification status. |
| Conditional Apply backend foundation | Implemented locally | `/api/inquiries` stores before notifying, writes to raw and EmDash tables, records failed notification state when Telegram secrets are absent, and returns a ref. |
| Conditional backend submission visibility | Implemented locally | `engagement_inquiries` is labeled `Context Submissions` in EmDash collection metadata and includes review/notification fields. |

## Files Changed in This Checkpoint

| File | Purpose |
| --- | --- |
| `src/lib/route-registry.ts` | New typed route, redirect, and quarantine registry. |
| `src/middleware.ts` | Uses shared redirect registry instead of local hardcoded redirect maps. |
| `src/lib/site.ts` | Uses canonical route registry as the source for `SEO_PAGES`. |
| `src/lib/admin-auth-foundation.ts` | Ensures EmDash setup completion and admin identity for GitHub OAuth email `hello@paritsea.co` when auth tables exist. |
| `src/lib/inquiry-service.ts` | Formalizes Context Submission raw and EmDash collection storage, notification status, and review fields. |
| `src/pages/api/inquiries.ts` | Stores Context Submissions before Telegram notification and records notification status without losing data. |
| `seed/seed.json` | Updates `engagement_inquiries` admin label and fields for Context Submissions. |
| `docs/admin-setup.md` | Documents GitHub-first admin login and Context Submission query path. |
| `docs/se-ocean-technical-decision-register.md` | TDR-006 through TDR-011 marked approved. |
| `docs/se-ocean-master-roadmap.md` | Build Mode and Sprint 1 status synchronized. |
| `docs/se-ocean-architecture-governance.md` | Implementation gate synchronized with Sprint 1 approval. |
| `docs/se-ocean-implementation-backlog.md` | Status updated to approved; Sprint 1 active. |

## Validation Baseline

| Check | Result | Notes |
| --- | --- | --- |
| `npx emdash seed seed/seed.json --validate` | Pass | Seed file is valid. |
| `npm run typecheck` | Pass | Astro check reports 0 errors, 0 warnings, 0 hints. |
| `npm run build` | Pass | Build completes; Vite chunk-size warning remains as a later performance concern. |
| Local `/api/inquiries` invalid POST | Pass | Empty body returns `{"error":"required_fields"}` with HTTP 400. |
| Local `/api/inquiries` valid POST | Pass | Returns HTTP 201 and an inquiry ref; record stored in D1 local state. |
| Local Context Submission DB query | Pass | EmDash table and raw fallback table contain the test ref; local notification status is `failed` because Telegram secrets are not configured locally. |
| Local admin foundation DB query | Pass | User `hello@paritsea.co` exists with role `50`, `email_verified=1`, `disabled=0`; `emdash:setup_complete` is `true`. |
| Cloudflare Telegram secrets | Pass | `TELEGRAM_BOT_TOKEN` and `TELEGRAM_CHAT_ID` are present and were refreshed without recording secret values. |
| Telegram direct delivery test | Pass | Bot sent a direct foundation test message to the resolved private chat id. |
| Cloudflare GitHub OAuth secrets | Blocked | `EMDASH_OAUTH_GITHUB_CLIENT_ID` and `EMDASH_OAUTH_GITHUB_CLIENT_SECRET` are not present in Cloudflare secrets. |
| `npm run test:smoke` | Fail | Current smoke test expects legacy homepage copy: `/` missing `"We work where systems,"`. This confirms Phase 8's smoke-test rewrite requirement. |

## Current Technical Notes

- `src/lib/route-registry.ts` is now the first implementation source of truth for canonical routes, redirects, and quarantined booking/payment routes.
- `src/lib/site.ts` still preserves the public `SEO_PAGES` API so existing sitemap, AI files, and layout logic continue to work.
- `src/middleware.ts` now calls registry functions for redirects while preserving sitemap interception and legacy Thai article redirect behavior.
- Booking/payment routes are not deleted in Sprint 1. They are quarantined through route registry state and later QA/SEO/noindex work.
- Admin/auth foundation now prepares the `hello@paritsea.co` admin identity for native EmDash GitHub OAuth and prevents the setup loop once EmDash auth tables exist.
- Apply storage and Telegram notification foundation now stores Context Submissions before notifying and records notification status in both raw and EmDash-visible tables.
- Local Telegram notification status is expected to be `failed` without local secrets; Cloudflare Telegram secrets have been refreshed and direct bot delivery is verified.
- Production GitHub login still requires `EMDASH_OAUTH_GITHUB_CLIENT_ID` and `EMDASH_OAUTH_GITHUB_CLIENT_SECRET`; these values are not present in Cloudflare secrets or local env.

## Next Sprint 1 Steps

1. Add production GitHub OAuth secrets and verify callback URL without recording secret values.
2. Verify production Apply submission end-to-end after deployment: storage, Telegram notification, and backend visibility.
3. Confirm backend visibility in `/_emdash/admin` after GitHub login.
4. Complete route inventory from current file tree into the registry/checklist.
5. Continue only within Sprint 1/foundation scope; do not begin broader page migration until this foundation is verified.
