# SE Ocean Phase 4 Closeout — Website Migration

Status: In progress

## Purpose

Close the website migration only when the public journey, CMS editing surface, and operational interfaces agree with the approved authority-led strategy. This is not a buyer-research gate and does not require client proof.

## Acceptance audit

| Area | Current state | Closeout check |
| --- | --- | --- |
| Recognition journey | Implemented: homepage, problem hub, eight problem patterns, naming tool, assessment, One-Problem Brief | Browser QA English/Thai, desktop/mobile |
| Commercial journey | Implemented: How We Work, Services, four depth pages, Apply | Verify copy, scope, price, boundaries, and stop/referral language |
| Founder-led authority | Implemented: Authority, synthetic Decision Gate, synthetic System Map, insights | Confirm every synthetic artifact stays labelled and no client proof is implied |
| Technology adoption | Implemented: landing page, Kit, Lab, browser-only workbook | Verify page hierarchy, no-storage promise, and inquiry routing |
| CMS editing | Implemented for core narrative/entry/service pages with code fallback | Admin QA: route/language records exist and publish without losing fallback |
| Public discoverability | Implemented: canonical, hreflang, sitemap, schema, `llms.txt`, `ai.txt`, knowledge registry, redirects | Run build + smoke + production route checks |
| Operational flows | Implemented: Apply, D1 storage, admin redirect, Telegram notification path | Verify safe inquiry contract locally and production route/admin availability |

## Remaining closeout work

1. Run browser QA on the primary Thai and English journey at desktop and mobile widths; fix only observed usability/accessibility failures.
2. Verify CMS records in Admin for every route listed in the editing guide, including a safe publish/revert check on a non-critical field.
3. Perform final production parity checks for the canonical public routes, redirects, machine-readable files, Apply route, and admin login redirect.
4. Record the results as passed, fixed, or deferred. A deferred item must name an owner and must not contradict an approved launch claim.

## Explicitly outside Phase 4 closeout

- Buyer interviews, paid Problem First Read pilots, testimonials, case studies, and client outcome evidence.
- Analytics provider selection and network event transport.
- Checkout/download automation for Technology Adoption Kit.

These are post-launch learning or commercial decisions. They are not prerequisites for founder-led launch readiness.

## Audit note: copy parity

CMS override copy is allowed to differ from the code fallback after founder review. Automated smoke checks therefore verify page purpose, interaction controls, boundaries, and route identity rather than requiring one transient sentence to be identical in local fallback and production CMS content.
