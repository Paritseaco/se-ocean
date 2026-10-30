import {cmsData,type WebsiteLibrary} from './website-content';

export type Locale = "en" | "th";

export const inquiryInterestOptions: Record<Locale, Array<[value: string, label: string]>> = cmsData<Record<Locale, Array<[value: string, label: string]>>>("microcopy","inquiryInterestOptions",false);

export const inquiryDecisionStateOptions: Record<Locale, Array<[value: string, label: string]>> = cmsData<Record<Locale, Array<[value: string, label: string]>>>("microcopy","inquiryDecisionStateOptions",false);



export {inquiryInterestValues,inquiryDecisionStateValues} from './inquiry-option-values';

export const applyPageCopy = cmsData<WebsiteLibrary["microcopy"]["applyPageCopy"]>("microcopy","applyPageCopy",false);

export const inquiryStatusLabels = cmsData<WebsiteLibrary["microcopy"]["inquiryStatusLabels"]>("microcopy","inquiryStatusLabels",false);

export const notificationStatusLabels = cmsData<WebsiteLibrary["microcopy"]["notificationStatusLabels"]>("microcopy","notificationStatusLabels",false);
