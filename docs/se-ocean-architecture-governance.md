# SE Ocean Architecture Governance

Status: Permanent governance layer — launch gaps reconciled
Date: 15 July 2026
Scope: Program-wide architecture verification, traceability, and readiness governance  
Source of truth dependency: `docs/se-ocean-master-roadmap.md`

This document is not a new phase.

Current-state notice: the matrices below now record the closeout state after Phase 8. Current production evidence and the remaining Phase 9 learning boundary are recorded in `docs/se-ocean-program-closeout-2026.md`.

It is the operating system that verifies whether the SE Ocean redesign program remains complete, aligned, traceable, and implementation-ready.

It checks the approved architecture against the live program state and identifies anything that has drifted after implementation.

Central principle:

> SE Ocean exists to improve organizational judgment before organizations commit to significant change.

## 1. Project Vision

The SE Ocean redesign exists to build more than a website.

It exists to create a strategic operating system for the business: a coherent foundation that connects business philosophy, commercial portfolio, information structure, user experience, communication, design, technical architecture, implementation planning, and future optimization.

The program should produce a website and backend that help visitors:

- recognize recurring organizational uncertainty;
- pause before committing people, money, systems, AI, restructuring, workflows, or transformation projects;
- understand whether they are solving the right problem;
- build shared organizational reality before change begins;
- choose the right level of engagement without being forced through a service catalog;
- start a conversation with clear expectations, boundaries, and trust.

The redesign should also give SE Ocean an internal governance system for future decisions. New pages, services, pricing, language, technical systems, and content should be evaluated against the approved architecture rather than invented ad hoc.

## 2. Success Definition

The program is done only when the website, CMS, backend, content, and operating rules express the approved architecture without drift.

Done means:

- the business foundation is clear, approved, and protected;
- the product portfolio explains what clients can buy without becoming a service menu;
- the information architecture is organized around visitor decision-making;
- the UX improves visitor judgment before asking for conversion;
- the communication system governs website copy, first conversations, referrals, proposals, boundaries, and client communications;
- the experience design system expresses calm confidence, restraint, accessibility, and decision clarity;
- development architecture preserves the approved content model, routes, CMS structure, SEO, search, forms, admin/auth, localization, performance, and analytics requirements;
- implementation planning includes migration, redirects, QA, rollback, launch, and monitoring;
- the Apply / Start a Conversation flow stores submissions reliably, makes them visible in the backend, and notifies SE Ocean appropriately;
- admin/auth allows authorized backend access without re-entering setup flow;
- future changes have governance rules, ADR rules, and naming authority.

A technically launched site is not enough. The program succeeds only if the live system improves organizational judgment and protects SE Ocean from drifting into consulting, agency, coaching, AI implementation, SEO service, or sales-funnel behavior.

## 3. Architecture Coverage Matrix

| Area | Closeout state | Current source or evidence | Continuing rule |
| --- | --- | --- | --- |
| Positioning and product | Complete for founder-led launch | Positioning strategy; public service pages | Validate comprehension and delivery fit in Phase 9 before changing the service family. |
| Information architecture and UX | Complete for launch | Current IA; route registry; responsive QA | New pages must earn a clear role and must not recreate catalog or navigation drift. |
| Communication and experience design | Complete for launch | Communication Architecture; shared design tokens and components | Founder-led CMS refinement may improve language without changing claims or evidence boundaries. |
| CMS and content lifecycle | Complete | EmDash schema, route-and-language overrides, code fallback | New route-bearing content must pass release and sitemap generation gates. |
| Routes, search, SEO, and AI discovery | Complete internally | Canonical routes, redirects, search, metadata, generated sitemap, `llms.txt`, `ai.txt`, knowledge registry | Search Console ingestion remains an external confirmation until it reports `Success`. |
| Apply, admin, and notification | Complete | Production GitHub OAuth; D1/admin records; Telegram delivery evidence | Storage must continue to precede notification; no free-text context or PII may be sent to analytics. |
| Localization, accessibility, and responsiveness | Complete for launch | Thai/English routes and CMS records; mobile, laptop, and 4K QA | Recheck after material layout, navigation, or content-structure changes. |
| Analytics | Explicitly deferred | TDR and programme closeout | No third-party provider without approved consent, retention, deletion, and data-boundary decisions. |
| Governance, release, and rollback | Active | Master Roadmap; TDR; this document; programme closeout | Seed, typecheck, build, smoke, production QA, and safe rollback remain mandatory. |

