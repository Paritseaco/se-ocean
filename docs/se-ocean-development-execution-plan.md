# SE Ocean Development Execution Plan

Status: Historical Phase 8 execution plan — implementation complete and live
Date: 27 June 2026  
Depends on: Phases 1-7, including Phase 7 Appendix A-D  
Primary purpose: Define the implementation roadmap before any production code is written

This phase is implementation planning only.

It does not write production code, migrate content, change routes, edit CMS schema, deploy, or launch.

Phase 8 becomes the execution plan that must be reviewed and approved before implementation begins.

Central principle:

> SE Ocean exists to improve organizational judgment before organizations commit to significant change.

## 1. Phase 8 Inputs

Phase 8 uses the following approved inputs:

| Input | Path | Phase 8 usage |
| --- | --- | --- |
| Master Roadmap | `docs/se-ocean-master-roadmap.md` | Governance, ADRs, naming authority, phase dependencies. |
| Business Architecture | `docs/se-ocean-business-architecture.md` | Central principle, boundaries, capabilities, strategic advantage. |
| Product Architecture | `docs/se-ocean-product-architecture.md` | Portfolio, gateway, standalone rules, pricing visibility, refusal rules. |
| Information Architecture | `docs/se-ocean-information-architecture.md` | Sitemap, route hierarchy, SEO, navigation, conversion architecture. |
| UX Architecture | `docs/se-ocean-ux-architecture.md` | Page blueprints, psychological journey, components, CTA behavior. |
| Communication Architecture | `docs/se-ocean-copywriting-system.md` | Conversation, form, commercial, refusal, proposal, and boundary language. |
| Experience Design System | `docs/se-ocean-experience-design-system.md` | Components, design tokens, responsive rules, microcopy, template system. |
| Design Validation & Readiness Review | `docs/se-ocean-design-validation-readiness-review.md` | Readiness issues and implementation risks. |
| Development Architecture | `docs/se-ocean-development-architecture.md` | Technical architecture, current-state audit, appendices A-D. |
| Architecture Governance | `docs/se-ocean-architecture-governance.md` | Program health, coverage, gap, drift, and readiness controls. |

Phase 8 must not contradict these inputs.

Every workstream must verify compliance with:

- Master Roadmap;
- Architecture Governance;
- approved ADRs;
- approved phase documents.

## 2. Development Order

Implementation should proceed in this order:

| Order | Workstream | Why this order | Dependencies |
| --- | --- | --- | --- |
| 1 | Stabilize technical baseline | Prevent implementation on unknown state. | Current repo, seed validation, typecheck. |
| 2 | Route registry and redirect source of truth | Canonical routes must be settled before templates and content migration. | IA, Phase 7 route architecture. |
| 3 | CMS schema and domain model | Content structures must exist before migrating content. | Phase 7 Appendix A, ADR-011. |
| 4 | Component/template foundation | Pages should reuse approved components instead of one-off builds. | Experience Design System. |
| 5 | Canonical page implementation | Build page families from templates and structured data. | Route registry, CMS schema, components. |
| 6 | Apply form/backend/admin visibility | Conversation Architecture depends on reliable operational flow. | Communication Architecture, Phase 7 Appendix A. |
| 7 | Search and related-content system | Search-first IA depends on relationships and content. | CMS relationships, Appendix C. |
| 8 | SEO migration | Metadata, hreflang, sitemap, schema, redirects should follow canonical content. | Route registry, content model. |
| 9 | AI and knowledge files | `llms.txt`, `ai.txt`, and structured summaries should reflect final canonical content. | Appendix D, SEO migration. |
| 10 | Testing and QA | Verify the complete system. | All implementation workstreams. |
| 11 | Launch readiness and deployment | Deploy only after QA gates pass. | Test pass, rollback plan, monitoring. |

### 2.1 Architecture Traceability Matrix

This matrix references approved architecture. It does not redefine it.

