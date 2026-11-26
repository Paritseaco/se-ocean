# Website business alignment and design release

20 November 2026. Owner: Parit. Business reference: ../business-foundation-2026-11/README.md.

## Diagnosis

The earlier website added three engagement options while retaining a competing 75-minute advisory offer and a workflow page that treated written outputs as additional work. The services menu, enquiry categories and CMS metadata still described the earlier broad offering. This made the first purchase ambiguous despite successful rendering.

## Implemented changes

- Rebuilt the bilingual homepage around business owners/operations teams and technical partners, with one locale-specific primary chat action and one services route.
- Replaced repeated service cards and the competing advisory offer with one set of three scopes: workflow review, bounded integration, partner work package.
- Rebuilt workflow review details: up to 60 minutes, workflow map, owners and exception handovers, missing information and next step, editable documents and one factual correction round included. No proposed test fee published.
- Rebuilt systems, operating design, new work and strategy detail routes with explicit fit, deliverables, starting inputs, scope and specialist boundaries. Existing URLs remain reachable.
- Added bilingual /partners and sitemap entries, with responsibilities, client access, payment and handover considerations.
- Updated navigation, founder introduction, footer and enquiry choices. Existing API-accepted category values retained; partner uses projects, review uses operating-design, integration uses systems.
- Prevented old CMS title/descriptor from replacing the commercial pages' explicit metadata.
- Labelled earlier company profile PDF as historical experience reference and linked to current service scopes. Original PDFs were not rewritten in this release.
- Reworked visual hierarchy: ivory/sage/ink surfaces, restrained editorial rows, larger headings, consistent reading widths, real founder photograph on mobile, clear LINE/WhatsApp identity and a contact panel that hides while privacy choice is visible.
- Replaced the home LINE OA illustration with the founder-confirmed payment-slip handover only, avoiding an implied completed SKU or payment verification system.

## Verification

Local browser checks covered both locales and ten routes at 390/1440 pixels, then 360/768/1440. Checked HTTP status, one h1, html language, horizontal overflow, and absence of the 75-minute offer on service entry/review pages. Captured and visually reviewed mobile and desktop home/services/review/contact screens. Separate intercepted-form checks covered partner selection, successful response, correct language and category payload, locale chat destination, contact-panel Escape close and mobile menu state. No real enquiry or outbound message was sent.

Production release: Cloudflare Worker version `313a9788-d09f-4eaa-9869-77848a2bd7d6`. Deployed on 20 November 2026. Live partner-form interception, chat, dock, mobile menu and bilingual service metadata checks passed. Automated viewport checks do not constitute a full screen-reader audit or proof of customer demand, inbox delivery or lead attribution.

## Source and remaining boundaries

The production source remains /Users/paritr/Documents/SE-Ocean-by-Parit/implementation and was built with build:production using the generated Cloudflare configuration. This business repository records the commercial decision and release evidence. Its source checkout has substantial pre-existing uncommitted changes; this release does not claim those changes were committed or pushed.

Original founder experience records and historical articles remain attributed to their contexts. The earlier PDF profile is labelled as a reference. LinkedIn/Facebook account updates remain pending authenticated browser tooling from the prior task.

## Founder correction 20 November 2026

Workshops and speaking must remain a visible core commercial route. Restored a primary navigation item in TH/EN, added a full learning/speaking engagement alongside review, integration and partner collaboration on home/services, and exposed separate training and speaking options in general enquiries. Speaking deep links preserve their selected category. Production version `d4f8528c-c386-45b0-a6ef-63b529d825f1`. The earlier three-scope emphasis must not be reused to obscure this established part of Parit's work.

## Live channel check 25 November 2026

The live Thai and English homepages were opened in Chrome at `https://seocean.co.th/` and `/en`. Both showed SE Ocean as the sole brand, four ways to work together (workflow review, bounded integration, workshops and speaking, partner delivery), founder attribution, and locale-specific primary contact actions (LINE for Thai, WhatsApp for English). The Thai page labelled the LINE OA payment-slip path as an implemented human review step and distinguished further automation as a possibility. This check confirms visible desktop copy and navigation; it is not a new mobile or form-submission test.

An internet text cache returned an older homepage despite the current browser showing the revised page; do not use a stale crawl as release evidence. The implementation checkout still contains historical Paritsea references in articles, attribution and intellectual-property material. Those need a source-of-truth and canonical URL review before bulk replacement; the current public homepage does not present Paritsea as a second active brand.

The earlier line saying LinkedIn and Facebook updates were pending is superseded: see `linkedin-and-facebook-profiles.md` and `facebook-posts.md` for verified platform changes and scheduled content.
