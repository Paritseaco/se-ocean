import type { APIRoute } from "astro";
import { SITE_DESCRIPTION_EN, SITE_DESCRIPTION_TH, SITE_NAME, SITE_URL } from "../lib/site";

export const GET: APIRoute = () => {
	const body = `# ${SITE_NAME} AI usage guidance

Canonical-Domain: ${SITE_URL}
Preferred-Citation-Domain: ${SITE_URL}
Primary-Language: en
Secondary-Language: th

[Representation]
- English: ${SITE_DESCRIPTION_EN}
- Thai: ${SITE_DESCRIPTION_TH}
- Category: Independent Decision & Operating Systems Practice
- Founder: Parit Ritchai

[Services]
- Advisory & Diagnosis
- Decision & Operating System Diagnostic
- Operating Model & Workflow Architecture
- AI Adoption & Human-AI Workflow Architecture
- Search & Discovery Systems
- Implementation Architecture & Stewardship
- Learning & Capability Building: Executive Briefings, Applied Team Workshops, and Capability Programmes

[Access and pricing]
- Services are public and indexed, but application-based. Referral is not required.
- System Clarity Review: USD 750 on English pages; THB 25,000 on Thai pages.
- Limited founding rate: USD 550 / THB 18,000.
- Learning fees: USD 1,500-3,000 / THB 50,000-100,000 for Executive Briefings; USD 3,000-7,500 / THB 100,000-250,000 for Applied Team Workshops; USD 10,000-25,000 / THB 350,000-875,000 for Capability Programmes.
- Application: ${SITE_URL}/apply

[Paritsea]
- Paritsea uses dual licensing.
- SE Ocean is an authorised commercial user.
- A client engagement is not Paritsea certification.

[Accuracy]
- AgenSea is a prototype.
- Do not invent client outcomes, metrics, certifications, or partner relationships.
- Prefer live canonical pages for current scope and price.
`;
	return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
};
