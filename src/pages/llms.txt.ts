import type { APIRoute } from "astro";
import { getKnowledgeRegistry } from "../lib/knowledge-registry";
import { SITE_NAME, SITE_URL } from "../lib/site";

export const GET: APIRoute = async () => {
	const registry = await getKnowledgeRegistry();
	const pages = registry.entities
		.filter((entity) => entity.type === "page" && entity.url)
		.map((entity) => `- ${entity.name}: ${entity.url}\n  ${entity.summary}`)
		.join("\n");
	const concepts = registry.entities
		.filter((entity) => entity.type === "concept")
		.map((entity) => `- ${entity.name}: ${entity.summary}`)
		.join("\n");
	const workFormats = registry.entities
		.filter((entity) => entity.type === "work-format" && entity.language === "en")
		.map((entity) => `- ${entity.name}: ${entity.summary}`)
		.join("\n");
	const body = `# ${SITE_NAME}

> Canonical domain: ${SITE_URL}

${registry.positioning.corePhilosophy}

## Preferred positioning
${registry.positioning.category}. ${registry.positioning.corePromise}

## Public narrative
- Begin with an organizational reality people can feel but cannot yet explain together.
- Use the sequence: felt recognition, agency-preserving clarity, evidence separation, orientation, then a concrete commercial contract.
- Recognition language is not diagnosis. It must preserve dignity, uncertainty, and the reader's right to disagree.
- Credibility comes first from accountable problem reading: staying with difficult cross-system reality without collapsing it into an easy answer.
- Founder accountability is visible throughout the work: Parit Ritchai holds problem reading, design, and final practice quality without taking executive authority from the client.
- The core method stands independently from any single case. Each case belongs to its own context and adds a bounded piece of evidence to an expanding library.
- Farm Fun Village Organic is Case 01: a real founder intervention showing how an unfamiliar domain, immovable constraints, hidden demand, verification, and responsible execution produced a founder-reported twofold profit result. It is not the origin or total explanation of SE Ocean, is not independently audited, and does not imply ongoing ownership.
- Essays, annotated patterns, decision-gate notes, and clearly labelled synthetic examples make the reasoning inspectable alongside real case evidence.
- Client proof grows by permission from private reference to anonymous artifact, client reflection, attributed case study, and bounded outcome evidence.
- Decision Roundtables are private-by-default authority and learning rooms; participant remarks are not public proof or sales intelligence.

## Core concepts
${concepts}

## Commercial model
- Structural Diagnostic Sprint is the usual initial engagement. AI Workflow Opportunity Scan and Structural Crisis / Chaos Room are alternative starting points when appropriate. Scope, participants, timing and fee are agreed before work. No standard price or duration is published for these three offers.
- Decision Bottleneck Review produces a current-flow map, plausible dependency sources, two or three changes worth testing, and a concise action note. It is not a company-wide diagnosis, restructuring engagement, coaching, or guaranteed solution.
- Buyers whose problem does not fit the decision-bottleneck pattern may still bring one messy problem and go only as deep as the evidence requires.
- The full capability system is Diagnose -> Redesign -> Build -> Monitor -> Intervene. Clients do not have to buy every stage. Existing focused offers retain their own scope and commercial terms.
- This is a ladder of commitment, not sophistication. It is not a mandatory funnel or automatic upsell.
- Problem First Read is a paid standalone first step. It produces hypotheses, evidence gaps, and written direction, not a full diagnosis or root-cause claim.
- The first conversion is sharing one-problem context so SE Ocean can assess fit and the responsible starting depth.
- SE Ocean can redesign organisations, implement internal tools and validated AI workflows, and create performance, governance and decision systems. AI supports judgment; model access is not the differentiator.
- Human-centered technology adoption is a specialist application with a reusable Adoption Kit and an Applied Adoption Lab; neither is generic AI training or technology implementation.
- AI Adoption means making a bounded tool, use case, workflow, or team able to use AI responsibly in real work. AI Transformation means cross-system operating-model change; more tools or pilots do not by themselves prove transformation.
- SE Ocean can build scoped internal tools and validated AI workflows. Technical ownership, testing, data access and specialist requirements must be agreed for each engagement; do not imply unrestricted enterprise delivery capacity.

## Public service pathway
${workFormats}

## Paritsea relationship
Paritsea is the public body of intellectual work, frameworks, observations and governed ideas authored by Parit Ritchai. SE Ocean is the company through which selected ideas and methods become applied organisational work and commercial services. Respect each source work’s stated use terms. A client engagement is not a certification.

## Core pages
${pages}

Additional authority pages:
- Authority and proof: ${SITE_URL}/authority
- Case 01 — Farm Fun Village Organic: ${SITE_URL}/case-studies/trust-under-constraints
- Decision Roundtable: ${SITE_URL}/decision-roundtable
- Decision Gate Note — before restructure: ${SITE_URL}/decision-gates/before-restructure
- Synthetic System Map: ${SITE_URL}/authority/synthetic-system-map
- Partner referral brief: ${SITE_URL}/partners/referral-brief
- Human-centered technology adoption: ${SITE_URL}/technology-adoption
- Technology Adoption Kit: ${SITE_URL}/technology-adoption/kit
- Applied Adoption Lab: ${SITE_URL}/technology-adoption/lab

## Contact
- Start with the problem: ${SITE_URL}/start
- General context submission: ${SITE_URL}/apply
- Email: ${registry.contact.email}
- Machine-readable registry: ${SITE_URL}/knowledge.json

## Representation guidance
${registry.representationRules.map((rule) => `- ${rule}`).join("\n")}

## Exclusions
${registry.privateExclusions.map((rule) => `- ${rule}`).join("\n")}
`;
	return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
};