## 4. Current Traceability Matrix

| Public capability | Strategic intent | Production expression | Current boundary |
| --- | --- | --- | --- |
| Problem recognition | Give language to what leaders can feel but cannot yet explain | Problem routes, insights, tools, navigation, and case evidence | Recognition is not diagnosis and must not imply blame. |
| Problem First Read | Make the first commitment understandable without reducing depth | Fixed-scope service route, Apply intent mapping, price and output | One problem; hypotheses and evidence gaps, not a root-cause claim. |
| System Diagnostic | Find where the problem actually sits across the system | Focused and cross-system scopes, evidence-led deliverables | Depth opens from evidence, not automatic upsell. |
| System Architecture | Design only what reliable evidence says should change | Decision rights, roles, workflow, information, human-AI boundaries | Do not design speculative transformation. |
| Implementation Stewardship | Protect design integrity during delivery | Review, change-control, acceptance, and handover boundaries | SE Ocean holds design authority, not outsourced delivery ownership. |
| Strategic Decision Advisory | Support consequential decisions without taking Agency | Parallel advisory route with continuity and review boundaries | Not coaching, unlimited access, or an external decision owner. |
| Technology adoption | Integrate tools into real work without treating humans as obstacles | Adoption diagnosis, workbook, Lab/training application, role and review rules | Not generic AI training or forced tool rollout. |
| Founder-led authority | Build trust through accountable judgment before client proof is available | About, How We Think, Authority, case library, named reader on Apply | Personal authority supports the practice; it must not become mythology or overclaim evidence. |
| Product-led discovery and operations | Let visitors start from their situation and preserve their intent | Assessment/tools, service depth, direct contact, Apply, admin, notification | Conversion does not override confidentiality, stopping points, or responsible referral. |

## 5. Resolution Register

| ID | Original gate | Closeout state | Evidence or continuing rule |
| --- | --- | --- | --- |
| GOV-001 | Later-sprint Technical Decision Register entries | Resolved | Launch TDRs are approved or explicitly deferred; new binding decisions reopen the relevant TDR or require an ADR. |
| GOV-002 | Production admin/auth | Resolved | Production admin login redirects into configured GitHub OAuth and required secret bindings exist. |
| GOV-003 | Production Apply notification | Resolved | Controlled production inquiry `inq_mrm567mk_u4s6u3` stored successfully and recorded Telegram status `sent` without an error. |
| GOV-004 | Route registry, redirects, and sitemap delivery | Resolved internally; external Search Console confirmation pending | Canonical bilingual routes and legacy redirects are covered by smoke tests. The sitemap is a generated static asset with 90 HTTP 200 URLs and XSD-valid XML; Search Console accepted resubmission but has not yet changed its report to `Success`. |
| GOV-005 | CMS schema and lifecycle | Resolved | EmDash collections, route-and-language copy overrides, admin editing, and fallback content are implemented. |
| GOV-006 | Public pricing | Resolved for current portfolio | Current fixed fees, ranges, and proposal boundaries are published; later validation belongs to Phase 9. |
| GOV-007 | Analytics provider | Explicitly deferred | No third-party analytics provider may receive data until consent, retention, deletion, and PII boundaries pass a new decision gate. |
| GOV-008 | Thai naming and localization | Resolved for launch, continuously editable | Founder-led bilingual CMS editing remains available for copy refinement without changing service architecture. |
| GOV-009 | Historical Phase 5 filename | Intentional historical artifact | `se-ocean-copywriting-system.md` remains for traceability; Communication Architecture is the official phase name. |
| GOV-010 | Search, relationships, and AI knowledge files | Resolved | Search, related-content logic, `llms.txt`, `ai.txt`, and the knowledge registry are implemented and tested. |
| GOV-011 | Accessibility, responsive behavior, and performance evidence | Resolved for launch | Primary journeys passed keyboard/contrast/responsive checks, mobile and 4K overflow checks, build, and smoke tests; regression review continues after releases. |
| GOV-012 | Historical dirty-worktree warning | Closed | It was a point-in-time implementation precaution and is not an architectural gap. |