| Workstream | Implements which approved architecture | Related ADRs | Business capability supported | Acceptance criteria | Verification method |
| --- | --- | --- | --- | --- | --- |
| Stabilize technical baseline | Master Roadmap; Development Architecture; Architecture Governance | ADR-010 | Protect Organizational Integrity | Baseline audit complete; current repo state recorded; seed/type/build risks identified; no production code begins before approval. | `git status`; route/content inventory; seed validation where applicable; typecheck/build baseline when safe. |
| Route registry and redirect source of truth | Information Architecture; Development Architecture; Architecture Governance | ADR-001; ADR-010; ADR-011 | Reconstruct Organizational Reality; Protect Organizational Integrity | Route registry complete; canonical, Thai, redirect, noindex, sitemap, and deprecated route states recorded; no ambiguous route remains. | Route registry review; redirect tests; sitemap exclusion tests; architecture drift check. |
| CMS schema and domain model | Business Architecture; Product Architecture; Development Architecture Appendix A-B | ADR-011; ADR-012 | Reconstruct Organizational Reality; Detect Hidden Patterns; Build Internal Judgment | Approved domain objects implemented or intentionally deferred; lifecycle fields supported; content source of truth does not rely on legacy service data. | Seed validation; generated types; admin collection review; lifecycle field review. |
| Component/template foundation | UX Architecture; Experience Design System; Communication Architecture | ADR-001; ADR-011 | Separate Symptoms From Conditions; Protect Organizational Integrity | Approved UX components have implementation mapping; Boundary Box/BoundaryNote equivalence documented; components support bilingual content, accessibility, and structured props. | Component inventory review; responsive QA; accessibility QA; microcopy review. |
| Canonical page implementation | Information Architecture; UX Architecture; Communication Architecture; Experience Design System | ADR-001; ADR-002; ADR-003; ADR-011 | Reconstruct Organizational Reality; Design Coherent Interventions; Build Internal Judgment | Canonical pages match approved page hierarchy; Decision Gates, boundaries, next decisions, and commercial visibility rules render where required. | Page-by-page architecture QA; smoke tests; content parity review; no-service-catalog check. |
| Apply form/backend/admin visibility | Communication Architecture; UX Architecture; Development Architecture Appendix A | ADR-007; ADR-010; ADR-011 | Build Internal Judgment; Protect Organizational Integrity | Context Submission stores successfully; admin can view submissions; notification failure does not lose data; form does not imply acceptance or proposal. | Form tests; admin QA; notification failure test; privacy/content review. |
| Search and related-content system | Information Architecture; Development Architecture Appendix C; Architecture Governance | ADR-001; ADR-003; ADR-011; ADR-012 | Detect Hidden Patterns; Separate Symptoms From Conditions | Search includes only public canonical content; related content follows explicit relationships first; related work does not appear before decision context. | Search tests; empty-state tests; related-content QA; service-catalog drift check. |
| SEO migration | Information Architecture; Development Architecture; Architecture Governance | ADR-001; ADR-010; ADR-011; ADR-012 | Reconstruct Organizational Reality | Metadata, canonical, hreflang, sitemap, redirects, robots, and structured data derive from canonical route/content sources. | SEO tests; sitemap tests; canonical/hreflang review; deprecated-name scan. |
| AI and knowledge files | Development Architecture Appendix D; Communication Architecture; Architecture Governance | ADR-012 | Reconstruct Organizational Reality; Detect Hidden Patterns; Build Internal Judgment | `llms.txt`, `ai.txt`, summaries, schema, and entity links use approved human-reviewed canonical content only; private data excluded. | File inspection; schema validation; private-data scan; deprecated-name scan. |
| Testing and QA | Design Validation; Development Architecture; Architecture Governance | ADR-001; ADR-010; ADR-011; ADR-012 | Protect Organizational Integrity | Test suite covers routes, redirects, forms, admin visibility, SEO, accessibility, AI files, and architecture drift. | Seed validation; typecheck; build; smoke tests; manual QA checklist. |
| Launch readiness and deployment | Master Roadmap; Development Architecture; Architecture Governance | ADR-010 | Protect Organizational Integrity | All previous acceptance criteria pass; rollback plan ready; monitoring path active; no Must Fix gap remains open. | Launch checklist; rollback rehearsal; post-launch monitoring checklist; final governance signoff. |

