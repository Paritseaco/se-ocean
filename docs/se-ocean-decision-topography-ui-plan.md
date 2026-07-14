# SE Ocean Quiet Decision Topography UI/UX Plan

Status: Phase 7 verified locally
Date: 10 July 2026
Reference direction: `https://www.governance.ai/`

## 1. Design Thesis

SE Ocean should feel quiet, institutional, and readable, but not visually empty.

The new visual direction is **Quiet Decision Topography**: a restrained interface where typography, spacing, structured evidence, and a native visual field work together as one system.

This is not a decorative illustration layer. The visual language should make SE Ocean's work feel visible:

- decisions have terrain;
- organizations have hidden currents;
- repeated problems leave patterns;
- responsible intervention begins after the underlying structure becomes legible.

## 2. What To Borrow From The Reference

Governance.ai works because it uses visual design as atmosphere, not as a separate marketing graphic. Its dotted field, deep background, and sparse typography make the site feel composed while giving the first viewport a memorable identity.

SE Ocean should borrow the principle, not the literal visual:

- full-bleed integrated visual fields;
- calm institutional pacing;
- mission-first hero hierarchy;
- generous negative space;
- publication-like archives and evidence sections;
- restrained CTAs;
- fewer isolated cards.

## 3. SE Ocean Visual DNA

The visual system should combine three SE Ocean signals.

| Signal | Visual Translation | Use |
| --- | --- | --- |
| Ocean | depth, undercurrent, pressure, navigation | hero fields, major transitions, footer |
| Systems | nodes, flows, topology, tension | problem pages, work pages, diagrams |
| Decision judgment | uncertainty, shared reality, intervention path | CTAs, case studies, Apply flow |

Primary visual metaphor: **decision topography**.

Secondary variants:

- **Reality Field**: scattered points becoming legible patterns.
- **Operating Currents**: directed flow lines for work and implementation pages.
- **Structural Atlas**: map-like annotations, tables, and evidence markers.
- **Evidence Scan**: a real material or situation presented with restrained inspection markers so hidden risk becomes visible.
- **Evidence Plate**: a bounded editorial surface combining a real image, a short interpretation, and an explicit evidence boundary.

The supplied Case 01 references establish the preferred expression of these variants: off-white material surfaces, deep navy structure, vermillion decision markers, fine measurement lines, annotated evidence, and editorial rather than promotional composition. They are reference plates for a reusable system, not a template to paste across every page or a statement that the case defines the brand.

Evidence Plates must follow four rules:

1. Use a real image or a purpose-built infographic asset; do not simulate the asset with decorative CSS.
2. Keep the interpretive headline and evidence boundary as accessible HTML outside the image.
3. Use motion only to reveal the plate or clarify a sequence; never make the evidence theatrical.
4. Place the plate at a narrative turn where it reduces cognitive load, not simply where the page has empty space.

## 4. UX Principle Update

The existing UX architecture remains correct:

`Recognition -> Orientation -> Judgment -> Work fit -> Context submission`

The UI must now make this sequence feel less like a funnel and more like a reading environment. The visitor should feel that the site is helping them think, not pushing them through a conversion sequence.

## 5. Phase Plan

### Phase 1: Visual DNA Foundation

Goal: establish the new design language in a small, production-visible slice.

Scope:

- create this phase plan;
- add a reusable `DecisionTopography` visual primitive;
- apply it to the homepage hero;
- add design tokens for topography colors;
- keep page copy and IA mostly unchanged.

Acceptance criteria:

- homepage first viewport feels integrated rather than card/grid-driven;
- the visual field is part of the layout, not a separate image block;
- hero remains readable on desktop and mobile;
- no CMS schema changes;
- validation chain passes before commit/deploy.

Expected files:

- `docs/se-ocean-decision-topography-ui-plan.md`
- `src/components/visual/DecisionTopography.astro`
- `src/components/HomePage.astro`
- `src/styles/tokens.css`

### Phase 2: Homepage Editorial Recomposition

Goal: reduce landing-page density and make the homepage behave like an institutional orientation page.

Scope:

- simplify hero message;
- reduce repeated persuasion blocks;
- introduce a calm section rhythm: mission, patterns, work model, evidence, latest thinking, context;
- make CTA placement more restrained;
- preserve buyer-readable offer paths.

Acceptance criteria:

- homepage explains SE Ocean faster without flattening the idea;
- fewer isolated card grids;
- no service-catalog drift;
- English and Thai homepages remain aligned.

Implementation notes:

