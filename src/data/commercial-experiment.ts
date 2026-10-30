import { cmsData, type WebsiteLibrary } from '../lib/website-content';
export type CommercialLanguage = "en" | "th";

type Localized<T> = Record<CommercialLanguage, T>;

export const commercialExperiment = cmsData<WebsiteLibrary["commercial-experiment"]["commercialExperiment"]>("commercial-experiment", "commercialExperiment", false);

export function experimentPath(key: keyof typeof commercialExperiment.paths, lang: CommercialLanguage) {
	return commercialExperiment.paths[key][lang];
}
