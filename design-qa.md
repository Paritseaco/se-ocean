# Design QA

- Source visual truth: `docs/ux-audit-2026/reference-systems-atlas.png`
- Local verification target: `http://127.0.0.1:4321/`
- Completed: 21 June 2026
- Result: passed

## Coverage

Playwright rendered and captured 44 active public/private/error routes at each required condition:

- 1440x1024 desktop.
- 390x844 mobile.
- Effective 200% browser zoom, represented by a 720x512 CSS viewport from the 1440x1024 baseline.

Evidence:

- `docs/ux-audit-2026/03-desktop-qa-contact-sheet.jpg`
- `docs/ux-audit-2026/04-mobile-qa-contact-sheet.jpg`
- `docs/ux-audit-2026/05-zoom-200-qa-contact-sheet.jpg`

The route set covered English and Thai home, services, advisory, learning, method, work, insights, about, application, blog indexes, five Thai article details, private booking/application states, and the 404 page.

## Results

- All expected public routes returned 200 and the error page returned 404.
- No tested page produced horizontal document overflow at any required viewport.
- No unexpected browser console errors were recorded.
- English root routes and Thai `/th` routes retained the intended hierarchy, wrapping, gutters, and responsive collapse.
- Mobile navigation opened, exposed all primary links, and expanded the What We Solve disclosure without clipping.
- Empty application submission invoked native required-field validation and focused Name.
- A valid mocked application submission reached `/apply/thanks` with the returned reference.
- The below-fold founder image loaded and decoded after entering the viewport.
- Founding Programme terms remained readable at mobile and 200% zoom.

## Findings And Patches

- Corrected Blog/Insights language isolation: English stays at root and Thai lives below `/th`.
- Added canonical and hreflang handling for blog indexes and translated article pairs; untranslated Thai articles no longer claim a nonexistent English alternate.
- Added a 301 migration for the five legacy Thai `/blog/:slug` URLs.
- Fixed a dynamic article not-found regression found during QA so unknown slugs redirect to the 404 route instead of returning a blank 200.
- Moved CMS queries and `Astro.cache.set(cacheHint)` into route frontmatter where Astro applies them; verified `X-Astro-Cache: MISS` followed by `HIT`.
- Aligned application API validation with all required form fields and rejected invalid service interests.
- Added the full Founding Programme eligibility and participation conditions to System Clarity Review.

## Final Result

Production verification passed on `https://seocean.co.th` after deploying code commit `dc21addd` as Cloudflare Worker version `8fee27e3-74f2-4158-a156-68fe32c26d46`. The production pass covered nine representative routes at all three required viewport conditions, canonical/hreflang and sitemap output, legacy redirects, API validation, mobile navigation, and form required-field focus.

final result: passed