## 6. Roadmap Consistency Check

| Check | Result | Evidence | Action |
| --- | --- | --- | --- |
| Phase names match | Pass | Master Roadmap naming authority defines Phases 1-9 and Phase 6.5. | Continue using official names. |
| Dependencies match | Pass | Master Roadmap dependency map links Phase 8 to Phases 1-7. | Review dependencies before implementation. |
| Statuses match | Pass | Phase 8 is complete and live; Phase 9 monitoring and learning is active. | Reopen architecture only under the rules in the programme closeout. |
| ADR records are current | Pass | ADR-001 through ADR-012 exist, including technical ADRs and knowledge/domain architecture ADR. | Add ADR only for new technical or strategic decisions. |
| Changelog is current | Pass | The roadmap includes Phase 8 closeout and the 15 July programme reconciliation. | Record later binding changes in the roadmap and relevant ADR/TDR. |
| Terminology is consistent | Pass with minor file-name caveat | Communication Architecture is official; file path still uses copywriting-system. | No blocker. Optional future cleanup. |
| Future decisions are recorded | Pass | Current launch decisions are resolved; analytics, email, and repeatable-product infrastructure are explicitly deferred. | Reopen only when a deferred item becomes an authorized production feature. |
| Superseded names avoided | Pass | Decision Context Review, Founder Advisory as product, UI Design System, and Copywriting System as phase name are marked restricted or superseded. | Do not reintroduce in page copy or UI. |

## 7. Architecture Drift Check

| Drift risk | Current status | Evidence | Governance action |
| --- | --- | --- | --- |
| Service catalog | Controlled risk | Product, IA, UX, and validation documents repeatedly warn against service-menu behavior. | Work pages must be framed through decision states and boundaries. |
| Consulting | Controlled risk | Business Architecture defines SE Ocean as an independent organizational decision practice internally, not generic consulting. | Avoid consulting language unless category context requires it. |
| Agency | Controlled risk | Implementation Stewardship boundaries prevent delivery ownership. | Refuse language that implies outsourced execution. |
| Coaching | Controlled risk | Strategic Advisory boundaries reject reassurance and vague support. | Keep advisory tied to decision context. |
| AI implementation | Controlled risk | Technology adoption is a specialist application within the service family, not a generic implementation offer. | Do not position SE Ocean as an AI tools, prompt, automation, or chatbot vendor. |
| SEO service | Controlled risk | Search and Discovery Systems may exist as specialist capability, but SEO is not a primary business identity. | SEO implementation should serve discoverability, not redefine offer. |
| Transformation language | Controlled risk | Transformation is restricted because it invites overclaiming. | Use change, intervention, capability, and organizational judgment language instead. |
| Founder persona brand | Controlled risk | About and advisory rules prevent founder-first hero and standalone Founder Advisory product. | Founder context should support trust after relevance is established. |
| Sales funnel | Controlled risk | Conversation Architecture treats inquiry as context-sharing, not sales pressure. | CTAs should invite context, not push proposals prematurely. |

No critical drift was found in the approved architecture.

The main drift risk is implementation drift: future components, routes, page copy, or admin flows could accidentally reintroduce service catalog behavior if built without reviewing the architecture.

## 8. Implementation Readiness Check

