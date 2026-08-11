# SE Ocean Master Roadmap

Status: Permanent source of truth  
Owner: SE Ocean redesign program  
Last updated: 4 August 2026
Scope: Strategic roadmap, phase governance, naming authority, decision record

This roadmap is the single source of truth for the SE Ocean redesign program.

## Current source hierarchy — 4 August 2026

The programme has moved from architecture into a live operating system. The following hierarchy prevents historical phase documents from overriding current commercial decisions:

1. `docs/se-ocean-positioning-and-service-strategy-2026.md` governs current positioning, public category language, service family, prices, entry/exit rules, authority model, and evidence boundaries.
2. `docs/se-ocean-integrated-brand-marketing-and-first-client-playbook-2026.md` governs Phase 9 target-market focus, demand creation, distribution, first-client acquisition, commercial experiments, and learning metrics. Its market hypotheses remain subject to real-client validation and cannot override service or evidence boundaries in source 1. `docs/se-ocean-market-entry-and-first-client-system-2026.md` remains historical supporting context where it does not conflict.
3. `docs/se-ocean-information-architecture.md` governs current public navigation, page roles, canonical route intent, and discovery hierarchy.
4. `docs/se-ocean-program-closeout-2026.md` governs current implementation, launch, verification, and Phase 9 state.
5. Phase 1–8 architecture documents remain approved historical inputs and governance records. Older product, navigation, and naming tables are superseded wherever they conflict with the current sources above.

The current public service family is Problem First Read, System Diagnostic, System Architecture, Implementation Stewardship, and Strategic Decision Advisory. Historical Decision Readiness Review, Reality Mapping, specialist-pillar, or `Work With Us` naming must not be reintroduced as the primary public architecture.

Every future phase must review this document before beginning work.

The roadmap is a living document. It must stay synchronized with the latest approved decisions. Whenever any phase is revised or approved, this roadmap must also be updated.

---

## 1. Executive Summary

The SE Ocean redesign program is not simply a website redesign.

It is the construction of a strategic operating system for the business: how SE Ocean defines itself, what clients are buying, how the website organizes visitor understanding, how the user experience improves judgment, how SE Ocean communicates across the customer relationship, and how the eventual site should be designed, built, launched, and improved.

The redesign is trying to achieve five outcomes:

1. Clarify SE Ocean's business foundation.
2. Define what clients are actually buying.
3. Organize the website around visitor decision-making rather than services.
4. Create a consistent customer experience before, during, and after contact.
5. Build a system that can scale without drifting into generic consulting, agency, coaching, AI, SEO, or transformation categories.

Guiding philosophy:

> SE Ocean exists to improve organizational judgment before organizations commit to significant change.

The redesign must reinforce:

- shared organizational reality before change;
- better organizational judgment;
- reduced risk of solving the wrong problem;
- higher confidence before major change;
- clear responsibility boundaries;
- organizational integrity;
- internal capability instead of dependency;
- professional restraint instead of sales pressure.

## 2. Current Project Status

| Phase | Official name | Current status | Primary document |
| --- | --- | --- | --- |
| Phase 1 | Business Architecture | Approved | `docs/se-ocean-business-architecture.md` |
| Phase 2 | Product Architecture | Approved | `docs/se-ocean-product-architecture.md` |
| Phase 3 | Information Architecture | Approved | `docs/se-ocean-information-architecture.md` |
| Phase 4 | UX Architecture | Approved | `docs/se-ocean-ux-architecture.md` |
| Phase 5 | Communication Architecture | Approved | `docs/se-ocean-copywriting-system.md` |
| Phase 6 | Experience Design System | Approved | `docs/se-ocean-experience-design-system.md` |
| Phase 6.5 | Design Validation & Readiness Review | Approved for Development Architecture | `docs/se-ocean-design-validation-readiness-review.md` |
| Phase 7 | Development Architecture | Approved for Phase 8 | `docs/se-ocean-development-architecture.md` |
| Phase 8 | Implementation | Complete and live | `docs/se-ocean-development-execution-plan.md`; `docs/se-ocean-program-closeout-2026.md` |
| Phase 9 | Optimization | Active — market entry, provider-neutral monitoring, and learning | `docs/se-ocean-program-closeout-2026.md`; `docs/se-ocean-integrated-brand-marketing-and-first-client-playbook-2026.md` |

Status rules:

- Approved means the phase may be used as a dependency for later work.
- Not Started means no deliverable should be produced until all dependencies are reviewed.
- If a phase is revised after approval, this roadmap must record the revision in the Change Log and Architecture Decision Record when relevant.

