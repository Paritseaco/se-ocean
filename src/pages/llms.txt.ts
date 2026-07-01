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

## Core concepts
${concepts}

## Commercial model
- Public pages are decision-first, not a service catalogue. No referral is required.
- The first conversion is sharing context so SE Ocean can assess fit, scope, and the responsible starting point.
- Work formats are decision-state support, not a service catalogue.

## Public work formats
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
