import { cmsData, type WebsiteLibrary } from '../lib/website-content';
export type Language = 'en' | 'th';

// The founder-approved business definition, shared by public orientation pages.
export const companyDescription = cmsData<WebsiteLibrary["company-positioning"]["companyDescription"]>("company-positioning", "companyDescription", false);

// Commissionable project types, shared by the home and services pages.
// These are scopes to discuss, not fixed-price packages or a required sequence.
export const projectTypes = cmsData<WebsiteLibrary["company-positioning"]["projectTypes"]>("company-positioning", "projectTypes", true);

export const workingLenses = cmsData<WebsiteLibrary["company-positioning"]["workingLenses"]>("company-positioning", "workingLenses", false);
export const entryOffers = cmsData<WebsiteLibrary["company-positioning"]["entryOffers"]>("company-positioning", "entryOffers", true);
export const capabilities = cmsData<WebsiteLibrary["company-positioning"]["capabilities"]>("company-positioning", "capabilities", false);
export const principles = cmsData<WebsiteLibrary["company-positioning"]["principles"]>("company-positioning", "principles", false);
