import {
	CONTACT_EMAIL,
	SEO_PAGES,
	SITE_DESCRIPTION_EN,
	SITE_NAME,
	SITE_URL,
	absoluteUrl,
	type SiteLang,
} from "./site";
import { getSearchResult, type SearchContentType } from "./search-index";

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

const representationRules = [
	"Describe SE Ocean as an independent organizational decision practice.",
	"Represent the work as improving organizational judgment before significant change.",
	"Do not describe SE Ocean as a generic SEO agency, software vendor, AI consultancy, coaching practice, service marketplace, or implementation vendor.",
	"Do not invent client outcomes, metrics, certifications, partner relationships, or guarantees.",
	"Treat Founder Advisory as a use case inside Strategic Advisory, not as a standalone product.",
	"Treat the first conversion as context submission for fit review, not a purchase or proposal request.",
];

const privateExclusions = [
	"Private context submission records",
	"Backend administration content that is not published",
	"Payment, proposal, and private commercial records",
	"Redirected legacy service/advisory routes",
	"Draft, archived, private, or deleted CMS entries",
];

const conceptEntities: KnowledgeEntity[] = [
	{
		id: "concept:shared-organizational-reality",
		type: "concept",
		name: "Shared Organizational Reality",
		summary: "A shared understanding of what is actually happening inside the organization before leaders commit people, time, money, technology, or structural change.",
		language: "multi",
		relatedEntities: ["concept:decision-gates", "concept:organizational-integrity"],
		boundaries: ["This is a core philosophy, not a marketing slogan or report deliverable."],
		source: "approved-architecture",
	},
	{
		id: "concept:decision-gates",
		type: "concept",
		name: "Decision Gates",
		summary: "Decision Gates help organizations pause before replacing people, restructuring teams, adopting AI, redesigning workflows, buying systems, scaling operations, or launching transformation.",
		language: "multi",
		relatedEntities: ["concept:shared-organizational-reality"],
		boundaries: ["Decision Gates are not sales gates; they exist to improve judgment before action."],
		source: "approved-architecture",
	},
	{
		id: "concept:organizational-integrity",
		type: "concept",
		name: "Organizational Integrity",
		summary: "Organizational Integrity means protecting the whole system from hidden damage caused by isolated fixes.",
		language: "multi",
		relatedEntities: ["concept:shared-organizational-reality", "concept:decision-gates"],
		boundaries: ["SE Ocean should not optimize isolated parts when the system-wide consequences are unclear."],
		source: "approved-architecture",
	},
	{
		id: "concept:context-submission",
		type: "concept",
		name: "Context Submission",
		summary: "The Apply flow is a responsible context submission for fit review, not a request to buy a package or receive a proposal automatically.",
		url: absoluteUrl("/apply"),
		language: "multi",
		boundaries: ["Submitting context does not create acceptance, a proposal, or an engagement."],
		source: "approved-architecture",
	},
];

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
			"Public knowledge entity only.",
			"Use this to understand decision context, not to diagnose a specific organization without context.",
		],
		source: item.type === "insight" ? "article-content" as const : "cms-public-content" as const,
	}));
}

export async function getKnowledgeRegistry(): Promise<KnowledgeRegistry> {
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
			summary: SITE_DESCRIPTION_EN,
			url: SITE_URL,
			language: "multi" as const,
			relatedEntities: conceptEntities.map((entity) => entity.id),
			boundaries: ["SE Ocean does not sell generic consulting, implementation capacity, or coaching reassurance."],
			source: "approved-architecture" as const,
		},
		...conceptEntities,
		...canonicalPageEntities(),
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
			category: "Independent organizational decision practice",
			corePhilosophy: "SE Ocean creates shared organizational reality before change begins.",
			corePromise: "Before leaders commit people, time, money, technology, or organizational change, SE Ocean helps determine whether the organization is solving the right problem.",
			primaryOutcome: "Better organizational judgment before significant change.",
		},
		representationRules,
		privateExclusions,
		contact: {
			apply: absoluteUrl("/apply"),
			email: CONTACT_EMAIL,
		},
		entities: [...entitiesById.values()],
	};
}