## 3. Phase Dependencies

Every phase depends on all approved upstream architecture decisions.

| Phase | Depends on | Notes |
| --- | --- | --- |
| Phase 1: Business Architecture | None | Foundation for the whole program. |
| Phase 2: Product Architecture | Business Architecture | Defines commercial architecture and what clients are buying. |
| Phase 3: Information Architecture | Business Architecture, Product Architecture | Translates approved strategy into website structure. |
| Phase 4: UX Architecture | Business Architecture, Product Architecture, Information Architecture | Defines psychological journeys and UX page behavior before UI. |
| Phase 5: Communication Architecture | Business Architecture, Product Architecture, Information Architecture, UX Architecture | Defines language across website, conversations, proposals, referrals, boundaries, and client communications. |
| Phase 6: Experience Design System | Business Architecture, Product Architecture, Information Architecture, UX Architecture, Communication Architecture | Translates approved strategic and communication systems into reusable visual and interaction systems. |
| Phase 6.5: Design Validation & Readiness Review | Phases 1-6 | Validates that strategy, product, IA, UX, communication, and experience design are internally consistent and implementation-ready. |
| Phase 7: Development Architecture | Phases 1-6.5 | Reviews technical implementation only after strategy, IA, UX, communication, experience design, and readiness validation are approved. |
| Phase 8: Implementation | Phases 1-7 | Builds only after architecture and development planning are approved. |
| Phase 9: Optimization | Phases 1-8 | Improves the live system after launch using measurement and learning. |

Dependency rule:

> If any upstream dependency is not approved, the next phase must not begin.

## 4. Architecture Decisions

This section is the permanent Architecture Decision Record.

Never delete previous decisions. If replaced, mark the old decision as superseded and add a new decision.

### ADR-001: Organize the Business Around Organizational Judgment

Date: 27 June 2026  
Status: Approved

Reason:

SE Ocean should not be positioned as a consulting firm, transformation firm, AI advisory, digital agency, coach, or service provider. The central value is improving organizational judgment before significant change.

Alternatives considered:

- Management consulting positioning.
- Service catalog positioning.
- Reality Mapping as the business identity.
- Founder-led advisory positioning.

Approved solution:

SE Ocean exists to improve organizational judgment before organizations commit to significant change.

Affected phases:

- Business Architecture
- Product Architecture
- Information Architecture
- UX Architecture
- Communication Architecture
- all future phases

Future implications:

All naming, copy, design, UX, offers, proposals, and implementation decisions must support better organizational judgment.

### ADR-002: Separate Philosophy From Methodology

Date: 27 June 2026  
Status: Approved

Reason:

Reality Mapping is important, but it is not the identity of the business. It is one expression of a deeper philosophy.

Alternatives considered:

- Make Reality Mapping the central public identity.
- Organize the site around methodology.
- Lead with work formats.

Approved solution:

Core Philosophy:

> SE Ocean creates shared organizational reality before change begins.

Affected phases:

- Business Architecture
- Product Architecture
- Information Architecture
- UX Architecture
- Communication Architecture

Future implications:

The website should communicate the outcome before introducing internal concepts. Philosophy must precede methodology.

### ADR-003: Use Decision Gates as a Permanent Organizing Principle

Date: 27 June 2026  
Status: Approved

Reason:

Organizations often commit people, time, money, technology, or structural change before determining whether they are solving the right problem.

Alternatives considered:

- Service-based navigation.
- Journey based only on awareness and conversion.
- Problem pages without decision gates.

Approved solution:

Decision Gates should appear before major commitments such as replacing people, restructuring teams, adopting AI, redesigning workflows, buying systems, scaling, or launching transformation.

Affected phases:

- Business Architecture
- Information Architecture
- UX Architecture
- Communication Architecture
- Experience Design System

Future implications:

Decision Gate patterns must appear in website structure, UX components, copy, visual system, and client conversations.

### ADR-004: Insert Product Architecture Before Information Architecture

Date: 27 June 2026  
Status: Approved

Reason:

The website IA could not be responsibly designed until SE Ocean had a clear commercial architecture explaining what clients are buying.

Alternatives considered:

- Proceed directly from Business Architecture to Information Architecture.
- Treat work formats as services.
- Let navigation decide product structure.

Approved solution:

Add Phase 2: Product Architecture between Business Architecture and Information Architecture.

Affected phases:

- Product Architecture
- Information Architecture
- UX Architecture
- Communication Architecture
- all future phases

Future implications:

Every work format must map to a decision state and capability, not provider activity.

### ADR-005: Select Decision Readiness Review as the Commercial Gateway

