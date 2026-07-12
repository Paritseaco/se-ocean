# SE Ocean Development Architecture Specification

Status: Phase 7 approved for Phase 8  
Date: 27 June 2026  
Depends on: Business Architecture, Product Architecture, Information Architecture, UX Architecture, Communication Architecture, Experience Design System, Design Validation & Readiness Review  
Primary purpose: Translate the approved architecture into a technical architecture for the existing EmDash/Astro/Cloudflare implementation

This phase does not implement the website.

It does not write production code, redesign UI, write final page copy, or create a launch plan.

It defines the technical architecture required before Phase 8: Implementation.

Central principle:

> SE Ocean exists to improve organizational judgment before organizations commit to significant change.

## 1. Phase 7 Governance

### 1.1 Required upstream documents

Phase 7 reviewed the approved source-of-truth documents:

| Source | Path | Role in Phase 7 |
| --- | --- | --- |
| Master Roadmap | `docs/se-ocean-master-roadmap.md` | Governance, ADRs, naming authority, dependencies. |
| Business Architecture | `docs/se-ocean-business-architecture.md` | Central principle, core philosophy, boundaries, strategic advantage. |
| Product Architecture | `docs/se-ocean-product-architecture.md` | Commercial portfolio, gateway, core/specialist/advisory models, pricing visibility. |
| Information Architecture | `docs/se-ocean-information-architecture.md` | Sitemap, routes, SEO architecture, customer decision journey, information governance. |
| UX Architecture | `docs/se-ocean-ux-architecture.md` | Psychological page behavior, CTA strategy, page blueprints, UX components. |
| Communication Architecture | `docs/se-ocean-copywriting-system.md` | Language, conversation, commercial language, form and follow-up behavior. |
| Experience Design System | `docs/se-ocean-experience-design-system.md` | Design tokens, components, interaction, microcopy, templates, responsive system. |
| Design Validation & Readiness Review | `docs/se-ocean-design-validation-readiness-review.md` | Readiness gate, implementation risks, Phase 7 audit requirements. |

### 1.2 Technical decision rule

Every technical proposal in this document must either:

1. trace directly to an approved architecture source; or
2. be recorded as an ADR in `docs/se-ocean-master-roadmap.md`.

New ADRs recorded before this document:

| ADR | Decision | Why it was required |
| --- | --- | --- |
| ADR-010 | Use existing EmDash/Astro/Cloudflare stack as the technical substrate. | This is a technical platform decision that is not itself a business or UX principle. |
| ADR-011 | Make structured EmDash content the long-term source of truth. | This is a technical content-governance decision required for scalability. |

### 1.3 Current-state verification

Commands run during Phase 7 audit:

| Command | Result | Interpretation |
| --- | --- | --- |
| `npx emdash seed seed/seed.json --validate` | Pass | Current seed file is syntactically valid. |
| `npm run typecheck` | Pass, 0 errors | Current Astro/TypeScript baseline type-checks. |

Important limitation:

These checks do not prove that the current implementation matches the approved architecture. They only prove the current codebase is not failing basic seed and type validation.

## 2. Current Technical Implementation Audit

### 2.1 Platform audit

Current platform:

| Layer | Current implementation | Assessment |
| --- | --- | --- |
| Framework | Astro 6 with server output | Compatible with approved server-rendered EmDash architecture. |
| CMS | EmDash CMS | Correct substrate for admin-managed content and inquiry visibility. |
| Deployment | Cloudflare Workers | Compatible with current config and approved global bilingual site. |
| Database | Cloudflare D1 via EmDash + custom tables | Correct direction; needs content model governance. |
| Media storage | Cloudflare R2 via EmDash | Correct direction for CMS media. |
| React | Installed through Astro integration | Acceptable for isolated interactive components, but should not drive full pages. |
| Route cache | Astro experimental memory cache | Present; CMS query pages use `Astro.cache.set` in article routes. |

Architecture source:

- ADR-010: existing EmDash/Astro/Cloudflare stack.
- Information Architecture: server-rendered canonical pages and bilingual routes.
- Experience Design System: performance, restraint, accessibility, progressive disclosure.

### 2.2 Route audit

Current route state:

| Route family | Current state | Phase 7 assessment |
| --- | --- | --- |
| `/` and `/th` | Canonical bilingual home routes exist. | Keep. |
| `/problems` and `/th/problems` | Canonical problem hub routes exist. | Keep and move content model toward CMS-backed pattern data. |
| `/problems/[slug]` and Thai equivalent | Canonical problem detail routes exist. | Keep. |
| `/how-we-think` and `/how-we-work` | Canonical routes exist. | Keep. |
| `/work-with-us/[slug]` and Thai equivalent | Canonical work-format routes exist. | Keep. |
| `/case-studies`, `/insights`, `/about`, `/faq`, `/apply` | Canonical routes exist. | Keep. |
| `/commercial-terms` and Thai equivalent | Supporting commercial route exists. | Keep and confirm scope before final copy. |
| `/services/*`, `/advisory/*`, `/method`, `/work`, `/diagnosis`, `/automation`, `/performance`, `/transformation`, `/en/*` | Legacy routes and redirects coexist. | Must be normalized during implementation. |
| `/booking/*` | Legacy/private booking flow exists. | Should be quarantined or redesigned only if approved as part of commercial flow. |

Architecture source:

- Information Architecture: route architecture, redirect strategy, search-first architecture.
- Product Architecture: prevent service catalog drift.
- Phase 6.5: existing route/content audit required before Phase 7 completion.

### 2.3 Component audit

Current component groups:

| Group | Current files | Assessment |
| --- | --- | --- |
| Layout | `src/layouts/Base.astro` | Strong baseline for bilingual SEO, nav, footer, structured data; should be split into smaller architecture components during implementation. |
| Canonical page components | `HomePage`, `ProblemsHub`, `DecisionArchitecturePage`, `ApplyPage`, `CommercialTermsPage`, `InsightsPage`, `AboutPage` | Good direction, but content and components are still tightly coupled. |
| Legacy service components | `PracticePage`, `ServicePage`, `ServicesHub`, `MethodPage`, `WorkPage` | Migration risk. Some names and content conflict with approved architecture. |
| Design primitives | `CtaSection`, `SignalCard`, `StepCard`, `ProcessSteps`, `ProblemMap`, diagrams | Useful but should be rationalized into Phase 6 component primitives. |
| Content blocks | `components/blocks/*` | Could support CMS block rendering, but must be governed to avoid generic marketing blocks. |
| Booking/payment components | `BookingForm`, `BookingPage`, `SlipUploadForm`, etc. | Commercially sensitive. Needs separate Phase 7 quarantine decision before Phase 8. |

Architecture source:

- Experience Design System: component library and page template system.
- UX Architecture: reusable components such as Decision Gate, Boundary Box, Related Problems, Next Decision, Context Submission.
- Product Architecture: commercial portfolio and stopping points.

### 2.4 Content and CMS audit

Current `seed/seed.json` collections:

| Collection | Current role | Assessment |
| --- | --- | --- |
| `pages` | Generic page fragments for a previous model. | Insufficient for full approved architecture. |
| `signals` | Pain point cards. | Could evolve into problem signals / decision gate support. |
| `deliverables` | Old deliverable model. | Risk of service-catalog drift. Use carefully or retire. |
| `personas` | Who we work with. | Lower priority; not central to approved decision journey. |
| `process_steps` | Process content. | Could support How We Work but should not lead the site. |
| `faqs` | FAQ entries. | Keep; needs grouping and page/context metadata. |
| `articles` | CMS-backed articles plus static fallback. | Keep; expand for insights architecture. |
| `engagement_inquiries` | Apply form submissions. | Keep; rename/admin labels later to Context Submissions if approved. |
| `bookings` | Private booking/payment flow. | Quarantine until Product Architecture confirms whether booking remains relevant. |

Current static sources:

- `src/data/decision-architecture.ts` holds problem pages, work formats, standalone concept pages.
- `src/data/practices.ts` holds legacy/current work-format data with duplicate `founder-advisory`.
- `src/data/services.ts` holds older service architecture.
- `src/data/articles.ts` holds static Thai-first article data.

