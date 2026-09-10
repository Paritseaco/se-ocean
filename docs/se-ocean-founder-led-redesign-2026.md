# Founder-led company redesign — 2026-09-09

The active commercial identity now begins with recurring organisational problems rather than the Decision Bottleneck Review campaign. Homepage, Services, How We Work, Founder, Cases / Thinking and Contact share the `Company*` components and `src/styles/company.css`. Offer scope and principles are centralised in `src/data/company-positioning.ts`. All have natural English and Thai surfaces.

New offers: Structural Diagnostic Sprint (usual entry), AI Workflow Opportunity Scan and Structural Crisis / Chaos Room. Fees, timing and specific scope are agreed in writing; no standard figures were invented. The capability system is Diagnose, Redesign, Build, Monitor, Intervene. Existing narrower formats remain at their established URLs and retain their own commercial terms.

Content ownership: new company pages are source-owned; EmDash still owns cases, articles and existing managed pages. Existing CMS content was not overwritten or deleted. The old TractionHomePage source, including previous uncommitted changes, remains intact. A reusable `CaseStudyRecord` component adds the eight-question reading model to existing detailed cases. The editorial template is `docs/templates/structural-case-study.md`.

Founder identity: Parit Ritchai is a woman. Use she/her for third-person English; use ปาริศ or ฉัน in Thai. This identity correction was provided directly by the Founder in the task. The actual existing photograph is used. Public source links support inspectable reasoning without invented credentials, client counts or outcome claims.

Measurement: `JourneyAnalytics` sends a limited first-party vocabulary to `/api/journey-events`; successful enquiries are recorded server-side. See `docs/se-ocean-journey-measurement.md`. Revenue OS remains separate, with an enquiry-reference handoff contract and no new cross-database sync.

URL policy: preserve existing routes and redirects. `/apply` renders the shared form with `/start` as canonical; language alternates also point to canonical start pages. New offer and founder/thinking routes are registered in the sitemap, internal search and machine-readable knowledge surfaces.

Validation and audit deliverables are saved in the originating task's outputs directory. Initial implementation was verified locally. The Founder subsequently authorised commit and production deployment on 2026-09-10; release evidence is recorded in the originating task’s outputs.