Date: 27 June 2026  
Status: Approved

Reason:

Reality Mapping is a gateway into deeper organizational inquiry, but not every qualified client should enter through a larger diagnostic engagement. A bounded paid gateway is needed when the right starting point is unclear.

Alternatives considered:

- Reality Mapping as universal gateway.
- Decision Context Review.
- Problem Clarity Review.
- Free discovery call.
- Diagnostic Session.

Approved solution:

Decision Readiness Review is the commercial gateway offer.

Affected phases:

- Product Architecture
- Information Architecture
- UX Architecture
- Communication Architecture
- Experience Design System

Future implications:

Decision Readiness Review should be easy to understand and pay for, but must not feel like a discovery call, audit, free consultation, or lightweight advice.

### ADR-006: Rename Phase 5 to Communication Architecture

Date: 27 June 2026  
Status: Approved

Reason:

Phase 5 expanded beyond website copy. It now defines how SE Ocean communicates across the entire customer experience: website, inquiry, conversation, proposals, decline/referral language, boundaries, and client communications.

Alternatives considered:

- Copywriting System.
- Website Copy System.
- Content System.

Approved solution:

Official phase name: Communication Architecture.

Document path remains:

`docs/se-ocean-copywriting-system.md`

Affected phases:

- Communication Architecture
- Experience Design System
- Development Architecture
- Implementation

Future implications:

Website copy must be treated as one expression of the broader communication system.

### ADR-007: Conversation Architecture Belongs in Communication Architecture

Date: 27 June 2026  
Status: Approved

Reason:

The first conversation is not a sales step. It is part of the product experience and the way SE Ocean creates judgment before work begins.

Alternatives considered:

- Treat Conversation Architecture as UX only.
- Treat first conversation as sales.
- Treat inquiry as scheduling.

Approved solution:

Conversation Architecture is canonical in Phase 5: Communication Architecture.

Affected phases:

- UX Architecture
- Communication Architecture
- Apply page
- FAQ
- onboarding
- proposals
- client communications

Future implications:

First-contact language must reinforce better judgment, clear boundaries, no unnecessary dependency, and no sales pressure.

### ADR-008: Rename Phase 6 to Experience Design System

Date: 27 June 2026  
Status: Approved

Reason:

The next phase is not only UI design. It must translate all approved strategic work into a reusable visual, interaction, microcopy, component, and objection-handling system.

Alternatives considered:

- UI Design System.
- Visual Design System.
- Interface Design.

Approved solution:

Official phase name: Experience Design System.

Affected phases:

- Experience Design System
- Development Architecture
- Implementation

Future implications:

Phase 6 must not implement the website or write final page copy. It should define the complete experience system that will later guide implementation.

### ADR-009: Insert Design Validation & Readiness Review Before Development Architecture

Date: 27 June 2026  
Status: Approved

Reason:

Before technical architecture begins, the complete strategic and design system must be checked for consistency, completeness, scalability, and implementation readiness. This prevents Development Architecture from translating unresolved contradictions into code, content models, routes, or CMS structures.

Alternatives considered:

- Proceed directly from Experience Design System to Development Architecture.
- Treat validation as part of Development Architecture.
- Validate only during implementation QA.

Approved solution:

Insert Phase 6.5: Design Validation & Readiness Review between Experience Design System and Development Architecture.

Affected phases:

- Experience Design System
- Design Validation & Readiness Review
- Development Architecture
- Implementation
- Optimization

Future implications:

Phase 7 must not begin until Phase 6.5 confirms that no critical architectural contradictions or readiness blockers remain. Phase 7 must begin with a current-state technical audit and must not write implementation code.

### ADR-010: Use Existing EmDash/Astro/Cloudflare Stack as the Technical Substrate

Date: 27 June 2026  
Status: Approved for Phase 7

Reason:

The current repository is already an EmDash CMS site built on Astro, deployed through Cloudflare Workers with D1 and R2. Phase 7 is required to review the existing technical implementation, not restart the platform from scratch. Rebuilding the platform would create implementation risk without improving the approved business, product, information, UX, communication, or experience architecture.

Alternatives considered:

- Rebuild the website on a different CMS.
- Convert the site to static pages without EmDash.
- Move to a client-rendered application.
- Keep the current stack but ignore EmDash content modeling.

Approved solution:

Use the existing EmDash + Astro server-rendered architecture on Cloudflare Workers as the Phase 7 technical substrate.

Affected phases:

- Development Architecture
- Implementation
- Optimization

Future implications:

Phase 7 technical proposals should improve the current EmDash/Astro/Cloudflare architecture rather than replace it. Any future platform migration requires a separate ADR and explicit approval.