Assessment:

The current content architecture is in transition. It contains the approved direction but also legacy content models.

Architecture source:

- ADR-011: structured content as long-term source of truth.
- Information Architecture: content hierarchy, SEO architecture, information governance.
- Phase 6.5: scalability and implementation readiness findings.

### 2.5 Form, notification, and backend visibility audit

Current Apply flow:

| Area | Current implementation | Assessment |
| --- | --- | --- |
| Form UI | `ApplyPage.astro` submits context to `/api/inquiries`. | Aligned with Communication Architecture. |
| Validation | Required fields, email format, allowed interests, max length caps. | Good baseline; allowed interest values need alignment with approved portfolio names. |
| Storage | Inserts into custom `engagement_inquiries` and EmDash `ec_engagement_inquiries`. | Correct direction for backend visibility. |
| Admin schema self-healing | `ensureInquiryStorage` inserts collection and fields. | Useful but should move toward seed/migration governance where possible. |
| Notification | Telegram notification if `TELEGRAM_BOT_TOKEN` and `TELEGRAM_CHAT_ID` exist. | Good baseline; env setup and failure visibility required. |
| Email notification | Not currently selected as a provider. | Future decision required before implementation if email notification is required. |

Architecture source:

- Communication Architecture: Context Submission and Conversation Architecture.
- UX Architecture: Apply / Start a Conversation page blueprint.
- Phase 6.5: Apply form storage, admin visibility, notification, privacy, follow-up workflow are Must Fix Before Implementation.

### 2.6 Admin authentication audit

Current known state:

- EmDash admin exists at `/_emdash/admin`.
- User previously reported backend login friction and requested Gmail or GitHub login.
- No Phase 7 implementation code has been written to change authentication.

Development Architecture position:

Do not custom-build admin OAuth until EmDash authentication capabilities are audited.

If Gmail/GitHub login requires a plugin, external provider, or custom auth extension, it must be recorded as a new ADR before implementation.

Architecture source:

- Phase 6.5: backend login/admin access issue is a Must Fix Before Implementation.
- Communication Architecture: backend inquiry review must protect trust and expectations.

### 2.7 SEO and redirect audit

Current implementation:

| Area | Current state | Assessment |
| --- | --- | --- |
| Canonical/meta | `Base.astro` computes canonical URL, language alternates, robots meta, OG basics. | Strong baseline. |
| Structured data | Organization + WebPage graph in `Base.astro`; service pages sometimes define Service schema. | Needs template-specific governance. |
| Sitemap | Custom middleware intercepts `/sitemap.xml`; `SEO_PAGES` static registry in `site.ts`. | Works as baseline but should derive from canonical route/content registry later. |
| Redirects | Middleware and `public/_redirects` both define legacy redirects. | Useful but duplicate source risk. |
| Legacy `/en` | Redirected to English root. | Aligned with English root + Thai `/th`. |
| Blog language | English and Thai blog routes exist with CMS/static hybrid. | Needs content governance and hreflang pairing rules. |

Architecture source:

- Information Architecture: canonical URLs, redirect strategy, hreflang strategy, SEO architecture.
- Phase 6.5: SEO and content readiness.

### 2.8 Deployment and environment audit

Current deployment files:

| File | Role | Assessment |
| --- | --- | --- |
| `astro.config.mjs` | Cloudflare adapter, EmDash D1/R2, site URL, cache, build-time sitemap date. | Good baseline. |
| `wrangler.jsonc` | Worker entry, D1 binding, R2 binding, worker loader. | Needs binding audit for SESSION KV and Cloudflare Images if required. |
| `src/worker.ts` | Redirects workers.dev/www to canonical domain, exports PluginBridge. | Good baseline. |
| `scripts/smoke-test.mjs` | Preview smoke test. | Currently appears stale relative to new redirects and approved IA. Must be rewritten before Phase 8 verification. |

Observed during typecheck:

- Astro/Cloudflare reports sessions using `SESSION` KV.
- Astro/Cloudflare reports image processing using `IMAGES` binding.
- `wrangler.jsonc` does not visibly define `SESSION` KV or `IMAGES`.

Assessment:

This is a deployment readiness risk that Phase 7 must resolve before implementation.

Architecture source:

- Phase 6.5: technical risks and implementation readiness.
- Experience Design System: performance and image handling.

## 3. Development Architecture Principles

| Principle | Technical implication | Architecture source |
| --- | --- | --- |
| Server-render decision pages. | Keep canonical content pages Astro server-rendered; avoid client-side app routing. | Information Architecture; ADR-010; EmDash site rules. |
| Content must support visitor judgment. | Model content by page purpose, decision state, maturity level, and next decision. | Business Architecture; IA; UX Architecture. |
| Pages are not service catalog entries. | Work pages are templates with decision state, boundaries, prerequisites, outcomes, stopping points. | Product Architecture; UX Architecture; Phase 6.5. |
| Philosophy precedes methodology. | Technical templates must allow page ordering that separates concept, method, and commercial sections. | Business Architecture; Communication Architecture. |
| Commercial clarity without pressure. | Pricing visibility, boundaries, and standalone rules should be structured fields, not buried prose. | Product Architecture; Communication Architecture. |
| Trust through restraint. | Minimize motion, JavaScript, tracking, and conversion pressure. | Experience Design System. |
| Every page can be a search entry. | Templates must include location, relevance, next page, and contact threshold. | Information Architecture. |
| Bilingual architecture is first-class. | English root and Thai `/th` require canonical pairing, hreflang, metadata, and localized names. | Information Architecture; Communication Architecture. |
| Backend visibility is part of trust. | Apply submissions must be visible in admin and notify the owner reliably. | Communication Architecture; Phase 6.5. |
| Technical architecture must be governable. | Route registry, content schema, metadata, redirects, and components need one source of truth. | Master Roadmap; ADR-011. |

## 4. Folder Architecture

### 4.1 Current folder concerns

Current structure mixes:

- canonical decision-first pages;
- legacy service pages;
- booking/payment pages;
- static strategic data;
- CMS content;
- visual components;
- page templates;
- legacy components.

This makes Phase 8 implementation risky because it is easy to accidentally update a legacy page instead of a canonical page.

### 4.2 Proposed folder architecture

Recommended target structure:

```text
src/
  components/
    layout/
      SiteHeader.astro
      SiteFooter.astro
      LanguageSwitch.astro
      Breadcrumbs.astro
    primitives/
      Button.astro
      Card.astro
      SectionHeader.astro
      BoundaryNote.astro
      PricingVisibility.astro
      RelatedLinks.astro
    decision/
      DecisionGate.astro
      RealityCheck.astro
      HiddenPattern.astro
      NextDecision.astro
      JourneyTimeline.astro
      DecisionTimeline.astro
    commercial/
      WorkFormatSummary.astro
      PortfolioLayerMap.astro
      CommercialCard.astro
      StopPoint.astro
      ContextSubmission.astro
    content/
      InsightCard.astro
      CaseStudyPattern.astro
      FAQBlock.astro
      PortableContent.astro
    templates/
      HomeTemplate.astro
      ProblemsHubTemplate.astro
      ProblemTemplate.astro
      ConceptTemplate.astro
      WorkFormatTemplate.astro
      CaseStudyTemplate.astro
      InsightTemplate.astro
      ApplyTemplate.astro
  content-model/
    routes.ts
    seo.ts
    redirects.ts
    schema.ts
    localization.ts
  data/
    migration-static/
      decision-architecture.ts
      articles.ts
      legacy-services.ts
  lib/
    cms.ts
    inquiry-service.ts
    notifications.ts
    analytics.ts
    structured-data.ts
    sitemap-response.ts
```

Architecture source:

- Experience Design System: component library and page templates.
- UX Architecture: reusable UX components.
- ADR-011: structured content as long-term source of truth.

### 4.3 Folder governance

