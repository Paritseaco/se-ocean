# SE Ocean UX Audit 2026

Status: corrective audit implemented and verified in browser on 21 June 2026

Visual reference: `reference-systems-atlas.png`

Supplied implementation evidence:

- `01-home-before.png`
- `02-about-before.png`

## Corrective Audit, 20 June 2026

### Step 1: Global Navigation - Needs correction

The 13px navigation text was too small relative to the logo and CTA. The 1408px content container also allowed the navigation and page content to spread too far on laptop viewports.

Correction: navigation text is now 15px, controls have larger hit areas, the content maximum is 1184px, and the mobile navigation breakpoint moves from 900px to 1050px.

### Step 2: Homepage First Viewport - Needs correction

The headline occupied too many lines in a narrow left column while the system diagram used the majority of the horizontal space. The result read as a compressed presentation board rather than a balanced website.

Correction: the headline is 50px with natural wrapping, the columns are closer to equal, the outer container is narrower, and the page stacks earlier. Situation navigation now begins on a full-width heading row rather than using a narrow vertical label column.

### Step 3: About First Viewport - Critical imbalance

`align-items: end` anchored the founder thesis to the bottom of a tall 4:5 image, creating a large empty field above the headline. The 66px headline and oversized image then competed for attention.

Correction: the hero is vertically centred, the image is capped at 416px wide, the headline is 50px with natural wrapping, and the layout stacks at 900px. The original photograph remains unchanged.

### Step 4: Service And Advisory Discovery - Needs correction

Services Hub and Practice detail templates used 70px-plus hero headings and retained two-column grids too far into laptop widths.

Correction: active service and advisory hero headings are capped at 52px, supporting copy at approximately 17px, and detail/meta grids stack at 900px.

### Step 5: Learning, Method, Work, And Insights - Needs correction

These templates inherited the oversized hero pattern and used long horizontal rows with insufficient intermediate breakpoints.

Correction: the same 52px hero ceiling and 1184px content model now apply. Multi-column principles, offers, evidence, and work rows collapse between 850px and 900px.

### Step 6: Application Form - Generally sound, scale inconsistent

The simplified information architecture was appropriate, but the 66px page heading and 13px labels created an avoidable scale mismatch.

Correction: the heading is 52px with natural wrapping instead of a forced line break, labels are approximately 14px, controls are at least 50px high, and the form/expectation columns stack at 900px.

### Step 7: Mobile Navigation And Private States - Needs correction

The mobile page gutter was only 12px, the expanded navigation could exceed a short viewport without scrolling, and confirmation states retained 64-69px headings from the previous visual system.

Correction: mobile gutters are now 16px, section spacing is reduced at phone widths, the navigation panel scrolls within the available viewport, interactive controls have visible keyboard focus, and private confirmation headings use the same restrained scale as public pages.

## Accessibility Risks

- Improved: navigation, form labels, service prices, situation descriptions, and footer links no longer rely on 13px text.
- Improved: earlier responsive collapse reduces text compression and horizontal scanning.
- Verified: mobile navigation disclosure, native form validation focus, zoom at 200%, mobile text wrapping, and document overflow across the active route set.
- Residual risk: a full assistive-technology screen-reader audit was outside this visual QA pass.

## Direction

The selected direction is Systems Atlas: quiet institutional, systems-led, bilingual, and global. The interface uses mineral white, graphite, muted teal, and signal orange with sans-first typography. System maps and structured pathways carry the visual evidence.

## Journey Architecture

The primary navigation begins with client situations:

1. Recurring operational friction.
2. Workflow, operating-model, or dashboard redesign.
3. Governed AI adoption.
4. Search and discovery architecture.
5. Founder decisions and role transitions.
6. Team capability building.

Each route leads to the most plausible service while Services, Work, Insights, About, and the language switch remain directly accessible.

## First Contact

The public form requires only name, email, country, a situation category, and one contextual narrative. Organization, role, team size, and timeline are optional. Timezone is detected in the browser. Deeper qualification and budget discussion happen after human review.

## Founder Image

`src/assets/founder/parit-ritchai-original.jpg` is an unchanged copy of the supplied original. The UI uses responsive image optimization and display-only crops: 4:5 on About and 1:1 on the homepage. No colour treatment, facial editing, or background replacement is applied.

## Search Architecture

- English remains the root language; Thai uses `/th`.
- Canonical and reciprocal page-level hreflang are present.
- The sitemap includes reciprocal English/Thai/x-default annotations.
- CMS articles are language-filtered and included dynamically with content-derived last modification dates.
- English Blog/Insights live at root; Thai Blog/Insights and the five existing Thai articles live under `/th`.
- Article hreflang is reciprocal only when a translated article slug exists; untranslated Thai articles do not advertise a nonexistent English page.
- Booking, payment, confirmation, and thank-you routes remain noindex.

## Verification, 21 June 2026

- Playwright captured 44 routes at 1440x1024, 390x844, and effective 200% zoom. Contact sheets are stored as `03-desktop-qa-contact-sheet.jpg`, `04-mobile-qa-contact-sheet.jpg`, and `05-zoom-200-qa-contact-sheet.jpg`.
- All tested layouts had zero horizontal document overflow and no unexpected console errors.
- Mobile navigation, What We Solve disclosure, native required-field validation, mocked successful application submission, lazy founder-image loading, and private/error states passed.
- Typecheck, production build, seed validation, and the expanded smoke suite passed.
- CMS route caching was verified locally with `X-Astro-Cache: MISS` followed by `HIT` on both language indexes and article detail.
- Production verification passed on `https://seocean.co.th` for code commit `dc21addd`, deployed as Cloudflare Worker version `8fee27e3-74f2-4158-a156-68fe32c26d46`.
- Production returned 200 for the English/Thai Blog and Insights routes, Thai article detail, System Clarity Review, application page, and sitemap; legacy Thai article URLs returned 301 to `/th/blog/:slug`.
- Production canonical tags are singular and correct, hreflang/sitemap output matches the language model, Founding Programme terms render, and invalid application interests return 400.
- A production browser pass across nine representative routes at desktop, mobile, and effective 200% zoom reported zero horizontal overflow and no console errors; mobile navigation and form required-field focus also passed.