### 2.2 Business Capability Verification

Use the approved capability model in `docs/se-ocean-business-architecture.md`.

Phase 8 implementation must verify that each workstream enables at least one approved capability without redefining the capability model.

| Approved capability reference | Workstreams that must provide implementation evidence |
| --- | --- |
| Reconstruct Organizational Reality | Route registry; CMS schema/domain model; canonical page implementation; SEO migration; AI and knowledge files. |
| Detect Hidden Patterns | CMS schema/domain model; canonical page implementation; search and related-content system; AI and knowledge files. |
| Separate Symptoms From Conditions | Component/template foundation; canonical page implementation; search and related-content system. |
| Design Coherent Interventions | Canonical page implementation; work-format content migration; commercial visibility enforcement. |
| Protect Organizational Integrity | Technical baseline; redirects; boundaries; Apply/backend; testing/QA; launch/rollback. |
| Build Internal Judgment | CMS content model; Apply/context submission; work-format pages; insights; AI knowledge files. |

Verification evidence should be produced as implementation notes, QA checklists, or test results. Phase 8 should not redefine these capabilities.

### 2.3 Workstream Acceptance Criteria

Every workstream must close with measurable acceptance criteria before the next dependent workstream begins.

| Workstream | Required acceptance criteria |
| --- | --- |
| Stabilize technical baseline | Current state documented; no unresolved setup blocker; seed/type/build baseline known; architecture inputs reviewed. |
| Route registry and redirect source of truth | Route registry complete; redirects centralized; legacy routes classified; canonical/noindex/sitemap flags verified. |
| CMS schema and domain model | Required collections/fields implemented or explicitly deferred; lifecycle fields supported; `seed/seed.json` validates; generated types updated. |
| Component/template foundation | Decision Gate, Boundary Box/BoundaryNote, Context Submission, related content, pricing visibility, and empty-state components mapped and testable. |
| Canonical page implementation | Required page families render; Decision Gates implemented; Boundary Box rendered correctly; commercial visibility rules enforced; architecture drift check passed. |
| Apply form/backend/admin visibility | Context Submission follows Communication Architecture; submission stored; admin visible; Telegram notification verified; email decision resolved or deferred. |
| Search and related-content system | Public search works; private/legacy/proposal content excluded; related content follows approved relationship rules; empty states work. |
| SEO migration | Metadata, canonical, hreflang, sitemap, robots, redirects, and structured data validated against route/content registry. |
| AI and knowledge files | `llms.txt`, `ai.txt`, summaries, and schema use approved canonical content; private data and deprecated names absent. |
| Testing and QA | Seed validation, typecheck, build, smoke tests, form tests, admin QA, accessibility QA, SEO QA, and drift checks complete. |
| Launch readiness and deployment | All workstream acceptance criteria pass; rollback plan ready; monitoring checklist ready; final governance signoff complete. |

## 3. Migration Plan

### 3.1 Migration principles

1. Preserve existing public availability while canonical pages are built.
2. Do not expose legacy service-catalog routes as active public pages.
3. Migrate content into structured CMS models before treating CMS as the source of truth.
4. Keep static data as a migration bridge until parity is verified.
5. Validate every migrated page against the One Sentence Test.

### 3.2 Migration phases

| Migration step | Action | Verification |
| --- | --- | --- |
| Inventory current routes | List current route files, middleware redirects, `_redirects`, sitemap entries. | Route inventory table complete. |
| Mark route status | Classify each route as canonical, redirect, private/noindex, or retire. | No route has ambiguous status. |
| Create route registry | Centralize canonical paths, Thai alternates, redirects, robots, sitemap flags. | Sitemap/redirect tests can use registry. |
| Preserve static fallback | Keep current `src/data/decision-architecture.ts` until CMS content parity exists. | Pages still render during migration. |
| Add CMS collections | Extend `seed/seed.json` with approved collections and fields. | `npx emdash seed seed/seed.json --validate` passes. |
| Migrate content family by family | Problems, decision gates, work formats, FAQs, insights, case studies. | CMS and current page output match approved architecture. |
| Remove or quarantine legacy files | Replace legacy page bodies with redirects or remove after redirect coverage exists. | Legacy routes 301 to approved destinations. |