- hero copy now states the institutional mission more directly;
- repeated persuasion blocks have been collapsed into orientation, pattern recognition, philosophy, work model, evidence, and latest thinking sections;
- English and Thai homepages now pass article data into the homepage for a publication-style thinking block;
- work-format links remain visible, but the page presents them as responsible entry points rather than a service catalog.

### Phase 3: Global Navigation And Layout System

Goal: make the whole site feel less segmented and more like one coherent publication/practice.

Scope:

- simplify global nav;
- redesign dropdown behavior;
- tune footer information architecture;
- create shared layout primitives for page headers, archive lists, comparison tables, and evidence rows.

Acceptance criteria:

- first-time visitors can choose a path without needing insider terminology;
- high-intent buyers still find work formats, terms, and Apply quickly;
- mobile navigation remains scrollable and accessible.

Implementation notes:

- global navigation now groups the site into Start, Work, Evidence, and Trust/utility paths instead of a row of unrelated page links;
- dropdowns name the reader's job first, then expose problem patterns, work formats, case evidence, insights, and search;
- footer now mirrors the same IA as a quiet site map: Start, Work, Evidence;
- shared layout primitives have been added for `PageHero`, `ArchiveList`, `ComparisonTable`, and `EvidenceRows` so Phase 4 templates can share rhythm instead of rebuilding local card systems;
- Problems hub now uses the shared `PageHero` with integrated decision topography as the first canonical route-family adoption.

### Phase 4: Problems, Work, And Evidence Templates

Goal: apply Decision Topography across core journeys.

Scope:

- Problems: use Reality Field patterns;
- Work/Services: use Operating Currents and comparison tables;
- Case Studies: use Structural Atlas evidence markers;
- Insights: use publication archive density and filters.

Acceptance criteria:

- each route family has a related but distinct visual register;
- pages still prioritize recognition and judgment over selling;
- work pages keep concrete deliverables, boundaries, and fit logic.

Implementation notes:

- problem detail pages now use a low-opacity Reality Field behind the page hero, keeping recognition and decision risk as the first read;
- work format pages now use an `OperatingCurrents` visual primitive behind the hero to signal directed implementation paths without turning the page into a decorative illustration;
- Historical note — superseded 13 July 2026: the legacy case-study index route now presents **Practice Evidence**, separating founder practice contexts, method artifacts, and evidence boundaries. It must not use a “proof sequence” that makes pre-SE Ocean contexts appear to be client work.
- insights index now uses the shared `PageHero` and `ArchiveList` primitives for a publication-style archive rhythm;
- commercial details, boundaries, pricing signals, Apply paths, and existing CMS content remain unchanged.

### Phase 5: Apply Flow And Conversion Quieting

Goal: make context submission feel like responsible fit review, not checkout.

Scope:

- visually simplify Apply;
- improve trust/confidentiality framing;
- clarify review sequence;
- keep form short.

Acceptance criteria:

- user understands they are sharing context, not buying instantly;
- validation, storage, notifications, and admin visibility remain intact;
- Thai and English microcopy remain aligned.

Implementation notes:

- Apply now uses the shared `PageHero` and frames the page as context submission / fit review rather than a conversion endpoint;
- the left rail explains review sequence, fit/scope/boundary checks, and enough-context prompts;
- the form intro tells visitors they can choose "Not sure" and that the decision at risk matters more than selecting a service name;
- field names, submit endpoint, payload shape, hidden language/timezone fields, and success redirect remain unchanged.

### Phase 6: Production QA And Design Hardening

Goal: finish the redesign as a stable production system.

Scope:

- desktop/mobile/200% zoom QA;
- no horizontal overflow;
- reduced-motion review;
- contrast and focus-state review;
- production route QA after deploy;
- update implementation notes with final decisions.

Acceptance criteria:

- seed validation, typecheck, build, smoke tests pass;
- production homepage and affected routes return expected content;
- visual QA evidence is captured;
- no private/admin/booking routes become indexed.

QA notes:

- release gate passed across the redesign train: seed validation, typecheck, build, and smoke tests;
- production route QA passed for homepage, Problems, problem detail, How We Work, work format detail, Case Studies, Insights, Apply, Thai homepage, Thai Problems, and Thai Apply;
- headless Chrome QA checked 16 route/viewport combinations at 1440px desktop and 390px mobile with zero horizontal overflow;
- captured visual QA screenshots at `/tmp/seocean-phase6-home-desktop.png`, `/tmp/seocean-phase6-case-studies-desktop.png`, `/tmp/seocean-phase6-problems-mobile.png`, and `/tmp/seocean-phase6-apply-mobile.png`;
- production admin still redirects to login and private/admin paths remain outside public route checks;
- remaining non-blocking item: Vite still reports the existing chunk-size advisory during build/deploy, but it does not fail typecheck, build, smoke, or deployment.