### ADR-011: Make Structured Content the Long-Term Source of Truth

Date: 27 June 2026  
Status: Approved for Phase 7

Reason:

The approved architecture depends on repeatable page types, reusable UX components, bilingual metadata, route governance, search-first content, and future scalability. Current implementation already uses a mix of EmDash seed collections, static TypeScript data, and legacy route files. Leaving strategic content permanently split across static files and CMS data would make the redesign hard to govern and scale.

Alternatives considered:

- Keep all decision pages and work pages in static TypeScript data.
- Put every page into one generic page collection.
- Model only blog articles in the CMS.
- Create bespoke code for every canonical page.

Approved solution:

Use structured EmDash content models as the long-term source of truth for canonical page families, while allowing static data to remain as a migration bridge until content is moved safely.

Affected phases:

- Development Architecture
- Implementation
- Optimization

Future implications:

Phase 7 should define CMS collections and fields for page families, decision architecture, work formats, case studies, insights, FAQs, and inquiry records. Phase 8 should migrate static strategic data into those structures without breaking existing routes.

### ADR-012: Add Knowledge and Domain Architecture Before Implementation

Date: 27 June 2026  
Status: Approved

Reason:

Phase 8 needs a clearer technical foundation for business objects, content lifecycle, search discovery, related-content logic, and AI readiness before implementation planning begins. Without these appendices, implementation could create routes, CMS fields, search behavior, or machine-readable files that work technically but fail to preserve SE Ocean's judgment-centered architecture.

Alternatives considered:

- Begin Phase 8 directly from the original Phase 7 specification.
- Let implementation define domain objects ad hoc.
- Treat search, related content, and AI readability as Phase 9 optimization only.
- Add these details during coding.

Approved solution:

Add four appendices to Phase 7 as direct inputs to Phase 8:

- Appendix A: Business Domain Model.
- Appendix B: Content Lifecycle Architecture.
- Appendix C: Search & Knowledge Discovery Architecture.
- Appendix D: AI & Knowledge Architecture.

Affected phases:

- Development Architecture
- Implementation
- Optimization

Future implications:

Phase 8 must use these appendices when defining CMS schema, content migration, search, related-content components, internal linking, `llms.txt`, `ai.txt`, structured data, and knowledge governance.

### ADR-013: Adopt One Evidence-Gated Service Family

Date: 10 July 2026
Status: Approved

Reason:

The previous portfolio made the entry point difficult to understand and required buyers to learn internal work-format language. Simplifying the start must not make SE Ocean shallow or look like generic consulting.

Approved solution:

- Use **Problem First Read** as a paid standalone entry for one difficult problem.
- Use one public depth path: Problem First Read, System Diagnostic, System Architecture, and Implementation Stewardship.
- Keep Strategic Decision Advisory as a parallel path for a defined consequential decision.
- Treat progression as an evidence-gated commitment decision, not a mandatory funnel or automatic upsell.
- Keep AI, automation, search, discovery, KPI, and governance as specialist applications inside diagnostic or architecture work.
- Migrate canonical commercial routes to `/services/*` and `/advisory/strategic-decisions`, preserving legacy redirects and records.
- Use `docs/se-ocean-positioning-and-service-strategy-2026.md` as the commercial source of truth.

Affected phases:

- Product Architecture
- Information Architecture
- Communication Architecture
- Implementation
- Optimization

Future implications:

All public copy, structured content, pricing, Apply interfaces, search, sitemap, machine-readable knowledge, validation, and measurement must preserve the difference between hypotheses and diagnosis. Stop, self-handle, referral, and no-change outcomes remain valid. Analytics remains deferred under TDR-024 and must never receive free-text inquiry context or PII.

### ADR-014: Adopt Problem Language and Human Judgment as the Public Narrative Spine

Date: 11 July 2026

Status: Approved

Reason:

SE Ocean's services are unfamiliar enough that category, deliverable, and benefit language alone do not create understanding. Target buyers often experience fragile cross-system problems before they have a shared name for them. An offer-first website can be commercially clear while still failing to make the buyer feel accurately seen or demonstrate the judgment required for difficult work.

Approved solution:

