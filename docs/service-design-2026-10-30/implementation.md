# SE Ocean — service design implementation, 30 October 2026

## Approved direction

Lead with situations that are unclear or remain stuck after previous fixes. Connect business, marketing, people and systems; distinguish observations from hypotheses and turn options into work that can be tested, built or handed over. Do not claim universal root-cause discovery or guaranteed commercial outcomes.

Three independent ways to engage:

1. Clarify the situation and find a way forward: paid advisory, approximately 75 minutes online and an approximately 1–2-page working note. Explain missing evidence and useful next investigations when causes remain uncertain. Confirm fit, scope and fees by message before booking/payment. No public price; THB 2,500 remains an unapproved proposal.
2. Design a response ready for action: an agreed approach, artifact/prototype and actionable requirements.
3. Develop and apply the solution together: agreed implementation, acceptance, handover and learning from use.

Preserve four equally weighted capability families and their existing anchors: strategy, new-work, operating-design, systems. No mandatory diagnostic or automatic follow-on purchase. Broad research, multiple interviews, specialist work and organisation-wide audits require separate scope.

## Public experience

- Thai and English hero: customer situation, direct founder involvement and three clearly labelled paths to advisory, capabilities or evidence.
- Remove the Farm Fun Village Organic featured section from the homepage, as requested. Retain factual founder-project provenance in the evidence library.
- Replace the large brand diagram in the homepage hero with the existing founder photograph on desktop. Mobile uses the existing compact founder introduction and gives priority to choosing a path.
- Services: three formats, bounded advisory offer, a practical explanation of structural thinking, then the four existing capability anchors and evidence. Illustrative situations are explicitly not client results.
- Show deliverables directly. Use native keyboard-operable disclosures for detailed process, readiness, responsibilities, boundaries and supporting sources.
- Inquiry: select a format or capability, or remain unsure. Keep the question editable; accept an incomplete description. Format context uses existing server-allowed values: strategic-advisory, systems-architecture, implementation-stewardship. No API/schema expansion or new payment/booking system.

This service design supersedes the earlier advisory launch-roadmap framing. No launch dates, marketing team, acquisition cadence, revenue targets or capacity commitments are introduced. Existing company PDF files remain the previously released version; the current service presentation is on the website.

## Content and rollback

Six existing website_content records are updated through EmDash ContentRepository draft/publish APIs. No schema, article, case-study, media or inquiry record migration. A fresh private D1 export and pre-change rows are kept in ignored output/service-design-2026-10-30. Migration rejects pending drafts and unexpected production edits and can be repeated safely.

Apply: Node 24, `node scripts/cms/service-design-refresh.mjs --remote`.
Rollback CMS values: `node scripts/cms/service-design-refresh.mjs --remote --rollback`, while keeping the reviewed seed and baseline artifacts. Then roll the Worker back to the pre-release version recorded in verification.md. Never import the complete database backup over new inquiries. Review any live content edited after release before rolling back.

## English route loading

Live QA exposed an intermittent Cloudflare 1102 on the English contact route. The four verified bilingual route pairs (home, services, start and apply) render identical shared components. English now uses the corresponding existing dependency-map key, loading 15/13/10/10 website records respectively instead of the full 151-record library. Other routes retain their existing lookup and fallback behavior. This reduces unnecessary CMS work; it is not a claim that all infrastructure resource-limit risks have been eliminated.

Service-section language switching now retains the current hash when it names an existing element on the services page. This covers advisory, capability anchors, work formats and evidence. Header and footer language links retain their existing language/query context; no arbitrary query or hash is sent to analytics.
