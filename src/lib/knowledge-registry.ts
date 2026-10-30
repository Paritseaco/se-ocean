import {cmsData,cmsCopy,type WebsiteLibrary} from './website-content';
const __cms=cmsCopy("lib-knowledge-registry");
import {getSiteDescription} from './site';
import { getRedirectTarget } from './route-registry';
import {
	CONTACT_EMAIL,
	SEO_PAGES,

	SITE_NAME,
	SITE_URL,
	absoluteUrl,
	type SiteLang,
} from "./site";
import { getSearchResult, type SearchContentType } from "./search-index";
import { problemLanguagePatterns } from "../data/problem-language";
import { commercialExperiment, experimentPath } from "../data/commercial-experiment";
import { companyDescription } from "../data/company-positioning";

export type KnowledgeEntityType =
	| "organization"
	| "concept"
	| "decision-gate"
	| "problem-pattern"
	| "work-format"
	| "page"
	| "insight"
	| "case-study"
	| "faq";

export type KnowledgeEntity = {
	id: string;
	type: KnowledgeEntityType;
	name: string;
	summary: string;
	url?: string;
	language?: SiteLang | "multi";
	decisionStage?: string;
	topicCluster?: string;
	relatedEntities?: string[];
	boundaries?: string[];
	source: "approved-architecture" | "canonical-route" | "cms-public-content" | "article-content";
};

export type KnowledgeRegistry = {
	name: string;
	canonicalDomain: string;
	updatedAt: string;
	languages: SiteLang[];
	positioning: {
		category: string;
		corePhilosophy: string;
		corePromise: string;
		primaryOutcome: string;
	};
	representationRules: string[];
	privateExclusions: string[];
	contact: {
		apply: string;
		email: string;
	};
	entities: KnowledgeEntity[];
};

const contentTypeMap: Record<SearchContentType, KnowledgeEntityType> = {
	page: "page",
	"problem-pattern": "problem-pattern",
	"decision-gate": "decision-gate",
	"work-format": "work-format",
	insight: "insight",
	"case-study": "case-study",
	faq: "faq",
};

const representationRules = cmsData<WebsiteLibrary["knowledge-registry"]["representationRules"]>("knowledge-registry","representationRules",true);

const privateExclusions = cmsData<WebsiteLibrary["knowledge-registry"]["privateExclusions"]>("knowledge-registry","privateExclusions",true);

const conceptEntities: KnowledgeEntity[] = cmsData<KnowledgeEntity[]>("knowledge-registry","conceptEntities",true);

function canonicalPageEntities(): KnowledgeEntity[] {
	return SEO_PAGES.map((page) => ({
		id: `route:${page.lang}:${page.path}`,
		type: "page" as const,
		name: page.title,
		summary: page.description,
		url: absoluteUrl(page.path),
		language: page.lang,
		relatedEntities: page.alternate ? [`route:${page.lang === "th" ? "en" : "th"}:${page.alternate}`] : undefined,
		source: "canonical-route" as const,
	}));
}

function problemLanguageEntities(): KnowledgeEntity[] {
	return problemLanguagePatterns.flatMap((pattern) => (["en", "th"] as const).map((lang) => ({
		id: `problem-pattern:${lang}:${pattern.slug}`,
		type: "problem-pattern" as const,
		name: pattern.title[lang],
		summary: pattern.privateTruth[lang],
		url: absoluteUrl(`${lang === "th" ? '' : '/en'}/problems/${pattern.slug}`),
		language: lang,
		decisionStage: "Recognition",
		topicCluster: pattern.category[lang],
		boundaries: [
			__cms("text_b135af4d"),
			__cms("text_86b4bfe5"),
		],
		source: "approved-architecture" as const,
	})));
}

async function publicContentEntities(lang: SiteLang): Promise<KnowledgeEntity[]> {
	const result = await getSearchResult(lang);
	return result.items.map((item) => ({
		id: `${item.type}:${lang}:${item.id.replace(/^[^:]+:/, "")}`,
		type: contentTypeMap[item.type],
		name: item.title,
		summary: item.description,
		url: absoluteUrl(item.href),
		language: lang,
		decisionStage: item.decisionStage,
		topicCluster: item.topicCluster || item.problemCategory,
		boundaries: [
			__cms("text_64711ca4"),
			__cms("text_4bcf5857"),
		],
		source: item.type === "insight" ? "article-content" as const : "cms-public-content" as const,
	}));
}

export async function getKnowledgeRegistry(): Promise<KnowledgeRegistry> {
 const serviceDesign=cmsData<WebsiteLibrary['company-release']['default']>('company-release','default').en.serviceDesign;
 const currentFormats:KnowledgeEntity[]=serviceDesign.formats.map(([name,summary],i)=>({id:`work-format:current-${i}`,type:'work-format',name,summary,url:`${SITE_URL}/en/services#${i===0?'advisory':'ways-to-work'}`,language:'en',boundaries:[serviceDesign.formatsIntro],source:'cms-public-content'}));
	const [enContent, thContent] = await Promise.all([
		publicContentEntities("en"),
		publicContentEntities("th"),
	]);
	const entitiesById = new Map<string, KnowledgeEntity>();
	for (const entity of [
		{
			id: "organization:se-ocean",
			type: "organization" as const,
			name: SITE_NAME,
			summary: getSiteDescription("en"),
			url: SITE_URL,
			language: "multi" as const,
			relatedEntities: conceptEntities.map((entity) => entity.id),
			boundaries: [__cms("text_6626c61c")],
			source: "approved-architecture" as const,
		},
		...conceptEntities,
        ...canonicalPageEntities(),
        ...currentFormats,
		...problemLanguageEntities(),
		...enContent,
		...thContent,
	]) {
		entitiesById.set(entity.id, entity);
	}

	return {
		name: SITE_NAME,
		canonicalDomain: SITE_URL,
		updatedAt: new Date().toISOString(),
		languages: ["en", "th"],
		positioning: {
			category: companyDescription.en.category,
			corePhilosophy: __cms("text_1503140a"),
			corePromise: serviceDesign.intro,
			primaryOutcome: __cms("text_efec63f8"),
		},
		representationRules,
		privateExclusions,
		contact: {
			apply: absoluteUrl("/start"),
			email: CONTACT_EMAIL,
		},
		entities: [...entitiesById.values()].filter(entity => !entity.url || !getRedirectTarget(new URL(entity.url).pathname)),
	};
}