- Begin public communication with recognizable organizational reality rather than service names, category language, or price.
- Use the trust sequence **Felt Recognition → Emotional Containment → Judgment → Orientation → Concrete Commercial Contract**.
- Treat human judgment—the ability to stay with complex and fragile reality without collapsing it into a premature answer—as the primary credibility mechanism.
- Keep the evidence-gated service family from ADR-013, but introduce it only after the buyer understands the problem and receives useful orientation.
- Use a problem-led primary IA: What’s Happening, Evidence, How We Work, Insights, About, and Bring One Messy Problem.
- Require problem pages to distinguish what is visible, what may be producing it, what is not yet proven, the decision at risk, and evidence worth checking.
- Prevent emotional manipulation: no claim to know the reader personally, no manufactured urgency, and no direct jump from a vulnerable recognition statement to a sales CTA.
- Use `docs/se-ocean-positioning-and-service-strategy-2026.md` as the source of truth for problem language, public positioning, service communication, product-led activation, and validation.

Affected phases:

- Product Architecture
- Information Architecture
- UX Architecture
- Communication Architecture
- Experience Design System
- Implementation
- Optimization

Future implications:

The homepage, problem library, case evidence, Apply flow, navigation, content model, structured data, search, and machine-readable surfaces require a problem-led migration. Full visual implementation must follow problem-language and narrative validation. Service scope, pricing, evidence gates, legacy records, and privacy boundaries from ADR-013 remain in force.

## 5. Change Log

