import { cmsData, type WebsiteLibrary } from '../lib/website-content';
export type ProblemFirstPilotLanguage = "en" | "th";

type Localized<T> = Record<ProblemFirstPilotLanguage, T>;

export const problemFirstPilot = cmsData<WebsiteLibrary["problem-first-pilot"]["problemFirstPilot"]>("problem-first-pilot", "problemFirstPilot", false);
