import { cmsData, type WebsiteLibrary } from '../lib/website-content';
import type { Language } from './company-positioning';

export const situations = cmsData<WebsiteLibrary["company-story"]["situations"]>("company-story", "situations", false);

export const capabilityStories = cmsData<WebsiteLibrary["company-story"]["capabilityStories"]>("company-story", "capabilityStories", false);

export const companyVoice: Record<Language, {headline:string; introduction:string; invitation:string}> = cmsData<Record<Language, {headline:string; introduction:string; invitation:string}>>("company-story", "companyVoice", false);
