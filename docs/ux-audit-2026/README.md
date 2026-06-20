# SE Ocean UX Audit 2026

Status: corrective audit implemented; post-fix browser screenshots pending because browser targets are blocked in this session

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
- Still requires browser verification: keyboard focus order, dropdown disclosure behaviour, zoom at 200%, and actual mobile text wrapping. Source-level focus states and overflow containment are implemented.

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
- CMS articles are included dynamically with content-derived last modification dates.
- Booking, payment, confirmation, and thank-you routes remain noindex.

## Verification Limitation

The in-app browser security policy rejected both the deployed Worker URL and the local URL during this run. The preview smoke test was also prevented from opening Cloudflare's inspector port `9229`. Build, type, seed-schema, source, and diff checks passed, but desktop/mobile screenshot comparison and interaction capture require a browser session that permits the local target.