| Date | Phase | What changed | Why it changed | Impact | Approval status |
| --- | --- | --- | --- | --- | --- |
| 15 July 2026 | Phase 8 closeout / Phase 9 start | Closed Sprints 1–5, reconciled production decisions, and activated provider-neutral monitoring and learning. | The website, CMS, service pathway, Apply/admin flow, discovery surfaces, and release gates are live and verified. | Phase 8 is complete; real-client validation, evidence growth, and deferred providers remain Phase 9 learning or separate decisions. | Complete and live |
| 11 July 2026 | Positioning, communication, and product-led architecture | Adopted Problem Language and Human Judgment as the public narrative spine. | Novel services require buyers to recognize and name their lived reality before evaluating an offer. | Rebuilds the public journey, IA, problem content, service communication, validation, and visual sequence while preserving the approved service family. | Approved |
| 10 July 2026 | Product and commercial architecture | Approved Problem First Read and one evidence-gated service family. | Make the start understandable without reducing SE Ocean's depth. | Supersedes earlier category and service tables; migrates public routes, prices, interfaces, and machine-readable surfaces. | Approved |
| 27 June 2026 | Phase 1 | Created Business Architecture. | Needed business foundation before website work. | Established philosophy, promise, outcomes, principles, boundaries. | Approved |
| 27 June 2026 | Phase 1 | Added Decision Gates, Decision States, First Principles. | Needed permanent strategic principles before IA. | Strengthened future decision rules. | Approved |
| 27 June 2026 | Phase 1 | Added Strategic Advantage, Core Capabilities, Evidence of Thinking. | Needed clearer explanation of why SE Ocean is different. | Made capability and evidence logic constitutional. | Approved |
| 27 June 2026 | Phase 2 | Inserted Product Architecture before Information Architecture. | Commercial foundation was missing. | Roadmap expanded from 8 to 9 phases. | Approved |
| 27 June 2026 | Phase 2 | Added Service Portfolio Review and Service Portfolio Design. | Needed every service to earn its place. | Reduced catalog drift and clarified future portfolio. | Approved |
| 27 June 2026 | Phase 2 | Added Commercial Portfolio Strategy. | Needed clear answer to what clients can buy and what is public/private/proposal-only. | Approved commercial layers and gateway logic. | Approved |
| 27 June 2026 | Phase 3 | Created Information Architecture Blueprint. | Needed to translate business and product architecture into website structure. | Defined sitemap, journey, routes, navigation, SEO, governance. | Approved |
| 27 June 2026 | Phase 3 | Added Psychological Journey Architecture appendix. | Needed bridge from IA to UX. | Clarified visitor belief shifts page by page. | Approved |
| 27 June 2026 | Phase 4 | Created UX Architecture Playbook. | Needed page psychology and UX behavior before design. | Defined page blueprints, UX components, trust progression, CTA strategy. | Approved |
| 27 June 2026 | Phase 4 | Removed Conversation Architecture as canonical section. | Conversation Architecture belongs in Communication Architecture, not UX. | Prevented duplicate source of truth. | Approved |
| 27 June 2026 | Phase 5 | Created Communication Architecture foundation. | Needed writing and communication system before page copy. | Defined voice, tone, narrative, CTA, problem framing, case study, SEO, bilingual rules. | Approved |
| 27 June 2026 | Phase 5 | Added Conversation Architecture. | First conversation is part of product experience, not sales. | Established communication rules for inquiry, fit, referrals, proposals, and client communication. | Approved |
| 27 June 2026 | Phase 5 | Added Customer Conversation System, Customer Language Principles, Commercial Language Rules, Decision Language Framework, Website Copy System. | Needed communication architecture beyond website text. | Made Phase 5 customer-experience-wide. | Approved |
| 27 June 2026 | Program | Created Master Roadmap. | Needed a permanent source of truth before beginning Phase 6. | Establishes governance, ADR, terminology, naming authority, dependency validation. | Approved as current roadmap draft |
| 27 June 2026 | Phase 6 | Created Experience Design System. | Needed reusable visual, interaction, component, microcopy, objection, and template system before technical architecture. | Established design tokens, component library, interaction system, page templates, responsive rules, and design governance. | Approved |
| 27 June 2026 | Phase 6.5 | Inserted and completed Design Validation & Readiness Review. | Needed to validate all previous phases before Development Architecture. | Confirmed no critical contradictions and approved the program to enter Phase 7 planning. | Approved for Development Architecture |
| 27 June 2026 | Program | Updated Master Roadmap for Phase 6 and Phase 6.5. | Roadmap must stay synchronized with approved decisions. | Added Phase 6.5 status, dependencies, ADR, terminology, naming authority, and governance rules. | Approved |
| 27 June 2026 | Phase 7 | Began Development Architecture and recorded technical ADRs. | Technical proposals must trace to approved architecture or be recorded as ADRs. | Approved use of existing EmDash/Astro/Cloudflare stack and structured content as long-term source of truth. | In Progress |
| 27 June 2026 | Phase 7 | Created Development Architecture Specification. | Needed technical architecture before implementation planning. | Defined current-state audit, folder architecture, component architecture, CMS/content model, localization, SEO, forms, admin/auth, deployment, testing, and implementation priorities. | Complete for Review |
| 27 June 2026 | Phase 7 | Added Business Domain Model, Content Lifecycle Architecture, Search & Knowledge Discovery Architecture, and AI & Knowledge Architecture appendices. | Phase 8 needs domain objects, lifecycle rules, discovery logic, and AI readiness before implementation planning. | Phase 7 remains approved and appendices become direct Phase 8 inputs. | Approved |
| 27 June 2026 | Phase 8 | Created Development Execution Plan. | Needed implementation order, migration plan, testing, launch, rollback, and monitoring plan before code. | Defines how implementation should proceed after review and approval, without writing production code yet. | Complete for Review |
| 27 June 2026 | Phase 8 | Revised Development Execution Plan with implementation traceability. | Phase 8 needed Architecture Governance input, workstream traceability, ADR dependencies, business capability verification, acceptance criteria, and an Execution Readiness Gate before approval. | Phase 8 remains an execution plan and is ready for approval review; no implementation or technical blocker resolution has begun. | Revised for Approval Review |
| 27 June 2026 | Phase 8 | Approved Phase 8 and entered Build Mode. | Architecture phase is complete and implementation may proceed only through approved operational backlog. | Created implementation backlog as the development source of truth; code generation remains blocked until backlog approval. | Approved; Build Mode Active |
| 27 June 2026 | Build Mode | Created Technical Decision Register. | Technology-specific implementation decisions need an operating record before code begins. | All implementation-specific technical decisions must be recorded and approved or deferred in the register before dependent tasks begin. | Required before implementation |
| 27 June 2026 | Build Mode | Approved Sprint 1 technical decisions and began Sprint 1. | TDR-006 through TDR-011 were approved after technical recommendation review. | Route registry and redirect registry implementation may begin; later-sprint TDRs remain pending until their dependent tasks. | Sprint 1 Active |
| 27 June 2026 | Build Mode | Approved Phase 8 with conditions and implemented Apply/Admin foundation locally. | Apply backend, Telegram notification, backend submission visibility, and GitHub admin login must work before broader page migration. | Context Submissions store in D1/EmDash tables before notification; admin identity uses GitHub email `hello@paritsea.co`; production OAuth and Telegram delivery still require live verification. | Foundation Active |

## 6. Terminology

