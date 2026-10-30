import { cmsData, type WebsiteLibrary } from '../lib/website-content';
export type PracticeLang = "en" | "th";

export type Practice = {
	slug: string;
	group: "advisory" | "architecture" | "stewardship";
	name: Record<PracticeLang, string>;
	short: Record<PracticeLang, string>;
	summary: Record<PracticeLang, string>;
	duration: Record<PracticeLang, string>;
	price?: Record<PracticeLang, string>;
	foundingPrice?: Record<PracticeLang, string>;
	foundingTerms?: Record<PracticeLang, string[]>;
	fit: Record<PracticeLang, string[]>;
	deliverables: Record<PracticeLang, string[]>;
	principles?: Record<PracticeLang, string[]>;
	indexed?: boolean;
};

export const practices: Practice[] = cmsData<Practice[]>("practices", "practices", true);

export function practicePath(slug: string, lang: PracticeLang) {
	const advisory = slug === "strategic-systems" || slug === "founder-pattern";
	const base = advisory ? `/advisory/${slug}` : `/services/${slug}`;
	return lang === "en" ? `/en${base}` : base;
}

export function getPractice(slug: string) {
	const practice = practices.find((item) => item.slug === slug);
	if (!practice) throw new Error(`Unknown practice: ${slug}`);
	return practice;
}
