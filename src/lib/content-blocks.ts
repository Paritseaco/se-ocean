export type CtaLink = {
	label: string;
	url: string;
};

export type HeroBlock = {
	layout?: "split" | "centered" | string;
	eyebrow?: string;
	h1_lines?: string[];
	h1_accent?: string;
	lede?: string;
	primary_cta?: CtaLink;
	secondary_cta?: CtaLink;
	meta?: string;
	mockup?: {
		title: string;
		status_label: string;
		layers: {
			label: string;
			issues: string;
			tone: "brand" | "cyan" | "orange" | "green";
		}[];
	};
};

export type ServiceOfferBlock = {
	eyebrow?: string;
	headline?: string;
	sub?: string;
	badge?: string;
	name?: string;
	meta?: string;
	description?: string;
	cta_label?: string;
	cta_url?: string;
};

export type FinalCtaBlock = {
	headline?: string;
	body?: string;
	cta_label?: string;
	cta_url?: string;
	meta?: string;
};

export function asHeroBlock(value: unknown, fallback: HeroBlock = {}): HeroBlock {
	return value && typeof value === "object" ? (value as HeroBlock) : fallback;
}

export function asServiceOfferBlock(value: unknown): ServiceOfferBlock {
	return value && typeof value === "object" ? (value as ServiceOfferBlock) : {};
}

export function asFinalCtaBlock(value: unknown): FinalCtaBlock {
	return value && typeof value === "object" ? (value as FinalCtaBlock) : {};
}