| Rule | Architecture source |
| --- | --- |
| `components/templates` may compose primitives, decision components, and commercial components. | Experience Design System. |
| `components/primitives` must remain content-agnostic and accessible. | Experience Design System. |
| `components/decision` must support visitor judgment, not decorative storytelling. | UX Architecture. |
| `components/commercial` must show boundaries, pricing visibility, entry rules, and stop points. | Product Architecture; Communication Architecture. |
| Legacy pages may remain only as redirect shells during migration. | Information Architecture. |
| Static data may remain only under a migration namespace until CMS migration is complete. | ADR-011. |

## 5. Component Architecture

### 5.1 Component hierarchy

Recommended component hierarchy:

```text
Layout
  Page Template
    Section
      UX Component
        Primitive
```

Example:

```text
BaseLayout
  WorkFormatTemplate
    DecisionStateHero
    BoundarySection
    PricingVisibilitySection
    StopPointSection
    RelatedDecisionSection
      Card
      Button
```

Architecture source:

- Experience Design System: component library and page template system.
- UX Architecture: page blueprints and CTA strategy.

### 5.2 Required technical components

| Component | Technical role | Architecture source |
| --- | --- | --- |
| `DecisionGate` | Reusable pause-before-action component. | Business Architecture; UX Architecture; Experience Design System. |
| `RealityCheck` | Separates visible symptom from underlying condition. | UX Architecture. |
| `BoundaryNote` | Renders what SE Ocean does not own or promise. | Product Architecture; Communication Architecture. |
| `PricingVisibility` | Renders public fixed fee, starting price, private range, proposal-only, invitation-only. | Product Architecture. |
| `StopPoint` | Shows that ending after one engagement can be success. | Product Architecture; Commercial UX. |
| `ContextSubmission` | Apply form and confirmation state. | Communication Architecture. |
| `RelatedProblems` | Lateral exploration across problem patterns. | IA; UX Architecture. |
| `NextDecision` | Ends content with decision clarity, not only CTA. | UX Architecture. |
| `CaseStudyPattern` | Evidence centered on decision risk and judgment improved. | UX Architecture; Communication Architecture. |
| `FAQBlock` | Resolves friction without derailing narrative. | UX Architecture; Experience Design System. |

### 5.3 Component implementation rules

| Rule | Rationale | Architecture source |
| --- | --- | --- |
| Components must accept structured data, not long untyped prose blobs. | Enables governance and future scaling. | ADR-011; Information Governance. |
| Components must be accessible without JavaScript where possible. | Trust through restraint and mobile/responsive reliability. | Experience Design System. |
| Interactive components must have keyboard and screen reader behavior defined. | Accessibility implementation readiness. | Phase 6.5. |
| Components should expose boundary and decision state fields explicitly. | Prevents catalog drift. | Product Architecture; UX Architecture. |
| Components should not encode final copy in reusable logic. | Copy belongs to Communication Architecture/page content. | Communication Architecture. |

## 6. Content Model & CMS Structure

### 6.1 Content modeling strategy

Long-term source of truth:

> EmDash structured content should hold canonical page-family data. Static TypeScript data may remain as a migration bridge.

Architecture source:

- ADR-011.
- Information Architecture: content hierarchy and governance.
- Phase 6.5: scalability review.

### 6.2 Recommended collections

| Collection | Purpose | Key fields | Architecture source |
| --- | --- | --- | --- |
| `pages` | Generic managed pages and legal/supporting pages. | slug, locale, title, description, page_type, body_blocks, seo, status. | IA; EmDash. |
| `problem_patterns` | Problem hub and individual problem pages. | slug, locale, category, decision_stage, maturity_level, situation, common_response, hidden_pattern, decision_gate, related_work, related_insights. | IA; UX Architecture. |
| `decision_gates` | Reusable pause-before-action concepts. | slug, locale, trigger, question, risk, consequences, related_problems, related_work. | Business Architecture; UX. |
| `work_formats` | Gateway, core, specialist, advisory, capability formats. | slug, locale, layer, decision_state, prerequisites, outcomes, boundaries, pricing_visibility, standalone_rules, stop_point, next_paths. | Product Architecture. |
| `case_studies` | Decision-centered evidence. | slug, locale, context, decision_risk, misread_pattern, shared_reality_created, decision_improved, boundaries, related_patterns. | UX Architecture; Communication Architecture. |
| `insights` or expanded `articles` | Search-first educational content. | language, translation_slug, topic_cluster, decision_question, summary, body, related_problem, related_gate, related_work, SEO fields. | IA SEO; Communication Architecture. |
| `faqs` | Objection and boundary resolution. | locale, group, question, answer, related_page, priority, visibility. | UX Architecture; Experience Design System. |
| `commercial_terms` | Commercial policy content. | locale, section, policy_text, related_offer, effective_date. | Product Architecture; Communication Architecture. |
| `context_submissions` or `engagement_inquiries` | Apply form backend records. | ref, status, language, context fields, review notes, notification status, submitted_at. | Communication Architecture; Phase 6.5. |

### 6.3 Current collection changes required

| Current collection | Required Phase 8 migration decision |
| --- | --- |
| `pages` | Expand from generic hero/service_offer fields into page type and body block model, or separate canonical collections by page family. |
| `signals` | Rename/reposition into problem signals or merge into `problem_patterns`. |
| `deliverables` | Retire or restrict; deliverable-first modeling risks making work feel like reports. |
| `personas` | Keep only if tied to decision state; do not organize the site by persona first. |
| `process_steps` | Keep only as How We Work support; do not let process precede philosophy. |
| `faqs` | Add grouping, locale, related page, and ordering metadata. |
| `articles` | Expand from simple body string into richer structured content or Portable Text. |
| `engagement_inquiries` | Keep; consider public/admin label "Context Submissions" while preserving table compatibility. |
| `bookings` | Quarantine until commercial flow is approved; current booking model may conflict with conversation-before-proposal. |

Architecture source:

- Product Architecture: work is not a service catalog.
- Communication Architecture: conversation before proposal.
- Experience Design System: page templates and microcopy.

### 6.4 Content schema requirements

Every canonical page entry should support:

| Field | Why required | Architecture source |
| --- | --- | --- |
| `decision_stage` | Maps page to the customer decision journey. | IA; UX Architecture. |
| `maturity_level` | Supports progressive understanding. | IA maturity model. |
| `visitor_belief_before` | Supports psychological journey. | IA appendix; UX Architecture. |
| `realization` | Defines what should change in visitor judgment. | UX Architecture. |
| `next_decision` | Ensures pages do not end only in conversion. | UX Architecture. |
| `cta_intent` | Controls soft, medium, or high-intent CTA. | IA; UX Architecture. |
| `boundary_notes` | Makes trust visible. | Product Architecture; Communication Architecture. |
| `related_pages` | Enables search-first architecture and natural discovery. | IA. |
| `seo_cluster` | Supports topic cluster governance. | IA SEO Architecture. |
| `translation_group` | Enables bilingual pairings and hreflang. | IA route architecture. |

## 7. Route Architecture Implementation

### 7.1 Canonical route registry

Phase 8 should implement a typed route registry as the source for:

- canonical path;
- Thai path;
- legacy redirects;
- sitemap inclusion;
- nav placement;
- hreflang pairing;
- robots policy;
- page type;
- expected template;
- content source.

Architecture source:

- Information Architecture: route architecture and canonical rules.
- Master Roadmap: Naming Authority.
- Phase 6.5: SEO/content readiness.

### 7.2 Canonical public routes

| Page family | English route | Thai route | Content source |
| --- | --- | --- | --- |
| Homepage | `/` | `/th` | Template + CMS/static migration data. |
| Problems Hub | `/problems` | `/th/problems` | `problem_patterns` collection. |
| Problem Detail | `/problems/[slug]` | `/th/problems/[slug]` | `problem_patterns` collection. |
| How We Think | `/how-we-think` | `/th/how-we-think` | Concept page content. |
| How We Work | `/how-we-work` | `/th/how-we-work` | Concept + work-format summaries. |
| Work Format | `/work-with-us/[slug]` | `/th/work-with-us/[slug]` | `work_formats` collection. |
| Case Studies | `/case-studies` | `/th/case-studies` | `case_studies` collection. |
| Insights | `/insights` | `/th/insights` | `articles`/`insights` collection. |
| Insight Detail | `/blog/[slug]` or future `/insights/[slug]` | `/th/blog/[slug]` or future `/th/insights/[slug]` | Content collection. |
| About | `/about` | `/th/about` | Managed page. |
| FAQ | `/faq` | `/th/faq` | `faqs` collection. |
| Apply | `/apply` | `/th/apply` | Static form template + backend API. |
| Commercial Terms | `/commercial-terms` | `/th/commercial-terms` | Managed supporting page. |

