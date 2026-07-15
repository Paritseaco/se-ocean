# SE Ocean Phase 4 Closeout — Website Migration

Status: Complete — launch and controlled operational verification passed

Update (15 July 2026, wide-screen system): the global layout now has explicit laptop, large-desktop, and ultra-wide ceilings. At 1440px, the established 1216px content frame and 16px root scale remain unchanged. From 1600px the frame may expand to 1440px; from 2400px it is capped at 1632px with a 17px root scale and wider section rhythm. Browser QA at 3840×2160 covered Home, Apply, About, and the Case 01 detail page with no horizontal overflow. Internal reading widths remain capped so paragraphs do not become excessively long.

Update (15 July 2026, lower-friction contact and canonical sitemap): Apply now requires only name, reply email, and a one-to-three-sentence situation description. Optional organizational context is collapsed behind a disclosure control. The page and confirmation state identify Parit as the reader, email as the reply channel, and two working days as the normal response expectation. About and Apply now provide maintained relationship paths for different readiness levels: short form, direct email, YouTube listening, Paritsea Journal reading, or LinkedIn follow. Paritsea remains the source/Lens layer rather than becoming a second service CTA. WhatsApp is not presented because a standard link would expose the number in its URL, and no community is claimed before an operating model exists. `/sitemap.xml` is the only canonical sitemap; it is generated from the route and article registries before every build and served as a Cloudflare static asset rather than querying D1 at request time. The historical `/sitemap-pages.xml` permanently redirects to it, while robots and machine-readable registries continue to reference the canonical URL.

Update (15 July 2026, scalable evidence architecture): the earlier public `Origin Seed` and founding-case framing is superseded. Farm Fun Village Organic remains Case 01 with its complete narrative and evidence boundary, but no longer explains why SE Ocean exists or carries the core method across the site. `/how-we-think` is now case-independent; Home, About, Authority, the case index, AI metadata, and knowledge registry point to an expandable evidence library. A new case can be added and featured through CMS ordering without rewriting the stable method or service architecture.

Update (13 July 2026, historical): `/about` was redesigned as a single-authority practice page. The evidence routes led with the named Farm Fun Village Organic real-business intervention while distinguishing it from current client work or ongoing business ownership. The 15 July scalable-evidence update above supersedes the former `pre-SE Ocean` and primary-case framing.

Update (14 July 2026, historical Origin evidence implementation): `/case-studies` moved from a proof-card catalogue to narrative evidence. The former `Origin Seed 01` carried human tension, structural reasoning, intervention, customer reframe, outcome, and a proportionate evidence-status note. The 15 July update retains that narrative as Case 01 while removing the founding-case interpretation.

Update (14 July 2026, historical case opening and type hierarchy): the Case 01 detail page establishes cross-industry problem-solving capability before naming the chili context. Farm Fun Village Organic is the real case behind that page's principle, not the source of the whole SE Ocean method. The page uses a restrained editorial type scale, shorter line lengths, stepped chapter headings, and mobile-specific display limits.

Update (14 July 2026, case domain bridge): the Case 01 detail page includes a chapter between the transferable-capability thesis and the chili-business context. It contrasts the founder's technology, systems, human-work, and decision background with an unfamiliar food category, then reveals the common underlying structure: constraints, incomplete information, stakeholder interests, evidence, and consequential decisions.

Update (14 July 2026, chapters 01–04 continuity): the case now names the business problem before introducing product insight. Chapter 01 identifies dried and ground chili, retail-level input cost, and a category in which buyers in the encountered market had little language for meaningful brand difference. Chapter 03 frames the intervention as making hidden demand visible rather than escaping price competition: awareness, process, evidence, and a new language of value created a reason to choose that did not previously exist in the category. Chapter 04 connects that awareness to the customer's inability to inspect an already-ground product, then adds clearly labelled adjacent research on awareness gaps, aflatoxin risk, and willingness to pay for credible food-safety information. The editable `signature_sequence` field carries the revised transition.

## Purpose

Close the website migration only when the public journey, CMS editing surface, and operational interfaces agree with the approved authority-led strategy. This is not a buyer-research gate and does not require client proof.

## Acceptance audit

| Area | Current state | Closeout check |
| --- | --- | --- |
| Recognition journey | Pass — Thai and English homepage, problem hub, assessment, naming tool, and One-Problem Brief were browser-checked. The naming tool and Brief were exercised with browser-only sample text and produced the expected working-note fields without transmission. | Recheck after changing tool logic or field labels. |
| Commercial journey | Pass — Services and How We Work were browser-tested; the Problem First Read detail-to-Apply flow passed targeted production QA at 390 × 844 with no horizontal overflow or console error and preserved the selected work intent. | Recheck after changing service layout, CTA routing, or form intent mapping. |
| Founder-led authority | Pass — production Authority and Decision Gate pages retain clear `Synthetic` labels; no client proof is implied in the checked routes. | Keep this as a content review rule for new artifacts. |
| Technology adoption | Pass — production workbook confirms no-storage/browser-only language in Thai and English. | Inquiry routing remains covered by the API contract and existing application mapping. |
| CMS editing | Pass — 28 primary journey records verified in production D1; each is public/published in English and Thai. Service-detail, adoption-offer, and Decision Gate pairs are also present. | A founder-controlled safe publish/revert check remains optional; it should use a non-critical field and must not overwrite approved live Thai copy incidentally. |
| Public discoverability | Implementation pass; external confirmation pending — build/smoke and production checks cover canonical `/sitemap.xml`, the retired sitemap redirect, redirects, `llms.txt`, `ai.txt`, knowledge registry, and admin redirect. The sitemap validates against the official XSD, contains 90 same-domain URLs that each return HTTP 200, is served with `cf-cache-status: HIT`, and was accepted for resubmission by Search Console on 15 July 2026. Search Console still displayed its previous `Couldn't fetch` state immediately after resubmission. | Recheck the Search Console report after Google processes the new static response. Do not describe Search Console ingestion as successful until the report changes to `Success`. |
| Operational flows | Pass — local API contracts pass; production admin redirects into configured GitHub OAuth; authorised controlled inquiry `inq_mrm567mk_u4s6u3` stored in raw and EmDash admin surfaces and recorded Telegram status `sent` without error. | Keep the QA record; do not delete inquiry data as a cleanup shortcut. Recheck on the next real inquiry through normal operations. |

## Remaining closeout work

No internal Must Fix Phase 4 implementation item remains open. Google Search Console processing is the only outstanding external confirmation: the production response is repaired and fully validated, but the third-party report has not yet changed to `Success`. A founder-controlled CMS publish/revert exercise remains optional because production record parity and field-level editing have already been verified without overwriting approved Thai copy.

Record any later change as passed, fixed, or deferred. A deferred item must name an owner and must not contradict an approved launch claim.

## Explicitly outside Phase 4 closeout

- Buyer interviews, paid Problem First Read pilots, testimonials, case studies, and client outcome evidence.
- Analytics provider selection and network event transport.
- Checkout/download automation for Technology Adoption Kit.

These are post-launch learning or commercial decisions. They are not prerequisites for founder-led launch readiness.

## Audit note: copy parity

CMS override copy is allowed to differ from the code fallback after founder review. Automated smoke checks therefore verify page purpose, interaction controls, boundaries, and route identity rather than requiring one transient sentence to be identical in local fallback and production CMS content.