### Phase 7: Page-Level Mood And Thai Alignment

Goal: make the redesign visible beyond the homepage and correct the gap where many route families still felt like the old site with a new header.

Why this phase exists:

- Phase 1-6 established the direction but were too conservative at the page-template level;
- the homepage visual field exposed a real scoped-CSS bug where the child SVG class was not being positioned by parent scoped styles, pushing first-viewport content too low;
- core pages such as Problems, Work, Case Studies, Insights, About, Terms, FAQ, Search, Blog, Method, and Concept routes needed stronger mood-and-tone parity;
- Thai routes need Thai-first UX wording, not direct structural mirroring from English.

Scope:

- fix child-component visual fields with `:global(...)` selectors where `DecisionTopography` and `OperatingCurrents` receive class names from parents;
- convert high-traffic page heroes to the integrated dark visual field where appropriate;
- replace isolated card-grid surfaces with atlas rows, archive notes, evidence rows, and structural lists;
- rewrite Thai navigation, footer, and selected page copy so it reads naturally while preserving the same meaning and boundaries;
- keep CMS schema, form payloads, Apply submission behavior, and business architecture unchanged.
- migrate page-level color decisions to the shared Evidence & Ocean tokens so high-traffic pages no longer create isolated black, green, cyan, or cream moods;
- use the shared `SectionHeader` and `NextDecision` patterns to carry the readable chapter rhythm beyond the Case 01 detail page.

Acceptance criteria:

- homepage first viewport no longer has content pushed below the fold by the topography SVG;
- non-home route families visibly share the Quiet Decision Topography mood and tone;
- Thai pages feel intentionally written for Thai readers while preserving facts, prices, exclusions, and decision logic;
- tests, smoke, visual QA, production checks, commit, and deploy pass before the phase is considered complete.

Implementation notes:

- fixed scoped CSS selectors for child visual components by using `:global(...)` on parent-owned classes passed into `DecisionTopography` and `OperatingCurrents`;
- moved Problems, Concept pages, Case Studies, Insights, Blog, About, Commercial Terms, FAQ, Search, problem detail, and work format detail toward integrated dark hero fields or atlas/archive structures;
- replaced several rigid card-grid surfaces with row-based problem atlases, structural proof rows, archive notes, and stronger page-level rhythm;
- updated Thai navigation/footer language and selected Thai page copy so the page reads as Thai-first UX;
- corrected the Thai evidence headline to: `งานของเราคือช่วยให้คนตัดสินใจได้ดีขึ้น ไม่ใช่การเป็นผู้ตัดสินใจแทน`;
- added Thai responsive safety around heading wrapping and work-format commercial panels.

Local QA notes:

- `git diff --check` passed;
- `npx emdash seed seed/seed.json --validate` passed;
- `npm run typecheck` passed with 0 errors, 0 warnings, 0 hints;
- `npm run build` passed with the existing non-blocking Vite chunk-size advisory;
- `npm run test:smoke` passed: 42 pages/files, 1 knowledge registry, 9 redirects, 1 admin redirect, 4 API contracts;
- local preview route checks returned 200 for the Phase 7 route set across English and Thai;
- screenshot checks were captured for homepage, Problems, How We Work, work format detail, problem detail, Case Studies, About, and Thai mobile work-format surfaces.

## 6. Release Rule Per Phase

Each phase should end with:

1. `git status --short`
2. `git diff --check`
3. `npx emdash seed seed/seed.json --validate` when CMS content, schema, admin, or seeded routes are touched
4. `npm run typecheck`
5. `npm run build`
6. `npm run test:smoke`
7. commit if the tree has changes and tests pass
8. deploy only after tests pass
9. production route QA

For this repo, `npm run test:smoke` depends on built output through `astro preview`, so it must run after `npm run build`.

## 7. New Session Prompt

Use this prompt to continue from any later session:

```text
Continue the SE Ocean Quiet Decision Topography redesign in /Users/paritr/Desktop/SE-OCEAN.

Read AGENTS.md and docs/se-ocean-decision-topography-ui-plan.md first.
Current design direction: Quiet Decision Topography, inspired by governance.ai's integrated visual atmosphere but with SE Ocean DNA: ocean depth, systems topology, and decision judgment.

Continue with the next unfinished phase only. Keep changes scoped. Do not rewrite business architecture. Preserve English root and Thai /th. Keep buyer-readable service language concrete. Run the repo release gate before commit/deploy: git diff --check, seed validate when relevant, npm run typecheck, npm run build, npm run test:smoke. Commit at the end of the phase only if tests pass, then deploy and verify production routes.
```