### 7.3 Legacy route policy

| Legacy family | Policy | Architecture source |
| --- | --- | --- |
| `/services/*` | 301 to decision-first `/work-with-us/*` or `/how-we-work`. | IA redirect strategy; Product Architecture. |
| `/advisory/*` | 301 to `/work-with-us/strategic-advisory` or `/how-we-work`. | Product Architecture. |
| `/en/*` | 301 to English root equivalents. | IA route architecture. |
| `/diagnosis`, `/automation`, `/transformation`, `/performance` | 301 to appropriate decision-first pages. | Business Architecture; IA. |
| `/booking/*` | Keep noindex/private only if still needed; otherwise quarantine from navigation and sitemap. | Communication Architecture; Product Architecture. |

Implementation rule:

Do not keep full legacy page bodies and 301 redirects for the same route family long term. Choose redirect shells or canonical pages to avoid confusion and stale smoke tests.

## 8. Localization Architecture

### 8.1 Language model

Approved language architecture:

- English root (`/`);
- Thai under `/th`;
- no persistent `/en` public route family.

Architecture source:

- Information Architecture: English and Thai route architecture.
- Memory/current repo context confirmed this as an existing direction.

### 8.2 Localization implementation requirements

| Requirement | Technical implementation |
| --- | --- |
| Canonical pairing | Each bilingual page needs `translation_group` or route registry pairing. |
| Hreflang | Render `en`, `th`, and `x-default` consistently. |
| Metadata localization | Titles/descriptions must be localized, not auto-suffixed with a generic Thai-language suffix. |
| Form language | Store form language on every context submission. |
| Thai terminology | Thai labels must follow Communication Architecture and future Thai naming decisions. |
| Fallback behavior | If a Thai page is missing, route should avoid incorrect hreflang claims. |

### 8.3 Current localization risks

| Risk | Severity | Required resolution |
| --- | --- | --- |
| Static `SEO_PAGES` auto-generates Thai titles with suffixes for every English page. | Medium | Replace with localized metadata source. |
| Static and CMS article translation logic is partial. | Medium | Use translation groups and explicit pairing. |
| Legacy `/en` route files still exist. | Medium | Remove or preserve only redirect shells during implementation. |

Architecture source:

- Information Architecture: hreflang strategy.
- Communication Architecture: bilingual writing rules.

## 9. SEO Implementation

### 9.1 SEO source of truth

SEO should be generated from:

1. route registry;
2. content entry metadata;
3. page template defaults;
4. structured data builders.

It should not depend permanently on a manually maintained static `SEO_PAGES` array.

Architecture source:

- Information Architecture: SEO architecture, metadata hierarchy, entity relationships.
- ADR-011: structured content source of truth.

### 9.2 Metadata architecture

Each canonical page should define:

- title;
- meta description;
- canonical URL;
- robots;
- Open Graph title;
- Open Graph description;
- Open Graph image;
- language;
- alternate language URL;
- page type;
- topic cluster;
- related entity.

Architecture source:

- IA SEO Architecture.
- Experience Design System: visual trust and restrained representation.

### 9.3 Structured data architecture

Recommended structured data builders:

| Template | Structured data | Architecture source |
| --- | --- | --- |
| All pages | `Organization`, `WebSite`, `WebPage`, `BreadcrumbList` where relevant. | IA entity relationships. |
| Insights | `Article` or `BlogPosting`. | IA SEO; Communication Architecture. |
| FAQ | `FAQPage` when content is public and stable. | IA SEO; UX FAQ. |
| Work-format pages | Conservative `Service` only if it does not encourage service-catalog framing. | Product Architecture; Commercial UX. |
| Case studies | `Article` or `CreativeWork`; avoid exaggerated outcome markup. | UX Architecture; Communication Architecture. |
| Apply | Noindex or index decision based on IA; no rich-result objective. | IA conversion architecture. |

### 9.4 Redirect architecture

Phase 8 should consolidate redirects into one maintainable source.

Options:

1. generate middleware redirect map from `content-model/redirects.ts`;
2. generate `public/_redirects` from the same registry if needed;
3. keep hand-written middleware only if it remains the canonical redirect source.

Architecture source:

- Information Architecture: redirect strategy.
- Phase 6.5: duplicate route/content governance risk.

## 10. Structured Data & Content Relationships

### 10.1 Entity graph

The technical architecture should model relationships among:

- SE Ocean;
- Parit Ritchai;
- Decision Gates;
- Shared Organizational Reality;
- Organizational Integrity;
- Decision Readiness Review;
- Reality Mapping;
- Systems Architecture;
- Implementation Stewardship;
- Strategic Advisory;
- specialist engagements;
- problem patterns;
- case studies;
- insights.

Architecture source:

- Business Architecture: strategic advantage and core capabilities.
- Product Architecture: portfolio structure.
- IA: entity relationships.

### 10.2 Internal relationship fields

Recommended fields:

| Relationship | Used by |
| --- | --- |
| problem -> decision gate | Problem pages, related links, sitemap relevance. |
| problem -> work format | Natural service discovery without catalog navigation. |
| work format -> prerequisites | Commercial qualification. |
| work format -> stopping point | Commercial trust. |
| insight -> problem / gate / work | Search-first education. |
| case study -> decision risk / problem / work | Evidence and trust. |
| FAQ -> related page / objection category | Objection handling. |

Architecture source:

- IA: Service Discovery Strategy, internal linking.
- UX Architecture: Related Problems, Next Decision.
- Experience Design System: component system.

## 11. Performance Strategy

### 11.1 Performance principles

| Principle | Technical rule | Architecture source |
| --- | --- | --- |
| Server-render first. | Avoid turning canonical pages into client-side React pages. | ADR-010; Experience Design System. |
| Minimal JavaScript. | Use JS only for navigation, form submission, search, and progressive disclosure. | Experience Design System. |
| Cache CMS queries. | Every EmDash query page must call `Astro.cache.set(cacheHint)`. | EmDash skill; Phase 6.5. |
| Optimize images. | Use Astro/EmDash image patterns; avoid raw CMS image object mistakes. | EmDash skill; Experience Design System. |
| Keep typography performant. | Evaluate local font hosting or preload strategy in Phase 8. | Experience Design System. |
| Avoid heavy animation. | Motion must be optional and respect reduced motion. | Experience Design System. |

### 11.2 Current performance watchpoints

| Watchpoint | Required action |
| --- | --- |
| Google-hosted fonts in `Base.astro`. | Decide in Phase 8 whether to self-host for performance/privacy. |
| Relationship diagrams. | Implement as accessible HTML/SVG with text fallback. |
| Search. | Avoid large client payloads; prefer EmDash search only when collection search is configured. |
| Legacy pages. | Remove or redirect stale pages to reduce bundle and QA surface. |

## 12. Accessibility Implementation

### 12.1 Accessibility requirements by system

| Area | Requirement | Architecture source |
| --- | --- | --- |
| Navigation | Keyboard operation, visible focus, semantic landmarks, mobile menu state. | Experience Design System. |
| Decision Gates | Semantic grouping, readable question text, no meaning by color alone. | UX Architecture; Experience Design System. |
| Timelines | Linear reading order and non-visual fallback. | Phase 6.5. |
| Accordions | Button semantics, `aria-expanded`, keyboard support. | Experience Design System. |
| Forms | Labels, required state, error text, success state, no placeholder-only labels. | Communication Architecture; Experience Design System. |
| Tables/pricing | Semantic tables or accessible lists on mobile. | Product Architecture; Phase 6.5. |
| Diagrams | Text equivalent and logical reading order. | Experience Design System. |
| Language | Correct `lang` attribute and bilingual alternates. | IA; Communication Architecture. |
| Motion | Respect `prefers-reduced-motion`. | Experience Design System. |

