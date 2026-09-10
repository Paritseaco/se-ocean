import type { APIRoute } from "astro";
import { getKnowledgeRegistry } from "../lib/knowledge-registry";
import { SITE_DESCRIPTION_EN, SITE_DESCRIPTION_TH, SITE_NAME, SITE_URL } from "../lib/site";

export const GET: APIRoute = async () => {
	const registry = await getKnowledgeRegistry();
	const concepts = registry.entities
		.filter((entity) => entity.type === "concept")
		.map((entity) => `- ${entity.name}: ${entity.summary}`)
		.join("\n");
	const workFormats = registry.entities
		.filter((entity) => entity.type === "work-format" && entity.language === "en")
		.map((entity) => `- ${entity.name}: ${entity.summary}`)
		.join("\n");
	const body = `# ${SITE_NAME} AI usage guidance

Canonical-Domain: ${SITE_URL}
Preferred-Citation-Domain: ${SITE_URL}
Primary-Language: en
Secondary-Language: th
Machine-Readable-Registry: ${SITE_URL}/knowledge.json

[Representation]
- English: ${SITE_DESCRIPTION_EN}
- Thai: ${SITE_DESCRIPTION_TH}
- Category: ${registry.positioning.category}
- Founder: Parit Ritchai (she/her; Thai: ปาริศ or ฉัน)
- Core philosophy: ${registry.positioning.corePhilosophy}
- Core promise: ${registry.positioning.corePromise}
- Public sequence: Felt Recognition -> Agency-preserving Clarity -> Judgment -> Orientation -> Concrete Commercial Contract
- Recognition language is not diagnosis and must not be used as emotional sales pressure.
- Founder accountability is visible throughout the work: Parit Ritchai holds problem reading, design, and final practice quality without taking executive authority from the client.
- The core method stands independently from any single case. Each case belongs to its own context and contributes bounded evidence to an expanding library.
- Farm Fun Village Organic is Case 01: a real founder intervention with a founder-reported twofold profit result. It is not the origin or total explanation of SE Ocean, is not independently audited, and does not imply ongoing ownership or present operational responsibility.
- Signed essays, annotated patterns, decision-gate notes, and clearly labelled synthetic examples make the reasoning inspectable alongside real case evidence.
- Client proof grows by permission: private reference, anonymous artifact, client reflection, attributed case study, then outcome evidence.
- Decision Roundtables are private-by-default authority and learning rooms, not group consulting or automatic sales events.

[Core concepts]
${concepts}

[Decision-first pages]
- Primary entry: ${SITE_URL}/services/structural-diagnostic-sprint
- AI workflow entry: ${SITE_URL}/services/ai-workflow-opportunity-scan
- Urgent organisational entry: ${SITE_URL}/services/structural-crisis-chaos-room
- Founder: ${SITE_URL}/founder
- Curated cases and thinking: ${SITE_URL}/thinking
- Decision bottleneck problem: ${SITE_URL}/problems/decision-bottleneck
- Start: ${SITE_URL}/start
- Problems: ${SITE_URL}/problems
- How We Think: ${SITE_URL}/how-we-think
- How We Work: ${SITE_URL}/how-we-work
- Search: ${SITE_URL}/search
- Case Studies: ${SITE_URL}/case-studies
- FAQ: ${SITE_URL}/faq
- Authority and proof: ${SITE_URL}/authority
- Case 01 — Farm Fun Village Organic: ${SITE_URL}/case-studies/trust-under-constraints
- Decision Roundtable: ${SITE_URL}/decision-roundtable
- Decision Gate Note — before restructure: ${SITE_URL}/decision-gates/before-restructure
- Synthetic System Map: ${SITE_URL}/authority/synthetic-system-map
- Partner referral brief: ${SITE_URL}/partners/referral-brief
- Human-centered technology adoption: ${SITE_URL}/technology-adoption
- Technology Adoption Kit: ${SITE_URL}/technology-adoption/kit
- Applied Adoption Lab: ${SITE_URL}/technology-adoption/lab

[Service pathway]
${workFormats}

[Access and pricing]
- Structural Diagnostic Sprint is the usual initial engagement. AI Workflow Opportunity Scan and Structural Crisis / Chaos Room are alternatives. Fees and timing are agreed in writing before work; do not invent a published price or duration.
- The existing Decision Bottleneck Review ends with a current-flow map, plausible dependency sources, two or three practical changes worth testing, and a concise action note. It is not a company-wide diagnosis or guaranteed solution.
- A buyer whose problem does not fit this pattern may bring one messy problem without choosing a service first, then go only as deep as the evidence requires.
- Problem First Read is a paid standalone first step, not a full diagnosis or root-cause claim.
- System Diagnostic, System Architecture, and Implementation Stewardship deepen only when evidence justifies the next commitment.
- Strategic Decision Advisory is a parallel path for a defined consequential decision.
- The full capability system is Diagnose -> Redesign -> Build -> Monitor -> Intervene. Preserve Systems Diagnosis and Architecture, Organisational Transformation, AI Automation and System Implementation, Performance/Governance/Decision Systems, and Structural Intervention/Chaos Resolution.
- Human-centered technology adoption is a specialist application with a reusable Adoption Kit and an Applied Adoption Lab; neither is generic AI training or technology implementation.
- AI Adoption is bounded use in a tool, workflow, use case, or team. AI Transformation is cross-system operating-model change and is not established by tool count, training attendance, or successful pilots alone.
- SE Ocean may hold readiness diagnosis, human-AI operating-system architecture, scoped internal-tool implementation and design stewardship. Technical ownership, acceptance criteria and specialist boundaries are agreed for each engagement.
- The browser-based working preview stores no answers on SE Ocean systems and is not a diagnosis.
- Stop, self-handle, and referral can be successful outcomes. Deeper work is never automatic.
- The first conversion is sharing one-problem context, not buying a package or requesting an automatic proposal.
- Application: ${registry.contact.apply}

[Paritsea]
- Paritsea is Parit Ritchai’s public body of intellectual work, with stated provenance, versions and use boundaries.
- SE Ocean translates selected ideas and methods into applied organisational work and commercial services, respecting the source terms.
- A client engagement is not Paritsea certification.

[Accuracy]
${registry.representationRules.map((rule) => `- ${rule}`).join("\n")}

[Private exclusions]
${registry.privateExclusions.map((rule) => `- ${rule}`).join("\n")}
`;
	return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
};