## 4. Content Migration Plan

### 4.1 Source content groups

| Source | Current role | Migration target |
| --- | --- | --- |
| `src/data/decision-architecture.ts` | Problem patterns, work formats, concept pages. | `problem_patterns`, `decision_gates`, `work_formats`, managed pages. |
| `src/data/practices.ts` | Legacy/current practice data. | Work-format migration review; retire or map to approved portfolio. |
| `src/data/services.ts` | Legacy service architecture. | Retire or archive; not a canonical source. |
| `src/data/articles.ts` | Static Thai articles. | `articles`/`insights` collection with translation groups and topic clusters. |
| `seed/seed.json` | Current EmDash schema and demo content. | Expanded structured schema. |
| Static Astro page copy | Existing page bodies. | Managed content or template defaults only where appropriate. |

### 4.2 Content migration order

| Order | Content type | Migration notes |
| --- | --- | --- |
| 1 | Decision Gates | Small, reusable, central to IA and related content. |
| 2 | Problem Patterns | Drives Problems Hub, search, and service discovery. |
| 3 | Work Formats | Must include layer, decision state, boundaries, pricing visibility, stopping point. |
| 4 | FAQ | Supports objections, Apply, commercial terms, work pages. |
| 5 | Insights | Requires topic clusters and related content fields. |
| 6 | Case Studies | Requires evidence boundaries and confidentiality review. |
| 7 | Managed pages | About, Commercial Terms, Apply support content. |

### 4.3 Content parity checks

For each migrated content type:

- English and Thai routes resolve correctly.
- Canonical metadata is correct.
- Hreflang pair is correct or intentionally absent.
- Related content renders from explicit relationships.
- Boundary and next decision are present where required.
- No page turns into a service catalog.
- Static fallback can be removed only after parity passes.

## 5. Redirect Plan

### 5.1 Redirect source of truth

Create one redirect registry used by:

- Astro middleware;
- smoke tests;
- optional `_redirects` generation if retained;
- sitemap exclusion logic;
- QA checklist.

### 5.2 Redirect rules

| Route family | Target behavior |
| --- | --- |
| `/services/*` | 301 to `/work-with-us/*`, `/how-we-work`, or relevant problem page. |
| `/advisory/*` | 301 to `/work-with-us/strategic-advisory` or `/how-we-work`. |
| `/en/*` | 301 to English root equivalent. |
| `/diagnosis`, `/automation`, `/transformation`, `/performance` | 301 to relevant canonical decision-first route. |
| `/contact`, `/start` | 301 to `/apply` or `/problems` based on approved IA. |
| Private booking/payment routes | Noindex and hidden, or retired if no longer commercially approved. |

### 5.3 Redirect QA

For every redirect:

- status is 301 unless temporary behavior is explicitly required;
- query string behavior is preserved when useful;
- no redirect chains;
- no redirect loops;
- sitemap excludes redirected routes;
- canonical tags do not point to legacy URLs.

## 6. SEO Migration Plan

### 6.1 SEO migration sequence

1. Define route registry.
2. Define metadata fields in CMS.
3. Replace static `SEO_PAGES` with route/content-derived metadata.
4. Implement localized title and description fields.
5. Generate canonical and hreflang from route registry.
6. Generate sitemap from route registry plus published content.
7. Add template-specific structured data builders.
8. Validate redirects and canonical URLs.
9. Update `llms.txt` and `ai.txt`.

### 6.2 Metadata rules

Every canonical page must define:

- title;
- description;
- locale;
- canonical path;
- alternate path;
- robots;
- OG title;
- OG description;
- OG image;
- topic cluster;
- page type.