### 12.2 Accessibility acceptance criteria

Before Phase 8 launch:

- all pages have one H1;
- heading order is logical;
- all interactive controls are keyboard reachable;
- focus states are visible;
- form errors are announced or associated;
- mobile nav can open/close with proper state;
- language switch has correct `hreflang`;
- all images have meaningful or empty alt text;
- diagrams have text alternatives;
- color contrast passes WCAG AA for text and controls.

## 13. Analytics & Conversion Tracking

### 13.1 Analytics position

No analytics provider is selected in Phase 7.

Selecting a provider is a future decision recorded in the Master Roadmap.

Technical architecture should create an analytics abstraction only if needed later.

Architecture source:

- Information Architecture: conversion architecture.
- Communication Architecture: trust before conversion and no unnecessary pressure.
- Experience Design System: restraint.

### 13.2 Events and provider boundary

The current implementation exposes a local, provider-neutral event vocabulary. A network analytics provider remains deferred under TDR-024. If a provider is approved later, events must measure decision-support behavior, not manipulation:

| Event | Why it matters | Architecture source |
| --- | --- | --- |
| Problem page viewed | Search-first recognition. | IA. |
| Decision Gate interaction | Whether visitors engage with decision pause content. | UX Architecture. |
| Related problem clicked | Lateral exploration. | UX Architecture. |
| Work format viewed after problem page | Natural service discovery. | IA Service Discovery Strategy. |
| FAQ objection opened | Friction and trust questions. | Experience Design System. |
| Apply form started/submitted | Context submission, not sales pressure. | Communication Architecture. |
| Commercial terms viewed | Boundary and expectation clarity. | Product Architecture. |

### 13.3 Privacy and governance

Tracking must not:

- record sensitive form details as analytics events;
- send context-submission content to third-party analytics;
- create retargeting pressure inconsistent with the brand;
- treat every visitor as a lead.

Architecture source:

- Communication Architecture: respectful challenge and professional restraint.
- Business Architecture: boundaries create trust.

## 14. Conversion & Inquiry Architecture

### 14.1 Apply / Start a Conversation

The Apply flow should remain a context submission, not a lead form.

Technical requirements:

| Requirement | Current state | Required Phase 8 action |
| --- | --- | --- |
| Store submissions | Current D1 + EmDash collection insert exists. | Keep and formalize schema/migration. |
| Show in backend | EmDash collection self-healing exists. | Verify admin visibility and status workflow. |
| Notify owner | Telegram env-based notification exists. | Configure env vars and failure logging; never commit secrets. |
| Email backup | Not selected. | Select provider only with future decision/ADR if required. |
| Review status | `new` status exists. | Add statuses such as new, reviewing, needs_clarification, accepted, referred, declined if approved. |
| Privacy reassurance | Page copy exists. | Ensure privacy and retention policy is clear. |
| Thank-you state | `/apply/thanks` exists. | Align with Conversation Architecture. |

Architecture source:

- Communication Architecture: Conversation Architecture and Context Submission.
- UX Architecture: Apply page blueprint.
- Phase 6.5: Must Fix Before Implementation.

### 14.2 Notification architecture

Required notification layers:

1. database insert succeeds;
2. admin record visible;
3. Telegram notification attempted when configured;
4. notification failure logged without losing submission;
5. optional email notification only after provider decision;
6. thank-you page confirms responsible review, not automatic acceptance.

Architecture source:

- Communication Architecture: expectations and fit review.
- Phase 6.5: notification and backend visibility risk.

### 14.3 Backend status model

Recommended status values:

| Status | Meaning |
| --- | --- |
| `new` | Received and not reviewed. |
| `reviewing` | SE Ocean is assessing fit/context. |
| `needs_clarification` | More context is required before a responsible response. |
| `accepted_for_conversation` | A conversation is appropriate. |
| `recommended_gateway` | Decision Readiness Review appears appropriate. |
| `referred` | SE Ocean is not the right fit and referral is better. |
| `declined` | SE Ocean should not engage. |
| `closed` | No further action required. |

Architecture source:

- Communication Architecture: referrals, declines, proposals, ongoing engagements, conclusion.
- Product Architecture: gateway and standalone rules.

## 15. Admin & Auth Architecture

### 15.1 Admin access requirements

Admin must support:

- viewing context submissions;
- reviewing inquiry status;
- editing canonical content;
- managing bilingual metadata;
- publishing insights/case studies;
- updating FAQs and commercial terms;
- avoiding accidental service-catalog drift.

Architecture source:

- Phase 6.5: backend visibility and admin access.
- Information Governance: canonical ownership.
- ADR-011: structured content source of truth.

### 15.2 Gmail/GitHub login position

Gmail or GitHub login should not be implemented until:

1. EmDash native authentication capabilities are audited;
2. current setup flow issue is reproduced or documented;
3. supported OAuth/provider extension path is confirmed;
4. security, admin ownership, and recovery workflow are defined;
5. any new provider/plugin choice is recorded as ADR.

Architecture source:

- Phase 6.5: admin auth risk.
- Business Architecture: boundaries and responsibility.

## 16. Deployment Architecture

### 16.1 Cloudflare architecture

Recommended deployment substrate:

- Astro server-rendered output;
- Cloudflare Workers;
- D1 for EmDash and custom operational tables;
- R2 for media;
- Worker loader for EmDash plugin sandboxing;
- KV for sessions/rate limiting if required by EmDash or APIs;
- optional Images binding only if Cloudflare image processing requires it.

Architecture source:

- ADR-010.
- EmDash configuration skill.

### 16.2 Binding audit required

Before Phase 8 implementation:

| Binding | Current evidence | Required action |
| --- | --- | --- |
| `DB` | Present in `wrangler.jsonc`. | Verify production D1 schema and migrations. |
| `MEDIA` | Present in `wrangler.jsonc`. | Verify R2 bucket and media URLs. |
| `LOADER` | Present in `wrangler.jsonc`. | Verify required by EmDash plugin sandbox. |
| `SESSION` | Referenced by API rate limiting and Astro typecheck output. | Add/verify KV namespace if required. |
| `IMAGES` | Mentioned by Astro/Cloudflare typecheck output. | Confirm whether binding is required in deployed runtime. |
| `TELEGRAM_BOT_TOKEN` | Referenced in APIs. | Store as secret; never commit. |
| `TELEGRAM_CHAT_ID` | Referenced in APIs. | Store as secret/var; verify notification path. |

### 16.3 Verification commands

Recommended Phase 8 verification chain:

1. `npx emdash seed seed/seed.json --validate`
2. `npm run typecheck`
3. `npm run build`
4. rewrite/update smoke tests to approved canonical routes
5. `npm run test:smoke`
6. deploy only after all gates pass

Architecture source:

- Phase 6.5: implementation readiness.
- Existing repo verification memory: typecheck -> build -> smoke is reliable for this repo.

## 17. Testing & QA Architecture

### 17.1 Current smoke-test issue

Current `scripts/smoke-test.mjs` appears to assert older route/content behavior such as `/services` returning page content, while current middleware redirects legacy service routes.

This makes the smoke test stale relative to the approved architecture.

Required action:

Rewrite smoke tests around canonical decision-first routes before Phase 8 implementation verification.

Architecture source:

- Information Architecture: canonical routes and redirects.
- Product Architecture: no service catalog drift.
- Phase 6.5: implementation readiness.

### 17.2 Required test categories

| Category | Required coverage |
| --- | --- |
| Route smoke | canonical EN/TH routes return 200; legacy routes redirect 301. |
| SEO smoke | canonical, hreflang, robots, sitemap, Open Graph. |
| Content smoke | problems, work formats, FAQs, insights, case studies render from correct source. |
| Form smoke | invalid inquiry validation, valid inquiry storage in test env, thank-you redirect. |
| Notification smoke | Telegram/email hooks are called in mock or staging without exposing secrets. |
| Accessibility smoke | headings, landmarks, keyboard nav, form labels, focus states. |
| Performance smoke | no heavy client bundles for content pages. |
| Admin smoke | admin route reachable and inquiry collection visible in staging. |

## 18. Implementation Priorities

