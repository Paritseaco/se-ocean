import { cmsData, type WebsiteLibrary } from '../lib/website-content';
export type ProblemLanguageLang = "en" | "th";

export type ProblemLocalizedText = Record<ProblemLanguageLang, string>;
export type ProblemLocalizedList = Record<ProblemLanguageLang, string[]>;

export type ProblemLanguagePattern = {
	slug: string;
	order: number;
	category: ProblemLocalizedText;
	title: ProblemLocalizedText;
	/** Search-facing title; keep the on-page title readable rather than keyword-stuffed. */
	seoTitle?: ProblemLocalizedText;
	privateTruth: ProblemLocalizedText;
	scene: ProblemLocalizedText;
	thingsPeopleSay: ProblemLocalizedList;
	visible: ProblemLocalizedList;
	possibleTensions: ProblemLocalizedList;
	notYetProven: ProblemLocalizedList;
	decisionAtRisk: ProblemLocalizedText;
	evidenceQuestions: ProblemLocalizedList;
	wrongActionCost: ProblemLocalizedText;
	recommendedStart: "problem-first-read" | "system-diagnostic" | "system-architecture" | "implementation-stewardship";
};

export const problemLanguagePatterns: ProblemLanguagePattern[] = cmsData<ProblemLanguagePattern[]>("problem-language", "problemLanguagePatterns", true);

export const homepagePrivateTruths: ProblemLocalizedText[] = cmsData<ProblemLocalizedText[]>("problem-language", "homepagePrivateTruths", true);

export const legacyProblemAliases: Record<string, string> = cmsData<Record<string, string>>("problem-language", "legacyProblemAliases", false);

export function getProblemLanguage(slug: string | undefined) {
	const canonicalSlug = slug ? legacyProblemAliases[slug] || slug : undefined;
	return problemLanguagePatterns.find((pattern) => pattern.slug === canonicalSlug);
}
