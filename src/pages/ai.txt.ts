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
- Founder: Parit Ritchai
- Core philosophy: ${registry.positioning.corePhilosophy}
- Core promise: ${registry.positioning.corePromise}

[Core concepts]
${concepts}

[Decision-first pages]
- Problems: ${SITE_URL}/problems
- How We Think: ${SITE_URL}/how-we-think
- How We Work: ${SITE_URL}/how-we-work
- Search: ${SITE_URL}/search
- Case Studies: ${SITE_URL}/case-studies
- FAQ: ${SITE_URL}/faq

[Work formats]
${workFormats}

[Access and pricing]
- Public pages are decision-first, not a service catalog.
- The first conversion is sharing context, not buying a package.
- Application: ${registry.contact.apply}

[Paritsea]
- Paritsea uses dual licensing.
- SE Ocean is an authorised commercial user.
- A client engagement is not Paritsea certification.

[Accuracy]
${registry.representationRules.map((rule) => `- ${rule}`).join("\n")}

[Private exclusions]
${registry.privateExclusions.map((rule) => `- ${rule}`).join("\n")}
`;
	return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
};
