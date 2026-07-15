# SE Ocean Technical Decision Register

Status: Launch decisions closed — Phase 9 decisions reopen only when required
Date: 15 July 2026
Mode: Production decision control
Purpose: Record technology-specific implementation decisions before and during build

Phase 8 is approved with conditions.

Conditional implementation priority:

1. Apply form backend.
2. Telegram notification.
3. Backend submission visibility.
4. Admin/auth login fix using GitHub as the initial admin login method.

Broader page migration must not begin until this foundation is working.

The architecture phase is complete.

Implementation may begin only after the required technical decisions for the first implementation workstream are approved or explicitly deferred.

This register does not create new architecture.

It records implementation decisions that are technology-specific and must remain traceable to approved architecture, approved ADRs, and the implementation backlog.

## Decision Rules

- Every technology-specific implementation decision must be recorded here before code is written.
- If a decision changes architecture, creates a new provider dependency, changes auth, changes data ownership, changes public routes, changes pricing visibility, or changes the approved stack, it must also become an ADR in `docs/se-ocean-master-roadmap.md`.
- If a decision only selects an implementation detail inside approved Phase 8 scope, it can be approved in this register without creating a new ADR.
- No secrets, tokens, passwords, chat IDs, private submission content, or personal data may be recorded in this document.
- Decisions may be approved sprint by sprint. Later-sprint decisions do not block Sprint 1 unless they affect Sprint 1 work.
- Implementation must stop if a task reaches a Pending or ADR Required technical decision.

## Decision Statuses

| Status | Meaning |
| --- | --- |
| Approved | Decision is approved for implementation. |
| Pending Approval | Decision must be approved before its dependent task begins. |
| Deferred | Decision is intentionally postponed and cannot be implemented until reopened. |
| ADR Required | Decision cannot proceed until a formal ADR is added to the Master Roadmap. |
| Not Required | Decision is not needed for current launch scope. |

## Approved Technical Baseline

| Decision ID | Technical decision | Status | Source architecture | ADR reference | Applies to | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| TDR-001 | Use the existing EmDash / Astro / Cloudflare stack as the implementation substrate. | Approved | `docs/se-ocean-development-architecture.md`; `docs/se-ocean-master-roadmap.md` | ADR-010 | All sprints | Any platform migration requires a new ADR. |
| TDR-002 | Use structured EmDash content as the long-term source of truth. | Approved | `docs/se-ocean-development-architecture.md`; `docs/se-ocean-development-execution-plan.md` | ADR-011 | CMS, content, pages, SEO, search, AI knowledge | Static data may remain only as migration fallback until parity is verified. |
| TDR-003 | Use the approved domain, content lifecycle, search, and AI knowledge appendices as direct implementation inputs. | Approved | `docs/se-ocean-development-architecture.md` Appendix A-D | ADR-012 | CMS, search, related content, `llms.txt`, `ai.txt` | Implementation must not invent alternative domain objects. |
| TDR-004 | Keep canonical content pages server-rendered under the existing Astro/EmDash architecture. | Approved | `docs/se-ocean-development-architecture.md`; `AGENTS.md` | ADR-010 | Pages and templates | No client-side app routing for canonical CMS content pages. |
| TDR-005 | Use Phase 8 command chain as the launch verification baseline. | Approved | `docs/se-ocean-development-execution-plan.md`; `AGENTS.md` | ADR-010 | QA and launch | Required chain: seed validation, typecheck, build, smoke tests. |

## Required Decisions Before Sprint 1 Code

These decisions must be approved or explicitly deferred before any Sprint 1 implementation task writes code.