This is not the Phase 8 implementation roadmap.

It is the technical priority order Phase 8 should follow after Phase 7 approval.

| Priority | Workstream | Why first | Architecture source |
| --- | --- | --- | --- |
| 1 | Route and redirect normalization | Prevents legacy site structure from contradicting IA. | IA; Product Architecture. |
| 2 | Content model and CMS schema | Enables structured source of truth before page build. | ADR-011; IA Governance. |
| 3 | Component/template architecture | Prevents one-off page builds and preserves Phase 6. | Experience Design System. |
| 4 | Apply/backend visibility/notifications | Protects Conversation Architecture and operational trust. | Communication Architecture; Phase 6.5. |
| 5 | SEO/hreflang/sitemap/structured data | Search-first architecture depends on correct metadata. | IA SEO. |
| 6 | Accessibility/responsive QA | Decision quality must survive device and access modes. | Experience Design System; Phase 6.5. |
| 7 | Smoke tests and deployment binding audit | Prevents broken launch and hidden runtime config gaps. | Phase 6.5; ADR-010. |
| 8 | Analytics abstraction, if approved | Measurement should follow trust and privacy rules. | IA; Communication Architecture. |

## 19. Must Fix Before Implementation

The following must be resolved before Phase 8 implementation begins:

| Issue | Why it blocks implementation | Architecture source |
| --- | --- | --- |
| Confirm canonical route registry and legacy redirect plan. | Prevents old service catalog routes from resurfacing. | IA; Product Architecture. |
| Decide CMS schema for canonical page families. | Prevents static data and CMS drift. | ADR-011. |
| Rewrite smoke tests to approved canonical routes. | Current test expectations appear stale. | IA; Phase 6.5. |
| Verify Cloudflare bindings: `SESSION`, `IMAGES`, `DB`, `MEDIA`, `LOADER`. | Prevents runtime failures after deploy. | ADR-010; Phase 6.5. |
| Verify admin access and inquiry collection visibility. | Backend must show contact form data reliably. | Communication Architecture; Phase 6.5. |
| Configure Telegram notification env vars safely. | Inquiry review depends on reliable notification. | Communication Architecture. |
| Decide whether email notification provider is required. | Email cannot be implemented without provider decision. | Master Roadmap Future Decisions. |
| Decide admin auth/OAuth approach. | Gmail/GitHub login requires capability audit and likely ADR. | Phase 6.5; Master Roadmap. |
| Quarantine or remove booking/payment flow from public IA unless explicitly retained. | Conversation-before-proposal conflicts with booking-first flows. | Product Architecture; Communication Architecture. |

## 20. Recommended Improvements

These do not block Phase 8 planning but should be resolved during implementation:

| Improvement | Rationale |
| --- | --- |
| Rename or alias Phase 5 document path to Communication Architecture. | Reduces documentation confusion. |
| Rename admin label from Engagement Inquiries to Context Submissions if supported safely. | Better matches Communication Architecture. |
| Replace static Thai metadata suffixes with localized metadata. | Improves bilingual SEO quality. |
| Consolidate redirect maps into one generated source. | Reduces drift between middleware and `_redirects`. |
| Retire duplicate `founder-advisory` entry in `src/data/practices.ts`. | Removes legacy/content confusion. |
| Move legacy static data into `data/migration-static` until fully migrated. | Makes source-of-truth status explicit. |
| Define exact public pricing values before commercial page launch. | Product Architecture says pricing visibility matters. |

## 21. Future Optimization

Future optimization after launch:

- automated internal link suggestions based on problem/work/entity relationships;
- content maturity scoring for insights;
- structured case study library;
- privacy-light conversion analytics;
- admin dashboard for inquiry review states;
- Search Console / sitemap monitoring;
- periodic route drift audit;
- content governance reports.

Architecture source:

- Phase 9 Optimization.
- Master Roadmap future decisions.

## 22. Phase 7 Technical Architecture Summary

### 22.1 Approved technical direction

Phase 7 recommends:

1. keep the existing EmDash/Astro/Cloudflare platform;
2. make structured EmDash content the long-term source of truth;
3. preserve English root and Thai `/th`;
4. normalize legacy service/advisory/en routes into decision-first canonical routes;
5. build reusable template/component architecture from Phase 6;
6. formalize Apply context submission storage, backend visibility, and notifications;
7. consolidate SEO, hreflang, sitemap, redirect, and structured data governance;
8. rewrite smoke tests around approved IA;
9. audit Cloudflare bindings before deployment;
10. defer analytics/email/OAuth provider choices until approved decisions are recorded.

### 22.2 Unsupported proposals

No unsupported technical proposal remains in this document.

Technical choices that were not directly implied by the approved architecture have been recorded in the Master Roadmap as:

- ADR-010;
- ADR-011.

## Appendix A: Business Domain Model

Purpose:

Define the business objects that SE Ocean's website, CMS, search, related-content system, admin review process, and future knowledge architecture must understand.

This appendix is a direct input to Phase 8: Implementation Planning.

| Domain object | Purpose | Key fields | Relationships | Pages/components that use it | Approved architecture supported |
| --- | --- | --- | --- | --- | --- |
| Organization | Represents SE Ocean's client context or SE Ocean itself as an entity. | name, type, country, language, size, industry, decision_context, submitted_by. | Has Problem Patterns, Context Submissions, Conversations, Proposals, Engagements. | Apply form, admin inquiry review, proposal workflow, case studies. | Business Architecture, Communication Architecture. |
| Problem Pattern | Describes recurring organizational situations visitors recognize before choosing action. | slug, locale, category, situation, common_response, hidden_pattern, decision_risk, maturity_level, SEO cluster. | Linked to Decision Gates, Decision States, Insights, Case Studies, Work Formats. | Problems Hub, problem pages, related problems, search results. | Information Architecture, UX Architecture. |
| Decision Gate | A pause before consequential commitment. | trigger, question, risk, before_action_context, related_pattern, related_work, consequence_note. | Belongs to Problem Patterns, Work Formats, Insights, Case Studies. | Decision Gate component, problem pages, homepage, insights, search filters. | Business Architecture, UX Architecture, Experience Design System. |
| Decision State | The visitor or organization state in the decision journey. | name, sequence, description, visitor_mindset, uncertainty, needed_information, next_decision. | Classifies Problem Patterns, Work Formats, Conversations, Engagements. | Page templates, route registry, CMS metadata, internal linking. | Information Architecture, UX Architecture. |
| Capability | A permanent SE Ocean capability that creates value. | name, description, evidence_inputs, capability_outcome, boundary. | Supports Work Formats, Specialist Engagements, Case Studies, Insights. | How We Think, How We Work, case studies, capability cards. | Business Architecture, Product Architecture. |
| Work Format | A commercial format aligned to a decision state. | name, layer, decision_state, purpose, prerequisites, outcomes, deliverables, boundaries, pricing_visibility, stop_point. | Can be gateway, core, specialist, advisory, or capability-building. Linked to Problem Patterns and Context Submissions. | Work With Us, work-format pages, FAQ, Apply interest options. | Product Architecture, Communication Architecture. |
| Specialist Engagement | Conditional work format for specific decision risks. | name, validity_conditions, decline_conditions, requires_prior_context, public_visibility, proposal_scope. | Subtype of Work Format; relates to Systems Architecture or Reality Mapping. | Specialist pages, problem pages, related work, FAQ. | Product Architecture, Information Architecture. |
| Advisory Model | Ongoing or direct advisory structure without dependency. | model_name, use_cases, start_conditions, dependency_boundary, cadence, pricing_visibility. | Subtype of Work Format; can follow or precede other work when context is sufficient. | Strategic Advisory page, FAQ, Apply, proposal workflow. | Product Architecture, Communication Architecture. |
| Insight | Educational content that improves organizational judgment. | title, slug, locale, topic_cluster, decision_question, summary, body, related_problem, related_gate, related_work, related_case. | Links to Problem Patterns, Decision Gates, Work Formats, Case Studies. | Insights hub, insight page, related content blocks, search. | Information Architecture, Communication Architecture. |
| Case Study | Evidence of improved judgment without overclaiming results. | context, decision_risk, misread_pattern, shared_reality_created, decision_improved, boundaries, related_entities. | Links to Problem Patterns, Capabilities, Work Formats, Insights. | Case Studies, case study detail, proof sections, related content. | UX Architecture, Communication Architecture. |
| Conversation | The first human exchange after a context submission or referral. | conversation_ref, organization_ref, decision_context, fit_assessment, next_step, boundary_notes, outcome. | Follows Context Submission; may lead to Proposal, referral, decline, or no engagement. | Apply confirmation, admin workflow, proposal handoff, CRM-like review. | Communication Architecture. |
| Context Submission | The Apply form record used to assess fit and starting point. | ref, status, language, name, email, organization, country, interest, situation, timeline, budget, review_notes, notification_status. | Creates Conversation; may map to Work Format or referral. | Apply form, admin inquiry list, Telegram/email notification, thank-you page. | Communication Architecture, UX Architecture. |
| Proposal | A bounded offer created only after enough context exists. | proposal_ref, organization_ref, recommended_work, scope, price_model, boundaries, exclusions, decision_required, validity_period. | Follows Conversation or prior Engagement; may create Engagement. | Proposal templates, commercial terms, admin workflow. | Product Architecture, Communication Architecture. |
| Engagement | Accepted paid work with defined boundary and stopping point. | engagement_ref, work_format, organization_ref, start_date, status, scope, owner, boundaries, deliverables, completion_criteria. | Created from Proposal; may produce Case Study, Insight, follow-on Proposal. | Admin operations, case study pipeline, future client communications. | Product Architecture, Business Architecture. |
| Stopping Point | A responsible end condition where no additional work is required. | name, description, applies_to, success_condition, next_optional_decision. | Belongs to Work Format, Proposal, Engagement, FAQ. | Work pages, Commercial Terms, FAQ, proposal language. | Product Architecture, Communication Architecture. |
| Boundary | Explicit statement of what SE Ocean will not own, promise, or do. | boundary_type, statement, applies_to, risk_prevented, related_offer. | Attached to Work Formats, Specialist Engagements, Advisory, Proposals, FAQs. | Boundary Box, FAQ, Commercial Terms, Apply page, proposals. | Business Architecture, Communication Architecture, Experience Design System. |
| Pricing Visibility | Defines how commercial information appears publicly. | visibility_type, amount_or_range, currency, rationale, expectation_created, expectation_prevented. | Attached to Work Format, Proposal, Commercial Terms. | Pricing blocks, work pages, FAQ, Work With Us. | Product Architecture. |

