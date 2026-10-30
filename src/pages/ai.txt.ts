import type { APIRoute } from "astro";
import { getKnowledgeRegistry } from "../lib/knowledge-registry";
import { getSiteDescription, SITE_NAME, SITE_URL } from "../lib/site";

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
Primary-Language: th
Secondary-Language: en
Machine-Readable-Registry: ${SITE_URL}/knowledge.json

[Representation]
- English: ${getSiteDescription("en")}
- Thai: ${getSiteDescription("th")}
- Category: ${registry.positioning.category}
- Founder: Parit Ritchai (she/her; Thai: ปาริศ or ฉัน)
- Core philosophy: ${registry.positioning.corePhilosophy}
- Core promise: ${registry.positioning.corePromise}
- Public sequence: Client situation -> Value and capabilities -> Stories and people -> Learning or conversation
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
- Commissionable work: ${SITE_URL}/services
- Start a project conversation: ${SITE_URL}/start
- AI workflow entry: ${SITE_URL}/services/ai-workflow-opportunity-scan
- Urgent organisational entry: ${SITE_URL}/services/structural-crisis-chaos-room
- Founder: ${SITE_URL}/founder
- Curated cases and thinking: ${SITE_URL}/thinking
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

[Focused work formats]
${workFormats}

[Access and pricing]
- Commission business strategy and planning, new initiatives, organisation and workflow design, or internal tools and systems. Scope, outputs, responsibilities, timing and fees are agreed before work, with no published fixed fee or duration for these project types. Structural Diagnostic Sprint, AI Workflow Opportunity Scan and Structural Crisis / Chaos Room are focused options for specific situations.
- A buyer whose problem does not fit this pattern may bring one messy problem without choosing a service first, then go only as deep as the evidence requires.
- Supporting capabilities include diagnosis, design, building, monitoring and intervention as needed. The public project types are strategy and planning, new initiatives, organisation and workflow design, and tools and systems; do not imply a compulsory diagnostic sequence.
- AI Adoption is bounded use in a tool, workflow, use case, or team. AI Transformation is cross-system operating-model change and is not established by tool count, training attendance, or successful pilots alone.
- SE Ocean may hold readiness diagnosis, human-AI operating-system architecture, scoped internal-tool implementation and design stewardship. Technical ownership, acceptance criteria and specialist boundaries are agreed for each engagement.
- The browser-based working preview stores no answers on SE Ocean systems and is not a diagnosis.
- Stop, self-handle, and referral can be successful outcomes. Deeper work is never automatic.
- The first contact can describe an idea, goal, project or situation; it is not a purchase or an automatic proposal request.
- Application: ${registry.contact.apply}

[Learning]
- Free guide: ${SITE_URL}/resources
- Corporate workshops and training: ${SITE_URL}/learning
- No scheduled course, accreditation or guaranteed outcome is claimed. Resource capture does not automatically subscribe a visitor to updates.

[Paritsea]
- Paritsea is where Parit Ritchai shares her identity, experience and thinking, alongside source work with stated provenance and use boundaries.
- SE Ocean is her company for commissioned business strategy, project development, organisation design and practical systems, respecting any source work’s terms.
- A client engagement is not Paritsea certification.

[Accuracy]
${registry.representationRules.map((rule) => `- ${rule}`).join("\n")}

[Private exclusions]
${registry.privateExclusions.map((rule) => `- ${rule}`).join("\n")}
`;
	return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
};