| Term | Definition | Usage rule |
| --- | --- | --- |
| Business Architecture | The foundation of what SE Ocean is, why it exists, what it promises, and what it refuses. | Phase 1 only; all phases must align with it. |
| Product Architecture | The commercial architecture of what clients are buying and how work formats relate to decision states. | Official Phase 2 term. |
| Information Architecture | The structure of website information, routes, hierarchy, navigation, SEO, and page relationships. | Official Phase 3 term. |
| UX Architecture | The psychological and behavioral logic of each page before UI or copy. | Official Phase 4 term. |
| Communication Architecture | The language system across website, inquiry, conversation, proposals, boundaries, referrals, and client communications. | Official Phase 5 term; replaces Copywriting System as phase name. |
| Experience Design System | The reusable visual, interaction, component, motion, microcopy, and objection-handling system. | Official Phase 6 term; replaces UI Design System. |
| Design Validation & Readiness Review | The validation phase that checks strategic, commercial, UX, communication, and experience design readiness before technical architecture begins. | Official Phase 6.5 term; no new design, code, copy, UI, or implementation planning should be created here. |
| Development Architecture | The technical architecture for content, CMS, routing, SEO implementation, analytics, accessibility, performance, and deployment. | Official Phase 7 term. |
| Implementation | The actual build, migration, testing, QA, launch, and post-launch monitoring plan. | Official Phase 8 term. |
| Optimization | Long-term growth, SEO, content, measurement, UX improvement, and conversion optimization system. | Official Phase 9 term. |
| Decision Gate | A pause before consequential organizational commitment to ask whether the organization is solving the right problem. | Use consistently across strategy, IA, UX, communication, and design. |
| Shared Organizational Reality | A shared understanding of what is actually happening before change begins. | Core philosophy; introduce publicly after outcome is understood. |
| Organizational Integrity | The principle that isolated fixes can create hidden system damage when consequences are not understood. | Use when discussing systemic consequences. |
| Decision Readiness Review | The commercial gateway offer for clients unsure of the responsible starting point. | Official name; do not use Decision Context Review publicly. |

## 7. Naming Authority

This section maintains official names. Do not introduce competing names without updating this roadmap.

### 7.1 Phase names

| Phase | Official name |
| --- | --- |
| Phase 1 | Business Architecture |
| Phase 2 | Product Architecture |
| Phase 3 | Information Architecture |
| Phase 4 | UX Architecture |
| Phase 5 | Communication Architecture |
| Phase 6 | Experience Design System |
| Phase 6.5 | Design Validation & Readiness Review |
| Phase 7 | Development Architecture |
| Phase 8 | Implementation |
| Phase 9 | Optimization |

### 7.2 Product and work-format names

| Category | Official names |
| --- | --- |
| Standalone entry | Problem First Read |
| Evidence-gated service depth | System Diagnostic; System Architecture; Implementation Stewardship |
| Parallel advisory | Strategic Decision Advisory |
| Technology-adoption applications | Technology Adoption Kit; Applied Adoption Lab |
| Internal methods and specialist applications | Reality Mapping; workflow, AI, search, KPI, governance, decision-rights, and human-technology applications used inside the approved service family rather than as competing public pillars |

### 7.3 Page and navigation names

| Area | Official names |
| --- | --- |
| Primary problem path | Problems we help solve / ปัญหาที่ช่วยแก้ |
| Primary authority path | Thinking and real work / วิธีคิดและผลงานจริง |
| Primary commercial path | Start work with SE Ocean / เริ่มงานกับ SE Ocean |
| Utility navigation | Insights; Search; About; language switch |
| Conversion page | Apply / Bring one messy problem / เล่าสิ่งที่กำลังเกิดขึ้น |
| Service hub | Services as a downstream comparison of work depth, not a homepage-first catalogue |
| Supporting concepts and tools | Decision Gates; problem naming; Decision Risk Self-Assessment; One-Problem Brief; evidence and authority pages |
| Legal/commercial pages | Commercial Terms; Privacy Policy; Terms of Use; Confidentiality Note |

### 7.4 Concepts and capabilities

| Type | Official names |
| --- | --- |
| Core philosophy | Shared Organizational Reality before change |
| Central principle | Improve organizational judgment before significant change |
| Core promise | Determine whether the organization is solving the right problem before committing resources |
| Strategic principle | Organizational Integrity |
| Permanent capabilities | Reconstruct Organizational Reality; Connect Fragmented Evidence; Recognize Hidden Patterns; Separate Symptoms From Conditions; Design Coherent Interventions; Protect Organizational Integrity; Build Internal Judgment |

### 7.5 Deprecated or restricted names

| Name | Status | Reason |
| --- | --- | --- |
| Services as a primary category or equal-card catalogue | Restricted | The route may compare approved work depth downstream, but the public journey begins with the problem. |
| Solutions | Restricted | Suggests pre-packaged answers. |
| Engagements as primary nav | Restricted | Better than services but still provider-led. |
| Decision Context Review / Decision Readiness Review | Superseded | Replaced by Problem First Read as the standalone public entry. |
| Founder Advisory as standalone product | Superseded | Founder-related advisory is a Strategic Advisory use case. |
| UI Design System | Superseded | Replaced by Experience Design System. |
| Copywriting System as phase name | Superseded | Replaced by Communication Architecture, though file path remains. |
| Transformation | Restricted | Too generic and overclaimed. |
| Automation | Restricted | A possible intervention context, not a public SE Ocean product. |
| Diagnosis as an unsupported conclusion | Restricted | `System Diagnostic` is the approved service name, but its claims must remain evidence-bounded and must not imply a root cause before evidence supports it. |