### Appendix A.1 Domain relationship rules

1. A Problem Pattern must not point directly to a proposal. It should first point to a Decision Gate, related content, or a responsible work-format path.
2. A Work Format must always declare Decision State, Boundary, Pricing Visibility, and Stopping Point.
3. A Specialist Engagement may be public only when it clarifies a real decision risk or search intent.
4. A Context Submission must never imply acceptance into an Engagement.
5. A Proposal must always include boundaries and stopping points.
6. A Case Study must show what judgment improved, not only what activity happened.
7. An Insight must connect to at least one decision question.

## Appendix B: Content Lifecycle Architecture

Purpose:

Define how SE Ocean content is created, reviewed, published, updated, archived, and retired so Phase 8 can implement CMS structure, admin workflow, SEO handling, and redirect governance without inventing editorial rules during coding.

This appendix is a direct input to Phase 8: Implementation Planning.

| Content type | Creation trigger | Required dependencies | Review owner | Publishing criteria | Update rhythm | Archive criteria | SEO and redirect handling |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Problem pages | A recurring pattern is strategically important, search-relevant, or needed for qualification. | Problem Pattern, Decision Gate, related Work Format, related Insights. | Strategy owner. | Clear visitor recognition, decision risk, hidden pattern, next decision, no premature service pitch. | Quarterly or after new case evidence. | Pattern no longer fits architecture, duplicates another page, or attracts wrong-fit traffic. | Keep canonical if traffic exists; redirect to closest Problem Pattern or Problems Hub. |
| Decision Gates | A recurring high-stakes action needs a pause point. | Business Architecture principle, trigger, risk, related pages. | Strategy owner. | Clear question, specific action risk, related patterns, related work path. | Semiannual or when portfolio changes. | Gate becomes too broad, duplicated, or no longer maps to real decisions. | Redirect retired gate to relevant problem or concept page. |
| Work format pages | Approved Product Architecture defines a public or semi-public offer. | Work Format domain object, pricing visibility, boundaries, stopping point. | Commercial owner. | Decision state, prerequisites, outcomes, boundaries, pricing visibility, CTA threshold are complete. | Quarterly or when pricing/scope changes. | Offer removed, merged, hidden, or converted to internal capability. | 301 to successor work page or How We Work. Preserve query parameters where useful. |
| Specialist pages | Specific demand or decision risk justifies public discovery. | Specialist Engagement rules, decline conditions, related core work, search intent. | Commercial owner + strategy owner. | Valid standalone or conditional use case, clear refusal criteria, no implementation-vendor drift. | Quarterly for active pages. | No longer valid, attracts wrong-fit leads, or overlaps another page. | 301 to relevant Problem Pattern, Systems Architecture, or Work With Us. |
| Insights | A decision question deserves education before client contact. | Topic cluster, related Problem Pattern, Decision Gate, and next reading. | Editorial owner. | Improves judgment, avoids generic thought leadership, contains related links. | Monthly review for top pages; annual for archive. | Outdated, duplicate, weak, or no longer aligned with architecture. | Update in place when possible; redirect weak duplicates to stronger canonical insight. |
| Case studies | A real example can responsibly show improved judgment. | Case Study domain object, confidentiality boundary, related problem/work links. | Strategy owner + confidentiality review. | Shows context, decision risk, misread pattern, shared reality, decision improved, boundaries. | After each relevant engagement; annual verification. | Confidentiality changes, claims become unsafe, evidence becomes misleading. | Prefer noindex over delete if sensitivity changes; redirect public retired pages to Case Studies hub when needed. |
| FAQ | A repeated objection or boundary question appears. | Objection category, answer owner, related page. | Commercial owner. | Short, direct, boundary-aware answer; linked to deeper page when needed. | Quarterly. | Question is no longer asked, duplicates another answer, or answer requires a full page. | No redirect for individual FAQ items unless standalone route exists. |
| Commercial Terms | Commercial policy changes or new payment/scope rule is approved. | Pricing philosophy, legal/commercial review, affected work formats. | Commercial owner. | Clear scope, payment, cancellation, rescheduling, additional-work, confidentiality language. | Whenever policy changes; formal annual review. | Superseded by new policy. | Keep URL stable; mark effective date; avoid changing URL unless legally required. |
| Apply page content | Context submission process, privacy, or review workflow changes. | Conversation Architecture, form schema, notification flow, privacy policy. | Communication owner + operations owner. | Clearly states what to share, what happens next, boundaries, privacy, no sales pressure. | Quarterly or when backend workflow changes. | Only if Apply route replaced by approved equivalent. | Keep `/apply` stable; redirect old contact/start routes to Apply. |

### Appendix B.1 Lifecycle status model

Recommended content statuses:

- draft;
- in_review;
- approved;
- published;
- needs_update;
- archived;
- retired_redirected.

EmDash may not natively expose every editorial status as a workflow state. Phase 8 can implement this as structured fields where native workflow is insufficient.

### Appendix B.2 Required lifecycle metadata

Every canonical content entry should include:

- owner;
- review_date;
- last_architecture_review;
- decision_stage;
- maturity_level;
- related_entities;
- SEO status;
- redirect target when retired;
- launch status.

## Appendix C: Search & Knowledge Discovery Architecture

Purpose:

Define how visitors, search engines, and internal systems discover SE Ocean content without turning the website into a service catalog.

This appendix guides Phase 8 implementation of search, filters, related-content components, and internal linking.

### Appendix C.1 Internal search strategy

Internal search should help visitors find judgment-relevant content:

| Search area | Strategy | Implementation implication | Architecture supported |
| --- | --- | --- | --- |
| Sitewide search | Search canonical public content only. | Enable EmDash `search` on approved collections; exclude admin/private/legacy/booking pages. | IA Search-first Architecture. |
| Problem search | Search by situation, pattern category, trigger, and decision risk. | Mark Problem Pattern fields searchable; add filters by category and decision state. | Problems Hub; UX Architecture. |
| Decision Gate search | Search by action being considered: replacing people, restructuring, AI, workflows, systems, scaling. | Decision Gate collection should include trigger synonyms and related actions. | Business Architecture. |
| Work format discovery | Discover through related problem/gate/context, not service menu. | Related work cards appear after decision risk is understood. | Product Architecture. |
| Insight search | Search by decision question and topic cluster. | Insights need topic_cluster and decision_question fields. | IA SEO Architecture. |
| Case study discovery | Search by decision risk and pattern, not client vanity category. | Case studies need decision_risk and related_problem fields. | UX Architecture. |

### Appendix C.2 Related content logic

Related content should be generated from explicit relationships before fallback heuristics.

Priority order:

1. explicit CMS relationships;
2. shared Decision Gate;
3. shared Problem Pattern category;
4. shared Decision State;
5. shared Work Format;
6. shared Topic Cluster;
7. latest content only as final fallback.

### Appendix C.3 Related component rules

| Related component | Input logic | Empty state behavior |
| --- | --- | --- |
| Related Problems | Same category, same gate, or manually selected. | Link to Problems Hub with a message that not every situation fits neatly. |
| Related Insights | Same decision question, topic cluster, or manually selected. | Link to Insights hub filtered by topic when available. |
| Related Case Studies | Same decision risk or work format. | Hide section if no responsible evidence exists; do not force proof. |
| Related Work Formats | Explicit page relationship or decision state fit. | Link to How We Work, not a random offer. |
| Next Decision | Manually selected preferred next step. | Use page-type default from UX Architecture. |

### Appendix C.4 Topic clusters

Initial topic clusters:

- recurring organizational problems;
- decision gates;
- shared organizational reality;
- organizational integrity;
- decision rights and governance;
- AI readiness;
- workflow and operating model decisions;
- implementation integrity;
- advisory and complexity;
- capability building;
- search and discovery systems.

### Appendix C.5 Internal link rules

1. Problem pages may link to Work Formats only after Decision Gate context appears.
2. Insights should link to the next useful decision, not always Apply.
3. Case studies should link to related patterns and boundaries before conversion.
4. Work pages should link laterally only when prerequisites and boundaries are clear.
5. FAQ answers should link to the page that resolves the next decision.
6. Footer links may expose Work With Us, but primary navigation should remain decision-first.

### Appendix C.6 Search results behavior

Search results should show:

- title;
- content type;
- decision stage;
- short judgment-oriented snippet;
- related next page;
- language;
- no private or admin content.

Empty state should:

- avoid saying nothing was found in a dead-end way;
- suggest Problems Hub, How We Think, and Apply only if the visitor has a real context to share;
- include a prompt such as "If the situation does not fit neatly, that may be the useful signal."

## Appendix D: AI & Knowledge Architecture

Purpose:

Define how the SE Ocean website becomes readable and useful for AI systems while preserving judgment, reality, decision gates, and organizational integrity.

This appendix is a direct input to Phase 8 and Phase 9.

### Appendix D.1 AI readability principles

1. AI readability must serve better organizational judgment, not generic SEO expansion.
2. Structured entities should clarify SE Ocean's worldview, not flatten it into consulting keywords.
3. AI-facing summaries must preserve boundaries, uncertainty, and refusal conditions.
4. LLM discoverability must not expose private context submissions, proposals, or client details.
5. Machine-readable content must point back to canonical human-readable pages.

### Appendix D.2 Structured entities

Primary entities for machine understanding:

- SE Ocean;
- Parit Ritchai;
- Shared Organizational Reality;
- Organizational Integrity;
- Decision Gates;
- Decision Readiness Review;
- Reality Mapping;
- Systems Architecture;
- Implementation Stewardship;
- Strategic Advisory;
- Problem Patterns;
- Work Formats;
- Specialist Engagements;
- Insights;
- Case Studies.

### Appendix D.3 Knowledge graph relationships

Recommended relationship vocabulary:

| Relationship | Example |
| --- | --- |
| problem_has_gate | Problem Pattern -> Decision Gate |
| gate_precedes_action | Decision Gate -> replacing people / adopting AI / restructuring |
| problem_relates_to_work | Problem Pattern -> Reality Mapping |
| work_requires_state | Systems Architecture -> Decision State: reality understood |
| work_has_boundary | Strategic Advisory -> does not replace leadership authority |
| insight_explains_gate | Insight -> Decision Gate |
| case_demonstrates_capability | Case Study -> Detect Hidden Patterns |
| work_creates_capability | Implementation Stewardship -> Build Internal Judgment |

### Appendix D.4 LLM discoverability

Phase 8 should keep and update:

- `llms.txt`;
- `ai.txt`;
- sitemap;
- canonical metadata;
- structured data;
- content summaries;
- internal links;
- entity-consistent page titles and descriptions.

Machine-readable files must:

- describe what SE Ocean is and is not;
- name canonical public pages;
- describe work formats without sales language;
- explain boundaries and refusal conditions;
- avoid unapproved service names;
- avoid private operational details.

### Appendix D.5 Answer-first content blocks

Each major page should include a concise answer block that can be understood by humans and machines:

| Page type | Answer-first block should state |
| --- | --- |
| Problem page | What pattern is happening and what decision should pause. |
| Decision Gate | What action should be paused and why. |
| Work Format | What decision state the work supports and what it does not do. |
| Insight | What judgment the article improves. |
| Case Study | What decision became clearer and what boundary applies. |
| FAQ | Direct answer plus related next decision. |

### Appendix D.6 Context chunking

Long pages should be structured into retrievable chunks:

- page summary;
- decision state;
- problem/trigger;
- risk;
- principle;
- boundary;
- next decision;
- related entities.

Chunks should remain coherent when quoted or summarized independently.

### Appendix D.7 Citation-ready content

Citation-ready content should:

- have stable URLs;
- use clear headings;
- avoid ambiguous pronouns in key sections;
- define terms on first use;
- separate claims from examples;
- include date/effective date where relevant;
- avoid unsupported performance claims.

### Appendix D.8 Canonical source of truth

Canonical source order:

1. approved architecture documents;
2. Master Roadmap naming authority and ADRs;
3. structured CMS entries;
4. route registry;
5. generated `llms.txt`, `ai.txt`, sitemap, and structured data.

If generated machine-readable files conflict with approved architecture, the architecture wins.

### Appendix D.9 Schema.org strategy

Use Schema.org conservatively:

- Organization and WebSite globally;
- WebPage and BreadcrumbList for public pages;
- Article for insights;
- FAQPage for stable FAQ content;
- Service only where it does not turn Work Formats into a service catalog;
- CreativeWork or Article for case studies;
- no schema for private context submissions, proposals, or engagement records.

### Appendix D.10 Rules for avoiding AI-generated generic content

1. Do not publish AI-generated content without human strategic review.
2. Do not create pages only because a keyword exists.
3. Do not let AI summarize SE Ocean as consulting, transformation, coaching, or implementation.
4. Do not remove uncertainty, boundaries, or refusal conditions to make content sound more confident.
5. Do not generate fake case studies, claims, testimonials, or outcomes.
6. Do not create insight articles that fail the One Sentence Test.
7. Do not use AI to expand specialist pages beyond approved commercial boundaries.

### Appendix D.11 Positioning support

The AI and knowledge architecture supports SE Ocean's positioning by making these ideas legible across human and machine discovery:

- judgment before execution;
- reality before intervention;
- decision gates before commitment;
- organizational integrity before isolated fixes;
- shared organizational reality before change;
- capability before dependency;
- boundaries as trust.

### 22.3 Phase 7 gate

This completes Phase 7: Development Architecture Specification for review.

Phase 8 planning may begin after Appendix A-D and the Master Roadmap are synchronized.

Phase 8 must use Appendix A-D as direct inputs and produce a Development Execution Plan before production code changes are made.