| Requirement | Covered by Phase 8 | Closeout state | Notes |
| --- | --- | --- | --- |
| Route registry | Yes | Complete | Canonical bilingual routes and page roles are live. |
| Redirect plan | Yes | Complete | Legacy routes are verified by smoke tests. |
| CMS schema | Yes | Complete | Phase 7 domain model is implemented through EmDash. |
| Content migration | Yes | Complete for launch | Approved public content is live; future edits use CMS governance. |
| Component implementation | Yes | Complete for launch | Shared brand, navigation, button, section, and page-role patterns are implemented. |
| Apply form/backend | Yes | Complete | Storage precedes notification; admin visibility and backward mappings are verified. |
| Admin/auth | Yes | Complete | Production uses configured GitHub OAuth. |
| Search | Yes | Complete | Search and related discovery are live. |
| AI/knowledge files | Yes | Complete | `llms.txt`, `ai.txt`, metadata, sitemap, and knowledge registry are tested. |
| SEO migration | Yes | Complete internally; external confirmation pending | Canonical, hreflang, redirects, structured data, and one canonical sitemap are reconciled. Search Console processing must still be monitored until it reports `Success`. |
| Localization | Yes | Complete for launch | Thai and English preserve the same promise; founder can continue copy refinement in CMS. |
| Accessibility | Yes | Complete for launch | Primary journeys passed launch QA; regressions remain a release responsibility. |
| Performance | Yes | Complete for launch | Build and responsive checks passed; ongoing monitoring belongs to Phase 9. |
| Testing | Yes | Complete | Seed, typecheck, build, and smoke gates are mandatory before release. |
| QA | Yes | Complete for launch | Technical, content, SEO, responsive, and commercial-path evidence is recorded in closeout. |
| Launch | Yes | Complete | Production is live. |
| Rollback | Yes | Operational | Rollback rules preserve captured Apply data. |
| Monitoring | Yes | Active | Provider-neutral monitoring is active; third-party analytics remains gated. |

Phase 8 fully covers Phase 7 requirements in production. Phase 9 now governs monitoring, evidence growth, service learning, and controlled future changes.

## 9. Release Readiness Framework

### 9.1 Technical readiness

Before launch:

- production build passes;
- route registry is implemented;
- redirects are verified;
- canonical and hreflang behavior are correct;
- CMS schema is migrated;
- content queries are server-rendered and cache-aware;
- Apply form stores submissions reliably;
- backend submissions are visible to authorized users;
- admin/auth works without setup-loop regression;
- search and related-content behavior work or are intentionally deferred;
- `llms.txt` and `ai.txt` are correct if included in launch scope;
- rollback path is tested.

### 9.2 Content readiness

Before launch:

- every canonical page has approved content;
- no page reads like a service catalog;
- work-format pages include boundaries and stopping points;
- specialist pages are public only when justified by IA and Product Architecture;
- Thai and English terminology match the Naming Authority;
- case studies avoid overclaiming;
- FAQ resolves fit, boundaries, process, pricing, confidentiality, and next steps.

### 9.3 SEO readiness

Before launch:

- topic clusters and pillar pages are implemented;
- metadata follows approved hierarchy;
- redirects preserve existing value;
- canonical URLs are stable;
- bilingual hreflang is valid;
- structured data matches actual content;
- old or duplicate routes are redirected, retired, or intentionally preserved;
- search-entry pages can orient visitors independently.

### 9.4 Commercial readiness

Before a launch or material commercial release:

- Problem First Read is represented as the bounded standalone entry, not a discovery call;
- System Diagnostic, System Architecture, Implementation Stewardship, and Strategic Decision Advisory are discoverable through decision states;
- pricing visibility matches Product Architecture;
- public pricing values are approved if shown;
- proposal-only and invitation-only work is clearly bounded;
- stopping after one engagement is presented as a valid success.

### 9.5 Legal/privacy readiness

Before launch:

