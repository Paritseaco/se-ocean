import { cmsData, type WebsiteLibrary } from '../lib/website-content';
export type DecisionLang = "en" | "th";

export type Localized = Record<DecisionLang, string>;

export type DecisionItem = {
	title: Localized;
	body: Localized;
	titleAttrs?: Record<string, unknown>;
	bodyAttrs?: Record<string, unknown>;
};

export type DecisionSection = {
	key?: string;
	kicker: Localized;
	title: Localized;
	body: Localized;
	items?: DecisionItem[];
	kickerAttrs?: Record<string, unknown>;
	titleAttrs?: Record<string, unknown>;
	bodyAttrs?: Record<string, unknown>;
};

export type DecisionPage = {
	slug: string;
	title: Localized;
	description: Localized;
	kicker: Localized;
	headline: Localized;
	lede: Localized;
	decisionState: Localized;
	sections: DecisionSection[];
	ctaLabel: Localized;
	ctaHref: Localized;
	secondaryCtaLabel?: Localized;
	secondaryCtaHref?: Localized;
	kickerAttrs?: Record<string, unknown>;
	headlineAttrs?: Record<string, unknown>;
	ledeAttrs?: Record<string, unknown>;
	decisionStateAttrs?: Record<string, unknown>;
};

export const decisionPrinciples = cmsData<WebsiteLibrary["decision-architecture"]["decisionPrinciples"]>("decision-architecture", "decisionPrinciples", true);

export const decisionGates = cmsData<WebsiteLibrary["decision-architecture"]["decisionGates"]>("decision-architecture", "decisionGates", true);

export const problemPages: DecisionPage[] = cmsData<DecisionPage[]>("decision-architecture", "problemPages", true);

export const workFormats: DecisionPage[] = cmsData<DecisionPage[]>("decision-architecture", "workFormats", true);

export const standalonePages: Record<string, DecisionPage> = cmsData<Record<string, DecisionPage>>("decision-architecture", "standalonePages", false);

export function pathFor(lang: DecisionLang, path: string) {
	return lang === "en" ? `/en${path === "/" ? "" : path}` : path;
}

export function getProblem(slug: string | undefined) {
	return problemPages.find((page) => page.slug === slug);
}

export function getWorkFormat(slug: string | undefined) {
	return workFormats.find((page) => page.slug === slug);
}
