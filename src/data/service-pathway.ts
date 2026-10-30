import { cmsData, type WebsiteLibrary } from '../lib/website-content';
export type ServiceLang = "en" | "th";

export type LocalizedText = Record<ServiceLang, string>;
export type LocalizedList = Record<ServiceLang, string[]>;

export type ServiceScope = {
	name: LocalizedText;
	duration: LocalizedText;
	price: LocalizedText;
	description: LocalizedText;
	participants?: LocalizedText;
};

export type ServiceOutput = {
	name: LocalizedText;
	form: LocalizedText;
	use: LocalizedText;
	value: LocalizedText;
};

export type ServiceDeliveryPackage = ServiceOutput & {
	compositionNote: LocalizedText;
};

export type ServiceDeliveryMode = {
	name: LocalizedText;
	description: LocalizedText;
	pricing: LocalizedText;
	includes: LocalizedList;
};

export type ServiceCapabilitySupport = {
	included: LocalizedText;
	separate: LocalizedText;
};

export type ServicePathwayItem = {
	slug: string;
	level: string;
	kind: "gateway" | "core" | "stewardship" | "advisory";
	name: LocalizedText;
	thaiName: string;
	short: LocalizedText;
	headline: LocalizedText;
	lede: LocalizedText;
	decisionState: LocalizedText;
	feltSituation: LocalizedText;
	commission: LocalizedText;
	duration: LocalizedText;
	price: LocalizedText;
	participants: LocalizedText;
	clientOutcome: LocalizedText;
	deliveryPackage: ServiceDeliveryPackage;
	outputNote?: LocalizedText;
	for: LocalizedList;
	notFor: LocalizedList;
	inputs: LocalizedList;
	deliverables: LocalizedList;
	outputs: ServiceOutput[];
	deliveryModes?: ServiceDeliveryMode[];
	capabilityPath?: LocalizedText;
	capabilitySupport?: ServiceCapabilitySupport;
	evidenceValidity: LocalizedText;
	boundaries: LocalizedList;
	stoppingPoint: LocalizedText;
	nextDecision: LocalizedText;
	scopes?: ServiceScope[];
	specialistApplications?: LocalizedList;
};

export const publicPositioning = cmsData<WebsiteLibrary["service-pathway"]["publicPositioning"]>("service-pathway", "publicPositioning", false);

export const servicePathway: ServicePathwayItem[] = cmsData<ServicePathwayItem[]>("service-pathway", "servicePathway", true);

export const coreServicePathway = cmsData<WebsiteLibrary["service-pathway"]["coreServicePathway"]>("service-pathway", "coreServicePathway", true);

export function servicePath(slug: string, lang: ServiceLang) {
	const prefix = lang === "th" ? '' : '/en';
	return slug === "strategic-decisions" ? `${prefix}/advisory/strategic-decisions` : `${prefix}/services/${slug}`;
}

export function getService(slug: string | undefined) {
	return servicePathway.find((service) => service.slug === slug);
}
