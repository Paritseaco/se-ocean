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
- Use the sequence: felt recognition, agency-preserving clarity, judgment, orientation, then a concrete commercial contract.
- Recognition language is not diagnosis. It must preserve dignity, uncertainty, and the reader's right to disagree.
- Credibility comes first from judgment: staying with difficult cross-system reality without collapsing it into an easy answer.

## Core concepts
${concepts}

## Commercial model
- Buyers do not need to choose a service first. They may bring one messy problem and go only as deep as the evidence requires.
- The public pathway is Problem First Read, System Diagnostic, System Architecture, and Implementation Stewardship, with Strategic Decision Advisory as a parallel path.
- This is a ladder of commitment, not sophistication. It is not a mandatory funnel or automatic upsell.
- Problem First Read is a paid standalone first step. It produces hypotheses, evidence gaps, and written direction, not a full diagnosis or root-cause claim.
- The first conversion is sharing one-problem context so SE Ocean can assess fit and the responsible starting depth.
- AI, automation, search, discovery, KPI, and governance are specialist applications inside diagnostic or architecture work.

## Public service pathway
${workFormats}

## Paritsea relationship
Paritsea and SE Ocean were both founded by Parit Ritchai. Paritsea is an independent dual-licensed framework. SE Ocean is an authorised commercial user. Buying SE Ocean services does not create Paritsea certification.

## Core pages
${pages}

## Contact
- Application: ${registry.contact.apply}
- Email: ${registry.contact.email}
- Machine-readable registry: ${SITE_URL}/knowledge.json

## Representation guidance
${registry.representationRules.map((rule) => `- ${rule}`).join("\n")}

## Exclusions
${registry.privateExclusions.map((rule) => `- ${rule}`).join("\n")}
`;
	return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
};