### 6.3 Structured data rules

| Page type | Schema |
| --- | --- |
| Global | Organization, WebSite. |
| Standard pages | WebPage, BreadcrumbList where relevant. |
| Insights | Article. |
| FAQ | FAQPage when stable. |
| Work formats | Conservative Service schema only when it does not imply catalog behavior. |
| Case studies | Article or CreativeWork. |
| Apply | No rich result target; noindex optional based on IA. |

## 7. CMS Schema Implementation Plan

### 7.1 Collections to implement or extend

| Collection | Action |
| --- | --- |
| `pages` | Extend or split into typed managed pages with page_type, locale, body_blocks, SEO fields. |
| `problem_patterns` | Add new collection. |
| `decision_gates` | Add new collection. |
| `work_formats` | Add new collection for gateway, core, specialist, advisory, capability formats. |
| `case_studies` | Add new collection. |
| `articles` | Extend with topic_cluster, decision_question, related entities, richer body content. |
| `faqs` | Extend with locale, group, related_page, priority, visibility. |
| `engagement_inquiries` | Preserve compatibility; consider admin label "Context Submissions" if safe. |
| `bookings` | Quarantine or remove from public flow after commercial decision. |

### 7.2 Required supports

Recommended EmDash supports:

| Collection | Supports |
| --- | --- |
| `problem_patterns` | drafts, revisions, search, seo |
| `decision_gates` | drafts, revisions, search |
| `work_formats` | drafts, revisions, search, seo |
| `case_studies` | drafts, revisions, search, seo |
| `articles` | drafts, revisions, search, seo |
| `faqs` | drafts, revisions, search |
| `pages` | drafts, revisions, search, seo |

### 7.3 Schema verification

After schema edits:

1. run `npx emdash seed seed/seed.json --validate`;
2. run `npx emdash types`;
3. run `npm run typecheck`;
4. verify admin content types appear;
5. verify collection queries return `cacheHint`;
6. verify pages calling EmDash queries use `Astro.cache.set(cacheHint)`;
7. verify lifecycle fields or documented lifecycle fallback against Development Architecture Appendix B.

## 8. Component Implementation Plan

### 8.1 Build component primitives first

Implement shared primitives before page templates:

- Button;
- Card;
- SectionHeader;
- BoundaryNote;
- RelatedLinks;
- PricingVisibility;
- Breadcrumbs;
- PortableContent wrapper;
- EmptyState;
- Alert/Status message.

Implementation naming note:

- UX Architecture uses "Boundary Box" as the experience component.
- Development implementation may name the primitive `BoundaryNote` if that better matches local component conventions.
- The implementation must preserve the approved Boundary Box purpose and behavior.

### 8.2 Build UX components second

Then implement approved UX components:

- DecisionGate;
- RealityCheck;
- HiddenPattern;
- NextDecision;
- JourneyTimeline;
- DecisionTimeline;
- RelatedProblems;
- RelatedInsights;
- RelatedCaseStudies;
- WorkFormatSummary;
- FAQBlock;
- ContextSubmission.

### 8.3 Build templates third

Template implementation order:

1. Problems Hub template.
2. Problem Page template.
3. How We Think / concept template.
4. How We Work template.
5. Work Format template.
6. Insight template.
7. Case Study template.
8. FAQ template.
9. Apply template.
10. Home template refinement.

### 8.4 Component acceptance criteria

Each component must:

- be accessible without relying on color alone;
- support mobile stacking;
- accept structured props;
- avoid hardcoded final copy when content should come from CMS;
- support English and Thai text lengths;
- preserve Phase 6 visual restraint;
- include boundary or next-decision behavior where required.

### 8.5 Microcopy acceptance criteria

Microcopy must reference Communication Architecture and Experience Design System rather than inventing new language.

Before component and page QA closes:

- form labels, field help, error states, empty states, confirmation states, and notification labels are inventoried;
- each microcopy item has an approved source reference or documented review note;
- no microcopy creates sales pressure, guaranteed outcomes, or service-catalog behavior.