## 8. Future Decisions

Unresolved questions should be recorded here rather than forgotten.

| Decision | Current state | When to resolve |
| --- | --- | --- |
| Validate Problem First Read delivery and long-term pricing | Public fixed price is THB 25,000 / USD 750; no paid-pilot evidence is claimed yet. | Phase 9, after paid deliveries exist. |
| Validate specialist application visibility | AI, workflow, search, KPI, and governance remain applications inside the approved service family; Technology Adoption Kit and Applied Adoption Lab are the current public application formats. | Review every 90 days or before adding another public offer. |
| Primary and secondary navigation treatment | Resolved through the three-path navigation and contextual service/tool/footer links in the current Information Architecture. | Reopen only after evidence of navigation failure. |
| Thai service and journey naming | Founder-led bilingual implementation is live and editable through route-and-language-specific CMS fields. | Continue editorial refinement without creating competing service names. |
| Concept and tool launch timing | Resolved for current launch: supporting tools and concepts are contextual/searchable and do not compete in primary navigation. | Reopen only for a new public page family. |
| Public pricing thresholds | Resolved for the approved service family in the current positioning strategy and public service pages. | Validate commercial fit in Phase 9; price change requires synchronized public copy and metadata. |
| Legacy code and routes | Resolved through centralized canonical/redirect/quarantine registry and smoke coverage; historical source files may remain when middleware prevents public execution. | Recheck after route or service migration. |
| Phase 5 filename | Intentionally retained as a historical path; its status header points to the current communication source. | Rename only if repository cleanup value exceeds reference breakage. |
| Analytics provider | Explicitly deferred. Local provider-neutral vocabulary is allowed; no third-party transmission is approved. | Phase 9 only after consent, retention, deletion, and PII boundaries are approved. |
| Email notification provider | Explicitly deferred. Telegram storage-first notification is verified and sufficient for launch. | Revisit only if operational monitoring shows a need. |
| EmDash admin authentication | Resolved and verified in production through configured GitHub OAuth and the approved admin identity. | Reopen only for a provider or auth architecture change. |
| Technical Decision Register launch entries | Resolved. Required TDR entries are approved or explicitly deferred and Phase 8 is closed. | Reopen per decision, not by sprint, during Phase 9. |

## 9. Validation Checklist

Before any phase begins, verify:

| Check | Required answer |
| --- | --- |
| Is every dependency approved? | Yes |
| Has this roadmap been reviewed first? | Yes |
| Has this roadmap been updated with latest approvals and revisions? | Yes |
| Have terminology changes been synchronized? | Yes |
| Does the phase align with the latest Business Architecture? | Yes |
| Does the phase align with the latest Product Architecture where relevant? | Yes |
| Does the phase contradict any previous approved decision? | No |
| Are official names from Naming Authority being used? | Yes |
| Are superseded names avoided or marked as superseded? | Yes |
| Is the phase staying within scope? | Yes |
| If beginning Phase 7, has Phase 6.5 been completed and approved? | Yes |

If any required answer fails, stop and update the roadmap before continuing.

## 10. Governance Rules

This roadmap is the constitutional document of the redesign program.

No phase may:

- use outdated terminology;
- ignore approved architectural decisions;
- invent conflicting concepts;
- rename approved products without ADR update;
- contradict previous phases;
- skip dependency validation;
- proceed when dependencies are unapproved;
- treat website pages as service catalog pages;
- collapse Communication Architecture back into website copy only;
- treat Experience Design System as simple UI styling;
- begin Development Architecture before Design Validation & Readiness Review is approved;
- begin Phase 7 with implementation code instead of current-state technical audit;
- implement before Development Architecture;
- create final page copy before Communication Architecture approval;
- create sales pressure inconsistent with the business foundation.

Every phase must:

- review this roadmap before beginning work;
- state its approved dependencies;
- use official terminology;
- respect Naming Authority;
- update the Change Log when revised or approved;
- add ADRs for significant decisions;
- stop at its Phase Gate until reviewed and approved.

Governance principle:

> The roadmap must remain synchronized until the SE Ocean redesign program is fully completed.
