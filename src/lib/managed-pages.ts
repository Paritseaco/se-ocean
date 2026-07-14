import type { DecisionLang, DecisionPage, DecisionSection, Localized } from "../data/decision-architecture";

type ManagedPageEntry = {
	data?: {
		title?: string;
		seo_description?: string;
		route_path?: string;
		canonical_path?: string;
		language?: string;
		decision_stage?: string;
		maturity_level?: string;
		realization?: string;
		next_decision?: string;
		boundary_notes?: string;
		related_pages?: unknown;
		visibility?: string;
		content_blocks?: unknown;
		hero?: unknown;
		final_cta?: unknown;
	};
	edit?: Record<string, Record<string, unknown> | undefined>;
};

type ManagedBlock = {
	key?: string;
	kicker?: string;
	eyebrow?: string;
	title?: string;
	body?: string;
	items?: Array<{ title?: string; body?: string }>;
};

const localize = (fallback: Localized, lang: DecisionLang, value?: string): Localized => ({
	...fallback,
	[lang]: value?.trim() || fallback[lang],
});

const isRecord = (value: unknown): value is Record<string, unknown> => !!value && typeof value === "object" && !Array.isArray(value);

const readHero = (entry: ManagedPageEntry, fallback: DecisionPage, lang: DecisionLang) => {
	const hero = isRecord(entry.data?.hero) ? entry.data?.hero : {};
	const h1Lines = Array.isArray(hero.h1_lines) ? hero.h1_lines.filter((item): item is string => typeof item === "string") : [];
	return {
		kicker: localize(fallback.kicker, lang, typeof hero.eyebrow === "string" ? hero.eyebrow : undefined),
		headline: localize(fallback.headline, lang, h1Lines.length > 0 ? h1Lines.join(" ") : (typeof hero.headline === "string" ? hero.headline : undefined)),
		lede: localize(fallback.lede, lang, typeof hero.lede === "string" ? hero.lede : (typeof hero.principle === "string" ? hero.principle : undefined)),
		kickerAttrs: typeof hero.eyebrow === "string" ? entry.edit?.["hero.eyebrow"] : undefined,
		headlineAttrs: h1Lines.length > 0 ? entry.edit?.["hero.h1_lines"] : undefined,
		ledeAttrs: typeof hero.lede === "string" ? entry.edit?.["hero.lede"] : undefined,
	};
};

const readSections = (entry: ManagedPageEntry, fallback: DecisionPage, lang: DecisionLang): DecisionSection[] => {
	if (!Array.isArray(entry.data?.content_blocks)) return fallback.sections;
	const sections = entry.data.content_blocks
		.filter(isRecord)
		.map((block): DecisionSection | null => {
			const value = block as ManagedBlock;
			if (!value.title || !value.body) return null;
			return {
				key: value.key,
				kicker: localize({ en: "", th: "" }, lang, value.kicker || value.eyebrow),
				title: localize({ en: value.title, th: value.title }, lang, value.title),
				body: localize({ en: value.body, th: value.body }, lang, value.body),
				kickerAttrs: entry.edit?.content_blocks,
				titleAttrs: entry.edit?.content_blocks,
				bodyAttrs: entry.edit?.content_blocks,
				items: value.items?.map((item) => ({
					title: localize({ en: item.title ?? "", th: item.title ?? "" }, lang, item.title),
					body: localize({ en: item.body ?? "", th: item.body ?? "" }, lang, item.body),
					titleAttrs: entry.edit?.content_blocks,
					bodyAttrs: entry.edit?.content_blocks,
				})),
			};
		})
		.filter((section): section is DecisionSection => section !== null);
	return sections.length > 0 ? sections : fallback.sections;
};

export const findManagedPage = (entries: ManagedPageEntry[], routePath: string, lang: DecisionLang) => {
	return entries.find((entry) => (
		entry.data?.language === lang &&
		entry.data?.route_path === routePath &&
		entry.data?.visibility !== "private"
	));
};

export const managedPageToDecisionPage = (entry: ManagedPageEntry | undefined, fallback: DecisionPage, lang: DecisionLang): DecisionPage => {
	if (!entry) return fallback;
	const hero = readHero(entry, fallback, lang);
	const finalCta = isRecord(entry.data?.final_cta) ? entry.data?.final_cta : {};
	return {
		...fallback,
		title: localize(fallback.title, lang, entry.data?.title),
		description: localize(fallback.description, lang, entry.data?.seo_description),
		kicker: hero.kicker,
		headline: hero.headline,
		lede: hero.lede,
		kickerAttrs: hero.kickerAttrs,
		headlineAttrs: hero.headlineAttrs,
		ledeAttrs: hero.ledeAttrs,
		decisionState: localize(fallback.decisionState, lang, entry.data?.decision_stage),
		decisionStateAttrs: entry.edit?.decision_stage,
		sections: readSections(entry, fallback, lang),
		ctaLabel: localize(fallback.ctaLabel, lang, typeof finalCta.cta_label === "string" ? finalCta.cta_label : undefined),
		ctaHref: localize(fallback.ctaHref, lang, typeof finalCta.cta_url === "string" ? finalCta.cta_url : undefined),
	};
};