## 9. Apply Form and Backend Implementation Plan

### 9.1 Apply form requirements

The Apply flow must:

- collect only context needed for responsible review;
- store submissions in D1 and EmDash admin-visible collection;
- preserve language, country, interest, situation, and timestamps;
- validate allowed interests against approved portfolio names;
- redirect to a calm thank-you page;
- never imply automatic acceptance.

### 9.2 Backend implementation steps

| Step | Action |
| --- | --- |
| 1 | Confirm final form field set from Communication Architecture and Phase 7 Appendix A. |
| 2 | Align interest values with approved Work Format and Specialist Engagement slugs. |
| 3 | Formalize inquiry schema in seed/migrations instead of relying only on runtime self-healing. |
| 4 | Preserve self-healing as backward compatibility if useful. |
| 5 | Add inquiry status model: new, reviewing, needs_clarification, accepted_for_conversation, recommended_gateway, referred, declined, closed. |
| 6 | Verify EmDash admin list/detail visibility. |
| 7 | Configure Telegram env vars in deployment environment. |
| 8 | Add notification failure logging that does not lose submissions. |
| 9 | Decide whether email notification provider is required. |
| 10 | Verify form labels, errors, confirmation, and admin labels against Communication Architecture. |
| 11 | Update smoke tests for invalid and valid inquiry behavior in a safe test/staging context. |

### 9.3 Notification rules

- Telegram token and chat ID must never be committed.
- Notification failure must not fail a successfully stored submission.
- Thank-you page should show reference number when available.
- Email provider selection requires roadmap decision if added.

## 10. Admin/Auth Implementation Plan

### 10.1 Admin access workstream

| Step | Action |
| --- | --- |
| 1 | Run local admin setup and document current behavior. |
| 2 | Verify production/staging admin route and login state. |
| 3 | Confirm whether EmDash supports GitHub/Gmail OAuth natively or via plugin. |
| 4 | If OAuth requires new provider/plugin/custom auth, create ADR before implementation. |
| 5 | Define owner account, recovery path, and access policy. |
| 6 | Verify inquiry collection visibility after form submission. |
| 7 | Document admin workflow for reviewing Context Submissions. |

### 10.2 Auth decision gate

Do not implement Gmail/GitHub login until:

- capability is verified;
- security implications are understood;
- rollback path exists;
- secrets/env vars are defined;
- ADR is recorded if new auth architecture is introduced.

## 11. Search and Related-Content Implementation Plan

### 11.1 Search implementation steps

1. Enable `search` support on searchable collections.
2. Mark searchable fields in `seed/seed.json`.
3. Implement search route/page only for public canonical content.
4. Exclude private, admin, redirected, legacy, booking, and proposal content.
5. Add filters by content type, decision stage, problem category, topic cluster.
6. Add empty states from Appendix C.
7. Add smoke tests for search page behavior.

### 11.2 Related-content implementation steps

1. Add relationship fields in CMS collections.
2. Implement relationship resolver with explicit relationships first.
3. Add fallback logic by Decision Gate, Problem Pattern category, Decision State, Work Format, Topic Cluster.
4. Implement RelatedProblems, RelatedInsights, RelatedCaseStudies, RelatedWorkFormats.
5. Hide related sections when responsible evidence does not exist.
6. Verify no related logic creates service-catalog drift.

## 12. AI and Knowledge Architecture Implementation Plan

### 12.1 AI files

Implementation should update:

- `llms.txt`;
- `ai.txt`;
- sitemap;
- structured data;
- canonical metadata;
- content summaries.

### 12.2 Knowledge implementation steps

| Step | Action |
| --- | --- |
| 1 | Define entity registry from Appendix D. |
| 2 | Add knowledge fields to CMS entries: summary, decision_question, related_entities, boundaries. |
| 3 | Generate machine-readable summaries from approved human-edited content only. |
| 4 | Update `llms.txt` and `ai.txt` from canonical entity/page registry. |
| 5 | Add schema builders for Organization, WebPage, Article, FAQPage, BreadcrumbList, and conservative Service. |
| 6 | Ensure private submissions, proposals, and engagement records are excluded. |
| 7 | Add tests that machine-readable files do not contain deprecated service names or private details. |

