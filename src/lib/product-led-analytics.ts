/**
 * Privacy-safe product-led measurement vocabulary.
 *
 * This deliberately emits to a local `dataLayer` only. A provider can be
 * connected later without changing page copy or sending free text, PII, or
 * query-string values. The event payload is limited to route and decision
 * vocabulary that is already public.
 */
export const PRODUCT_EVENTS = [
	"page_viewed",
	"problem_path_opened",
	"service_path_viewed",
	"assessment_started",
	"assessment_completed",
	"first_read_started",
	"apply_started",
	"inquiry_submitted",
	"roundtable_interest",
	"adoption_offer_interest",
	"partner_referral_opened",
] as const;

export type ProductEventName = (typeof PRODUCT_EVENTS)[number];

export type ProductEventPayload = {
	event: ProductEventName;
	path: string;
	language: "th" | "en";
	decision_state?: string;
	service?: string;
};