| Decision ID | Technical decision required | Status | Required before task | Source architecture | ADR reference | Approval requirement | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| TDR-006 | Route registry implementation location and shape. | Approved | S1-T05 | `docs/se-ocean-information-architecture.md`; `docs/se-ocean-development-architecture.md`; `docs/se-ocean-development-execution-plan.md` | ADR-001; ADR-010; ADR-011 | Approved typed TypeScript route registry in `src/lib/route-registry.ts`, consumed by sitemap/SEO, redirects, and tests over time. | Must remain one source of truth for canonical, Thai, redirect, noindex, and sitemap behavior. |
| TDR-007 | Redirect registry integration path. | Approved | S1-T06 | `docs/se-ocean-information-architecture.md`; `docs/se-ocean-development-execution-plan.md` | ADR-001; ADR-010 | Approved shared TypeScript redirect registry consumed by Astro middleware first, with optional generated `_redirects` later if needed. | Must avoid redirect chains, loops, and sitemap conflicts. |
| TDR-008 | Legacy booking/payment route treatment for implementation. | Approved | S1-T04; S1-T06 | `docs/se-ocean-development-architecture.md`; `docs/se-ocean-development-execution-plan.md` | ADR-010 | Approved quarantine: no primary nav, no sitemap, noindex/private route status, preserve backend data until commercial decision. | Must not expose unapproved commercial flow. |
| TDR-009 | Admin/auth implementation path. | Approved | S1-T08; S3-T12 | `docs/se-ocean-development-architecture.md`; `docs/se-ocean-development-execution-plan.md`; `docs/se-ocean-architecture-governance.md` | ADR-010 | Approved native EmDash OAuth path with GitHub as the initial admin login method. Runtime foundation prepares the admin identity for the GitHub account email `hello@paritsea.co`; custom auth requires ADR. | Must solve backend access without setup-loop regression. |
| TDR-010 | Apply form operational storage path. | Approved | S1-T09; S2-T06; S3-T10 | `docs/se-ocean-copywriting-system.md`; `docs/se-ocean-development-architecture.md`; `docs/se-ocean-development-execution-plan.md` | ADR-007; ADR-010; ADR-011 | Approved formal D1 + EmDash collection storage for Context Submissions, preserving runtime self-healing as compatibility fallback. | Must store before notifying and must not lose submissions if notification fails. |
| TDR-011 | Telegram notification configuration path. | Approved | S1-T09; S3-T10 | `docs/se-ocean-development-architecture.md`; `docs/se-ocean-development-execution-plan.md` | ADR-007; ADR-010 | Approved Telegram-only for launch, after successful storage, with notification status recorded in database; optional email deferred. | Never record the token or chat ID here. Production send uses bounded retry and timeout behavior so transient Telegram latency does not erase stored submissions. |

## Sprint 2 Technical Decisions

| Decision ID | Technical decision required | Status | Required before task | Source architecture | ADR reference | Approval requirement | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| TDR-012 | CMS schema implementation shape for approved collections. | Approved | S2-T01 | `docs/se-ocean-development-architecture.md`; `docs/se-ocean-development-execution-plan.md` | ADR-011; ADR-012 | Approved EmDash collection fields with locale, SEO, relationship, visibility, and lifecycle-compatible fields defined through the validated seed. | Code fallback is retained only where it protects availability or founder editing; it must not create competing service categories. |
| TDR-013 | Content lifecycle implementation method. | Approved | S2-T07 | `docs/se-ocean-development-architecture.md` Appendix B; `docs/se-ocean-development-execution-plan.md` | ADR-011; ADR-012 | Approved native EmDash status, visibility, published/update fields, plus documented operating rules where the current admin does not expose a richer editorial state machine. | Launch content is public/published; archive and retire actions must preserve redirect and evidence boundaries. |
| TDR-014 | CMS source migration strategy. | Approved | S2-T08; S2-T09; S2-T10 | `docs/se-ocean-development-execution-plan.md`; `docs/se-ocean-development-architecture.md` | ADR-011 | Approved CMS override with typed code fallback until field-level parity is verified. Primary bilingual journey records have production parity and fallback remains a resilience layer. | Do not remove fallback mechanically or overwrite founder-reviewed Thai copy during migration. |

## Sprint 3 Technical Decisions

