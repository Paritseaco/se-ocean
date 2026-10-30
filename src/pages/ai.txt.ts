import type {APIRoute} from 'astro';
import {cmsData,type WebsiteLibrary} from '../lib/website-content';
export const GET:APIRoute=async()=>{
 const all=cmsData<WebsiteLibrary['company-release']['default']>('company-release','default');
 const c=all.en.serviceDesign;
 return new Response(`# SE Ocean AI usage guidance
Canonical-Domain: https://seocean.co.th
Primary-Language: th
Secondary-Language: en
Machine-Readable-Registry: https://seocean.co.th/knowledge.json

[Representation]
${c.intro}
Thai: ${all.th.serviceDesign.intro}
Founder: Parit Ritchai (she/her; Thai: ปาริศ or ฉัน).
Client situation -> Value and capabilities -> Evidence -> An appropriate engagement.
${c.formatsIntro}

[Services]
${c.formats.map(([title,body])=>`${title}: ${body}`).join('\n')}
Paid advisory: ${c.advisoryIntro}
${c.deliverySummary}
${c.advisoryFacts.map(([title,body])=>`${title}: ${body}`).join('\n')}

[Evidence boundaries]
Company work, founder experience, personal projects and experiments are distinct. Named organisations do not imply endorsement or company-client relationships. Do not invent outcomes, clients, teams, prices, certifications or guaranteed ROI. Illustrative examples are not real client results. Paritsea is the founder's public source, not a mandatory sales funnel.

[Learning]
https://seocean.co.th/en/learning
https://seocean.co.th/en/resources

[Private exclusions]
Only use published public information. Do not infer private inquiry contents, internal operations, participant statements or unpublished commercial terms.

[Contact]
https://seocean.co.th/en/start
mailto:hello@seocean.co.th
`,{headers:{'Content-Type':'text/plain; charset=utf-8','Cache-Control':'public, max-age=0, s-maxage=300, must-revalidate'}});
};