### 12.3 AI content safeguards

Use Development Architecture Appendix D and Architecture Governance as source references.

Verification must confirm:

- no AI-generated generic content appears without human review;
- no fake case studies, claims, testimonials, or outcomes appear;
- no keyword-only pages are created;
- boundaries are preserved;
- SE Ocean is not described as generic consulting, coaching, transformation, or implementation.

## 13. Testing Strategy

### 13.1 Test levels

| Test level | Purpose |
| --- | --- |
| Seed validation | Ensure CMS schema/content structure is valid. |
| Typecheck | Ensure TypeScript/Astro compile-time correctness. |
| Build | Ensure production build succeeds. |
| Smoke tests | Verify canonical routes, redirects, APIs, SEO basics. |
| Form tests | Verify validation, storage, notification behavior in safe environment. |
| Accessibility checks | Verify landmarks, headings, focus, labels, reduced motion. |
| SEO checks | Verify canonical, hreflang, sitemap, robots, structured data. |
| Visual QA | Verify responsive templates and reading experience. |
| Admin QA | Verify content types, inquiry visibility, auth access. |
| Architecture governance QA | Verify Master Roadmap, ADR, Architecture Governance, and approved phase compliance. |

### 13.2 Required command chain

Recommended gate before deploy:

```bash
npx emdash seed seed/seed.json --validate
npm run typecheck
npm run build
npm run test:smoke
```

Smoke tests must be rewritten before they are used as a launch gate.

### 13.3 Smoke-test coverage

Smoke tests should cover:

- canonical English routes;
- canonical Thai routes;
- legacy redirects;
- `/sitemap.xml`;
- `/llms.txt`;
- `/ai.txt`;
- invalid inquiry request;
- valid inquiry request in test/staging mode;
- noindex/private routes where applicable.

## 14. QA Checklist

### 14.1 Architecture QA

- Every canonical page maps to approved IA.
- Architecture Governance has been reviewed.
- Every workstream has traceability and acceptance evidence.
- Approved ADR dependencies are satisfied or explicitly deferred.
- Every work page includes decision state, boundaries, pricing visibility, and stopping point.
- No primary navigation item points to a service catalog.
- Specialist pages are public only when justified.
- Apply remains context submission, not lead capture.
- Decision Readiness Review does not appear as a discovery call, audit, free consultation, or lightweight advice.
- Architecture drift check passes for consulting, agency, coaching, AI implementation, SEO service, transformation, founder persona brand, and sales funnel drift.

### 14.2 Content QA

- English and Thai content are aligned but not literal translations.
- No deprecated names appear on canonical pages.
- No unsupported claims or guaranteed outcomes.
- Case studies include boundaries.
- Insights answer a decision question.

### 14.3 Technical QA

- `Astro.cache.set(cacheHint)` is called on EmDash query pages.
- Image fields use object-aware rendering.
- `entry.data.id` is used where EmDash API requires database ID.
- Taxonomy names match seed names exactly.
- No private data appears in public pages or machine-readable files.

### 14.4 Responsive and accessibility QA

- Desktop, tablet, mobile, and large screens reviewed.
- Mobile pages preserve decision quality and reading order.
- Keyboard navigation works.
- Focus states visible.
- Reduced motion respected.
- Form labels and errors accessible.
- Diagrams have text alternatives.

### 14.5 Commercial and communication QA

- Pricing visibility follows Product Architecture.
- Public, private, proposal-only, and invitation-only work is represented correctly.
- Stopping points are visible where required.
- Conversation Architecture is reflected in Apply, thank-you, admin review labels, referral/decline states, and notification language.
- Microcopy inventory is complete.

## 15. Launch Checklist

Before launch:

- Phase 8 approved.
- Architecture Governance reviewed.
- Execution Readiness Gate passed.
- All workstream acceptance criteria passed.
- All implementation work complete.
- Seed validation passes.
- Typecheck passes.
- Build passes.
- Smoke tests pass.
- Redirect tests pass.
- SEO/hreflang/sitemap tests pass.
- Apply form stores submission.
- Admin can view Context Submissions.
- Telegram notification verified.
- Email notification decision resolved or explicitly deferred.
- Admin auth verified.
- Cloudflare bindings verified: DB, MEDIA, LOADER, SESSION, IMAGES if required.
- Secrets configured in deployment environment.
- Production preview reviewed.
- Rollback plan ready.

## 16. Rollback Plan

### 16.1 Rollback triggers

Rollback if:

- canonical routes fail after deploy;
- Apply form cannot store submissions;
- admin access is unavailable;
- redirects create loops or major SEO breakage;
- build/deploy succeeds but runtime fails;
- sensitive/private content leaks publicly.

### 16.2 Rollback actions

1. Revert to previous known-good deployment.
2. Restore previous redirect behavior if route migration caused failure.
3. Disable new search or related-content feature if it causes runtime issues.
4. Temporarily disable Apply form submission only if storage is broken and visible fallback email is provided.
5. Preserve submitted data before any database rollback.
6. Document incident in roadmap/change log if architecture decision changes.

### 16.3 Data safety

- Do not drop D1 tables during rollback unless backed up.
- Do not delete inquiry records.
- Do not rotate Telegram/email secrets without recording operational impact.
- Export or snapshot production D1 before schema migration.

## 17. Post-Launch Monitoring

Monitor for:

- route errors and 404s;
- redirect loops;
- sitemap fetch status;
- Search Console indexing issues;
- Apply form submissions;
- Telegram/email notification success;
- admin login availability;
- D1 errors;
- high-latency pages;
- broken related-content links;
- pages attracting wrong-fit inquiries;
- AI/search snippets misrepresenting SE Ocean.

Recommended monitoring rhythm:

| Timeframe | Checks |
| --- | --- |
| First 24 hours | Routes, Apply form, admin, notifications, sitemap, major redirects. |
| First week | Search Console, analytics if enabled, inquiry quality, 404s, page speed. |
| First month | Content gaps, related-link behavior, wrong-fit leads, SEO discovery. |
| Quarterly | Architecture drift, content lifecycle review, route registry audit. |

Monitoring ownership:

| Area | Owner | Escalation path |
| --- | --- | --- |
| First 24-hour launch watch | SE Ocean founder/operator | Fix route, Apply, notification, or admin issues before continuing content expansion. |
| Inquiry and notification review | SE Ocean founder/operator | Verify D1/admin records before treating Telegram delivery as the source of truth. |
| Search Console and sitemap follow-up | SE Ocean founder/operator | Re-submit or re-check sitemap only after live sitemap fetch returns 200 and contains canonical URLs. |
| Architecture drift review | SE Ocean founder/operator | Use Architecture Governance before adding new public offers, claims, or service labels. |

## 18. Execution Readiness Gate

Before implementation begins, verify:

| Gate | Required result |
| --- | --- |
| All required architectures are approved. | Pass |
| Master Roadmap has been reviewed. | Pass |
| Architecture Governance has been reviewed. | Pass |
| ADR dependencies are satisfied or explicitly deferred. | Pass |
| Approved phase documents are referenced by workstream. | Pass |
| No architectural drift exists. | Pass |
| All workstreams have acceptance criteria. | Pass |
| All workstreams have traceability. | Pass |
| Business capability verification is complete. | Pass |
| Missing execution requirements are listed. | Pass or none |

If all gates pass:

Approve implementation.

If any gate fails:

List only the missing execution requirements and revise Phase 8 before implementation begins.

Do not resolve Admin/Auth, Apply form storage, notification strategy, deployment details, infrastructure, or provider decisions until this gate passes.

After approval, implementation should follow this plan phase by phase and stop at verification gates before deployment.