| Decision ID | Technical decision required | Status | Required before task | Source architecture | ADR reference | Approval requirement | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| TDR-015 | Component naming and mapping for approved UX components. | Approved | S3-T01; S3-T02 | `docs/se-ocean-ux-architecture.md`; `docs/se-ocean-experience-design-system.md`; `docs/se-ocean-development-execution-plan.md` | ADR-001; ADR-003; ADR-011 | Approved production component names may differ from planning labels when purpose, hierarchy, accessibility, and boundary behavior remain traceable. | Public labels remain buyer-readable and do not expose internal component vocabulary. |
| TDR-016 | Portable content rendering approach. | Approved | S3-T01; S3-T04-S3-T08 | `docs/se-ocean-development-architecture.md`; `AGENTS.md` | ADR-010; ADR-011 | Approved EmDash Portable Text rendering through supported UI wrappers, with server-rendered pages, image-object handling, and cache hints on CMS-query routes. | New block types require supported EmDash behavior or a separately approved plugin; do not invent unsupported CMS features. |
| TDR-017 | Apply form validation and anti-abuse approach. | Approved | S3-T09; S3-T10 | `docs/se-ocean-development-architecture.md`; `docs/se-ocean-development-execution-plan.md` | ADR-007; ADR-010 | Approved server-side validation for required fields, email shape, bounded text lengths, approved/legacy inquiry interests, and SESSION KV rate limiting when available. | No third-party anti-spam provider is used in launch scope. Invalid submissions fail safely; valid submissions store before notification. |
| TDR-018 | Email notification decision. | Deferred | S3-T10 | `docs/se-ocean-master-roadmap.md`; `docs/se-ocean-development-architecture.md`; `docs/se-ocean-development-execution-plan.md` | ADR-010 | Email notification provider selection is explicitly deferred. Launch notification path is Telegram-only under TDR-011. | New email provider dependency requires reopening this TDR and may require ADR if it changes data handling. |

## Sprint 4 Technical Decisions

| Decision ID | Technical decision required | Status | Required before task | Source architecture | ADR reference | Approval requirement | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| TDR-019 | Search implementation approach. | Approved | S4-T01 | `docs/se-ocean-information-architecture.md`; `docs/se-ocean-development-architecture.md` Appendix C; `docs/se-ocean-development-execution-plan.md` | ADR-011; ADR-012 | Approved server-rendered public search from canonical public collections, with filters by content type, decision state, problem category, and topic cluster. | Excludes private, legacy, proposal, booking, and admin content. |
| TDR-020 | Related-content resolver approach. | Approved | S4-T02 | `docs/se-ocean-development-architecture.md` Appendix C; `docs/se-ocean-development-execution-plan.md` | ADR-003; ADR-011; ADR-012 | Approved explicit-first relationships with fallback only when shared decision context, problem pattern, work format, or topic evidence exists. | Related work must not become service recommendations without decision context. |
| TDR-021 | SEO metadata generation approach. | Approved | S4-T03; S4-T04 | `docs/se-ocean-information-architecture.md`; `docs/se-ocean-development-execution-plan.md` | ADR-001; ADR-011; ADR-012 | Approved route/content-derived metadata source, explicit canonical/social tags, and sitemap hreflang alternates from the canonical route registry. `/sitemap.xml` is the only submitted sitemap; historical sitemap endpoints must permanently redirect to it. | Must avoid duplicate canonical sources. |
| TDR-022 | Structured data implementation approach. | Approved | S4-T05 | `docs/se-ocean-development-architecture.md`; `docs/se-ocean-development-execution-plan.md` | ADR-011; ADR-012 | Approved conservative schema for Organization, WebSite, WebPage, Article, FAQPage, CreativeWork, and Service where supported by actual page content. | Service schema must remain conservative and not create catalog behavior. |
| TDR-023 | AI knowledge file generation approach. | Approved | S4-T06; S4-T07 | `docs/se-ocean-development-architecture.md` Appendix D; `docs/se-ocean-development-execution-plan.md` | ADR-012 | Approved shared knowledge registry feeding `knowledge.json`, `llms.txt`, and `ai.txt` from canonical public entities and approved architecture concepts. | Must use human-reviewed canonical content only and exclude private records. |
| TDR-024 | Analytics provider or explicit deferral. | Provider deferred; local vocabulary approved | S4-T08 | `docs/se-ocean-master-roadmap.md`; `docs/se-ocean-development-architecture.md`; `docs/se-ocean-development-execution-plan.md`; `docs/se-ocean-positioning-and-service-strategy-2026.md` | ADR-010 | Provider selection remains deferred to Phase 9 / Optimization. A provider-neutral, local-only `window.dataLayer` bridge may emit approved public route/event vocabulary; no third-party script or off-site transmission is allowed until consent, retention, and deletion rules are approved. | Never send context-submission content or PII to analytics. Reopen before adding a provider or network transport. |
| TDR-025 | Performance implementation choices. | Approved | S4-T09 | `docs/se-ocean-development-architecture.md`; `docs/se-ocean-experience-design-system.md`; `docs/se-ocean-development-execution-plan.md` | ADR-010; ADR-011 | Approved current launch approach: server-rendered CMS pages, EmDash cache hints on CMS-query pages, response cache headers for machine-readable files, Cloudflare image handling through the adapter, font preconnect/display-swap, and no third-party analytics payload at launch. | Vite chunk-size warning is recorded as a future optimization unless it becomes a build or UX blocker. Must preserve server-rendered CMS page behavior. |