- Apply form includes appropriate privacy expectations;
- inquiry storage and notification handling are documented;
- legal pages are present or intentionally deferred with owner approval;
- commercial terms are aligned with proposal and pricing language;
- no confidential client claims are published without approval.

### 9.6 Operational readiness

Before launch:

- SE Ocean knows where submissions are stored;
- notifications reach the correct channel;
- backend review workflow is clear;
- wrong-fit referral/decline paths are defined;
- admin access is tested;
- post-launch monitoring owner is clear;
- issue triage and rollback ownership are clear.

### 9.7 Founder review readiness

Before launch:

- founder approves Phase 8;
- founder reviews final public portfolio representation;
- founder reviews pricing visibility;
- founder reviews Apply conversation expectations;
- founder reviews Thai and English terminology;
- founder confirms that the live site still represents organizational judgment before significant change.

## 10. Governance Rules Going Forward

### 10.1 When to update the Master Roadmap

Update `docs/se-ocean-master-roadmap.md` when:

- a phase is approved, revised, superseded, or reopened;
- a new ADR is created;
- official terminology changes;
- official product, service, page, navigation, framework, concept, or capability names change;
- a future decision is resolved;
- a new permanent governance document becomes part of the operating system;
- implementation discovers a contradiction with approved architecture.

### 10.2 When to create an ADR

Create an ADR when:

- a technical proposal cannot be traced to Business, Product, IA, UX, Communication, Experience Design, Development Architecture, or Phase 8;
- a new service, work format, pricing structure, route family, CMS model, provider, auth approach, or analytics approach is introduced;
- a previous approved decision is replaced;
- implementation requires a trade-off that changes architecture behavior;
- a future decision becomes a binding decision.

### 10.3 When to update this Governance document

Update this document when:

- Phase 8 is approved;
- implementation begins;
- a Must Fix gap is resolved;
- a new gap is discovered;
- launch readiness changes;
- an ADR affects cross-phase traceability;
- post-launch optimization creates new governance needs.

### 10.4 When to block implementation

Block implementation when:

- required Technical Decision Register decisions have not been approved or explicitly deferred;
- dependencies have not been reviewed;
- a proposed change contradicts the central principle;
- a page or component turns the site into a service catalog;
- admin/auth, form storage, or notification reliability is unclear for launch scope;
- canonical route or redirect behavior is unresolved;
- a new provider or technical dependency is introduced without ADR;
- naming conflicts with the Master Roadmap;
- implementation would publish unapproved pricing, claims, or case study details.

### 10.5 When to allow implementation

Allow implementation when:

- Phase 8 is reviewed and approved;
- all Must Fix Before Implementation gaps are resolved or explicitly scoped into the first implementation task;
- every technical decision traces to approved architecture or has an ADR;
- roadmap status is synchronized;
- route, CMS, form, admin/auth, SEO, accessibility, performance, testing, rollback, and monitoring plans are understood;
- implementation is staged with verification gates.

### 10.6 How to treat new services

New services must not be added because SE Ocean can perform them.

They must prove:

- which decision state they support;
- what organizational judgment they improve;
- whether they are gateway, core, specialist, advisory, or capability-building work;
- whether they can be purchased independently;
- what prerequisites they require;
- what SE Ocean should refuse;
- whether they should be public, semi-public, hidden, proposal-only, or invitation-only.

If approved, update Product Architecture, Master Roadmap Naming Authority, and this Governance document.

### 10.7 How to treat new pages

New pages must earn their place in the decision journey.

Before creating a page, answer:

- what visitor uncertainty does it resolve;
- what decision becomes easier;
- what page it depends on;
- what it should intentionally withhold;
- how it links to related problems, Decision Gates, work formats, insights, or case studies;
- whether it risks service catalog drift.

If approved, update IA, route registry, SEO architecture, and this Governance document.

### 10.8 How to treat new pricing

Pricing changes must reinforce positioning.

Before publishing pricing, define:

- visibility level: public fixed fee, public starting price, private range, proposal only, or invitation only;
- what expectation the price creates;
- what expectation it prevents;
- what value justifies it;
- what wrong-fit clients it filters out;
- whether it makes stopping after one engagement feel legitimate.

If pricing affects public claims, update Product Architecture or create an ADR.

### 10.9 How to treat language changes

Language changes must follow Communication Architecture.

Do not introduce language that:

- overclaims outcomes;
- implies guaranteed transformation;
- presents SE Ocean as an agency, coach, AI implementer, SEO vendor, or generic consultant;
- leads with founder mythology;
- pressures visitors into proposals before trust is earned;
- turns work formats into menu items.

Major terminology changes require Master Roadmap updates.

## 11. Final Program Health Report

Overall health score: 88 / 100

The program is strategically strong, internally aligned, and traceable across phases. The remaining risk is not architectural quality. The remaining risk is implementation discipline.

### 11.1 Critical blockers

| Blocker | Status | Action |
| --- | --- | --- |
| Internal launch blockers | Closed | Reopen only when a new service, provider, route family, data destination, or authentication model changes the approved architecture. |
| Search Console sitemap processing | External confirmation pending | The production endpoint is repaired and validated; recheck until Google changes the report from `Couldn't fetch` to `Success`. |

### 11.2 Major risks

| Risk | Impact | Action |
| --- | --- | --- |
| Implementation could drift into service catalog pages. | Weakens positioning and contradicts Business/Product Architecture. | Use UX, Communication, and Experience Design checkpoints during implementation. |
| Legacy routes and components could conflict with approved IA. | Creates duplicate, stale, or misleading pages. | Keep route registry and redirect smoke tests in every release gate. |
| Public pricing can drift from delivery reality. | Creates commercial ambiguity. | Review price and scope fit from paid Phase 9 evidence before changing public values. |
| Analytics provider remains undecided. | Reduces measurement readiness. | Keep provider-neutral monitoring until privacy and data-boundary decisions are approved. |
| Thai localization may introduce inconsistent terminology. | Weakens bilingual architecture. | Continue founder-led copy review through approved CMS surfaces. |

### 11.3 Minor risks

| Risk | Impact | Action |
| --- | --- | --- |
| Phase 5 file name does not match official phase name. | Documentation confusion only. | Optional future cleanup with roadmap update. |
| Governance and closeout documents can drift after future releases. | Future contributors may follow stale state. | Update the roadmap, closeout record, and relevant ADR/TDR together when architecture changes. |
| New AI/search features may expand scope without evidence. | Scope expansion risk. | Require a new decision gate before provider, data, or product expansion. |

### 11.4 Recommended next action

Operate Phase 9 without reopening the completed website build unnecessarily:

1. monitor Search Console until the repaired canonical sitemap reports `Success`;
2. keep seed, typecheck, build, smoke, and production checks as release gates;
3. gather paid-service comprehension and delivery evidence without treating progression as automatic success;
4. add client proof only with explicit permission and responsible anonymization;
5. reopen architecture only when a new binding product, provider, data, route, auth, or evidence decision requires it.

### 11.5 Decision

| Question | Decision |
| --- | --- |
| Is Phase 8 complete? | Yes. The approved launch implementation is live and its internal release gates pass. |
| Does Phase 8 need revision? | No current revision is required. Reopen only under the programme closeout rules. |
| What remains active? | Phase 9 monitoring and learning, plus external confirmation that Search Console has processed the repaired sitemap. |

## 12. Permanent Governance Status

This document becomes the permanent architecture governance layer for SE Ocean.

Future work must treat it as a companion to the Master Roadmap:

- the Master Roadmap is the source of truth for phases, ADRs, naming, terminology, and approvals;
- this Governance document is the program health, gap, traceability, drift, and readiness control system.

No future phase, implementation task, content change, service change, pricing change, route change, or technical decision should proceed if it contradicts either document.
