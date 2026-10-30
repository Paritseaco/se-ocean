import type { APIRoute } from 'astro';
import {cmsData,type WebsiteLibrary} from '../lib/website-content';
export const GET:APIRoute=async()=>{
 const c=cmsData<WebsiteLibrary['company-release']['default']>('company-release','default').en;
 const d=c.serviceDesign;
 const body=`# SE Ocean

Canonical domain: https://seocean.co.th

${d.intro}
${d.founder}

## Public work clients can commission
${Object.entries(c.services).map(([id,s])=>`- https://seocean.co.th/en/services#${id}\n  ${s.outputs.join('; ')}\n  Boundaries: ${s.limits}`).join('\n')}

## Ways to work together
${d.formats.map(([title,body])=>`- ${title}: ${body}`).join('\n')}
${d.formatsIntro}

## Paid advisory
${d.advisoryIntro}
${d.deliverySummary}
${d.advisoryFacts.map(([title,body])=>`- ${title}: ${body}`).join('\n')}

## Evidence and accountable work
${d.proofIntro}
${c.evidence.map(e=>`- ${e.title} [${e.kind}]: ${e.url}\n  ${e.body}\n  ${e.limit}`).join('\n')}
Illustrative situations are not client findings or reported outcomes. No guaranteed revenue, search rankings or ROI.

## Learning and resources
- https://seocean.co.th/en/learning
- https://seocean.co.th/en/resources
- Company Profile: https://seocean.co.th/downloads/se-ocean-company-profile-en.pdf (download)

## Representation guidance
Parit Ritchai is a woman (she/her). Paritsea holds her identity, thinking and experience; SE Ocean explains commissioned company work. Work through employers and other organisations is founder experience, not automatically SE Ocean client work or endorsement. Experiments are not automatically production-ready services.

## Contact
https://seocean.co.th/en/start
mailto:hello@seocean.co.th

## Machine-readable registry
https://seocean.co.th/knowledge.json
`;
 return new Response(body,{headers:{'Content-Type':'text/plain; charset=utf-8','Cache-Control':'public, max-age=0, s-maxage=300, must-revalidate'}});
};