## Sprint 5 Technical Decisions

| Decision ID | Technical decision required | Status | Required before task | Source architecture | ADR reference | Approval requirement | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| TDR-026 | Smoke-test implementation approach. | Approved | S5-T01 | `docs/se-ocean-development-architecture.md`; `docs/se-ocean-development-execution-plan.md` | ADR-010; ADR-011; ADR-012 | Approved canonical route/API coverage using `astro preview`: English/Thai decision-first routes, legacy redirects, sitemap, robots, `llms.txt`, `ai.txt`, `knowledge.json`, private/noindex route checks, admin redirect check, and safe inquiry API contracts. | `npm run test:smoke` is now a valid launch gate after `npm run build`. The valid local inquiry confirms storage and fail-safe notification status without requiring production Telegram secrets. |
| TDR-027 | Deployment binding verification approach. | Approved | S5-T08 | `docs/se-ocean-development-architecture.md`; `docs/se-ocean-development-execution-plan.md` | ADR-010 | Approved verification method: `wrangler whoami`, config review, secret-name presence check only, remote D1 read checks, production admin/OAuth redirect checks, and final command-chain verification before any deploy. | Do not record secret values. Production deploy still requires explicit user approval after readiness report. |
| TDR-028 | Rollback procedure approval. | Approved | S5-T09 | `docs/se-ocean-development-execution-plan.md`; `docs/se-ocean-architecture-governance.md` | ADR-010 | Approved rollback path: revert to previous known-good Worker deployment, restore prior redirect behavior if needed, disable search/related features only if runtime-breaking, and preserve Apply data before any database action. | Never drop or delete inquiry records as a rollback shortcut. Export/snapshot D1 before schema-affecting rollback work. |
| TDR-029 | Post-launch monitoring implementation approach. | Approved | S5-T11 | `docs/se-ocean-development-execution-plan.md`; `docs/se-ocean-architecture-governance.md` | ADR-010; ADR-012 | Approved monitoring rhythm: first 24 hours, first week, first month, and quarterly checks covering routes, redirects, sitemap, Apply, Telegram status, admin login, D1 errors, related links, Search Console, AI/search snippets, and local event vocabulary integrity. | Provider remains deferred under TDR-024; monitoring must not depend on third-party analytics or require a network event collector. |

## ADR Escalation Rules

Create or update an ADR before implementation if a technical decision:

- changes the approved stack;
- adds a new external provider;
- changes authentication architecture;
- changes public route architecture;
- changes where canonical content lives;
- changes data privacy or submission handling;
- introduces client-side app routing for canonical content;
- changes commercial visibility behavior;
- creates a new work format, service, product, or public page type;
- contradicts the Master Roadmap, Architecture Governance, or Phase 8.

## Current Implementation Gate

Phase 8 is complete and live. The closeout evidence is recorded in `docs/se-ocean-program-closeout-2026.md`.

Sprint 5 gate result:

1. Technical Decision Register remains the required decision record.
2. Foundation runtime decisions TDR-006 through TDR-011 are approved.
3. Apply validation and email deferral decisions TDR-017 and TDR-018 are resolved for launch scope.
4. Sprint 4 decisions TDR-019 through TDR-025 are approved or deferred as recorded.
5. Smoke-test launch gate TDR-026 is approved after canonical route/API coverage passed.
6. Deployment binding verification, rollback procedure, and post-launch monitoring approaches are approved under TDR-027 through TDR-029.

Sprint 5 is closed. Reopen this register only for a Phase 9 decision, a new provider or product, an architecture change, or a production issue that changes an approved implementation boundary.
