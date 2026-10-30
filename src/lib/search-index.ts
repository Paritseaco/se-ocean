import {articleCatalog} from './article-catalog';
import {articlePath} from './locale-paths';
import {getWebsitePageIndex} from './website-page-index';
import {cmsData,cmsCopy,type WebsiteLibrary} from './website-content';
const __cms=cmsCopy("lib-search-index");
import { getRedirectTarget } from './route-registry';
import { getEmDashCollection } from "emdash";
import type { CacheHint } from "emdash";
import { getAllArticles } from "./articles";
import { byOrder, caseStudyHref, isPublicContent } from "./cms-content";
import {companyFAQs} from '../data/company-faq';
import { entryOffers } from "../data/company-positioning";
import { servicePath, servicePathway } from "../data/service-pathway";
import { problemLanguagePatterns } from "../data/problem-language";
import type { SiteLang } from "./site";

export type SearchContentType =
	| "page"
	| "problem-pattern"
	| "decision-gate"
	| "work-format"
	| "insight"
	| "case-study"
	| "faq";

export type SearchFilters = {
	query?: string;
	type?: string;
	decisionStage?: string;
	problemCategory?: string;
	topicCluster?: string;
};

export type SearchItem = {
	id: string;
	type: SearchContentType;
	typeLabel: string;
	title: string;
	description: string;
	href: string;
	decisionStage?: string;
	problemCategory?: string;
	topicCluster?: string;
	searchText: string;
};

export type SearchOption = {
	value: string;
	label: string;
};

export type SearchResult = {
	items: SearchItem[];
	filteredItems: SearchItem[];
	typeOptions: SearchOption[];
	decisionStageOptions: SearchOption[];
	problemCategoryOptions: SearchOption[];
	topicClusterOptions: SearchOption[];
	cacheHint: CacheHint;
};

type CmsEntry = {
	id: string;
	data: Record<string, unknown> & {
		status?: string;
		visibility?: string;
		language?: string;
		title?: string;
		name?: string;
		seo_description?: string;
		description?: string;
		route_path?: string;
		canonical_path?: string;
		one_line_summary?: string;
		decision_stage?: string;
		decision_state?: string;
		category?: string;
		seo_cluster?: string;
		topic_cluster?: string;
		question?: string;
		situation?: string;
		hidden_pattern?: string;
		purpose?: string;
		layer?: string;
		pricing_visibility?: string;
		context?: string;
		decision_risk?: string;
		misread_pattern?: string;
		shared_reality_created?: string;
		answer?: string;
		related_page?: string;
		related_problem?: string;
		related_work_format?: string;
		order?: number;
	};
};

const typeLabels: Record<SiteLang, Record<SearchContentType, string>> = cmsData<Record<SiteLang, Record<SearchContentType, string>>>("search-index","typeLabels",false);

const normalize = (value: unknown) => String(value ?? "").trim();
const normalizeKey = (value: unknown) => normalize(value).toLowerCase();
const richText=(value:unknown):string=>Array.isArray(value)?value.map(richText).join(' '):value&&typeof value==='object'?(typeof (value as {text?:unknown}).text==='string'?String((value as {text:string}).text):Object.values(value).map(richText).join(' ')):'';
const words = (item: SearchItem) => item.searchText.toLowerCase();
const prefixFor = (lang: SiteLang) => (lang === "th" ? '' : '/en');

function createItem(
	lang: SiteLang,
	type: SearchContentType,
	id: string,
	title: unknown,
	description: unknown,
	href: string,
	meta: Pick<SearchItem, "decisionStage" | "problemCategory" | "topicCluster"> = {},
	extra: unknown[] = [],
): SearchItem | null {
	const safeTitle = normalize(title);
	const safeDescription = normalize(description);
	if (!safeTitle || !href) return null;
	const text = [
		typeLabels[lang][type],
		safeTitle,
		safeDescription,
		meta.decisionStage,
		meta.problemCategory,
		meta.topicCluster,
		...extra,
	].map(normalize).filter(Boolean).join(" ");
	return {
		id: `${type}:${id}`,
		type,
		typeLabel: typeLabels[lang][type],
		title: safeTitle,
		description: safeDescription,
		href,
		...meta,
		searchText: text,
	};
}

function optionsFrom(items: SearchItem[], key: keyof Pick<SearchItem, "type" | "decisionStage" | "problemCategory" | "topicCluster">): SearchOption[] {
	const values = new Map<string, string>();
	for (const item of items) {
		const value = item[key];
		if (!value) continue;
		values.set(String(value), key === "type" ? item.typeLabel : String(value));
	}
	return [...values.entries()]
		.map(([value, label]) => ({ value, label }))
		.sort((a, b) => a.label.localeCompare(b.label));
}

function filterItems(items: SearchItem[], filters: SearchFilters) {
	const query = normalizeKey(filters.query);
	const type = normalize(filters.type);
	const decisionStage = normalize(filters.decisionStage);
	const problemCategory = normalize(filters.problemCategory);
	const topicCluster = normalize(filters.topicCluster);
	return items.filter((item) => {
		if (query && !words(item).includes(query)) return false;
		if (type && item.type !== type) return false;
		if (decisionStage && item.decisionStage !== decisionStage) return false;
		if (problemCategory && item.problemCategory !== problemCategory) return false;
		if (topicCluster && item.topicCluster !== topicCluster) return false;
		return true;
	});
}

async function collection(name: string) {
	try {
		return await getEmDashCollection(name, { status: "published", limit: 200, orderBy: { order: "asc" } });
	} catch {
		return { entries: [], cacheHint: {} as CacheHint };
	}
}

export async function getSearchResult(lang: SiteLang, filters: SearchFilters = {}): Promise<SearchResult> {
	const prefix = prefixFor(lang);
	const [
		pagesResult,
		gatesResult,
		casesResult,
		faqsResult,
		articleResult,
 standaloneResult,
	] = await Promise.all([
		collection("pages"),
		collection("decision_gates"),
		collection("case_studies"),
		collection("faqs"),
		getAllArticles(lang),
 getEmDashCollection('site_pages',{status:'published',limit:200}),
	]);

	const pages = ([...pagesResult.entries,...standaloneResult.entries] as unknown as CmsEntry[])
		.filter((entry) => isPublicContent(entry, lang))
		.toSorted(byOrder)
		.map((entry) => createItem(
			lang,
			"page",
			entry.id,
			entry.data.title,
			entry.data.seo_description,
			normalize(entry.data.canonical_path) || `${prefix}${normalize(entry.data.route_path)||'/'+entry.id}`,
			{
				decisionStage: normalize(entry.data.decision_stage) || undefined,
				topicCluster: normalize(entry.data.seo_cluster) || undefined,
			},
			[entry.data.route_path,richText(entry.data.rich_body)],
		));

	const problems = problemLanguagePatterns.map((pattern) => createItem(
			lang,
			"problem-pattern",
			pattern.slug,
			pattern.title[lang],
			pattern.privateTruth[lang],
			`${prefix}/problems/${pattern.slug}`,
			{
				decisionStage: lang === "th" ? __cms("text_9d34848c") : "Recognition",
				problemCategory: pattern.category[lang],
				topicCluster: pattern.category[lang],
			},
			[
				pattern.scene[lang],
				...pattern.thingsPeopleSay[lang],
				...pattern.visible[lang],
				...pattern.possibleTensions[lang],
				...pattern.notYetProven[lang],
				...pattern.evidenceQuestions[lang],
			],
		));

	const gates = (gatesResult.entries as CmsEntry[])
		.filter((entry) => isPublicContent(entry, lang))
		.toSorted(byOrder)
		.map((entry) => createItem(
			lang,
			"decision-gate",
			entry.id,
			entry.data.title,
			entry.data.question || entry.data.description,
			normalize(entry.data.related_page) || `${prefix}/problems`,
			{
				decisionStage: normalize(entry.data.decision_state) || normalize(entry.data.decision_stage) || undefined,
				problemCategory: normalize(entry.data.category) || undefined,
				topicCluster: normalize(entry.data.topic_cluster) || normalize(entry.data.category) || undefined,
			},
			[entry.data.related_problem, entry.data.related_work_format],
		));

	const workFormats = servicePathway.map((service) => createItem(
			lang,
			"work-format",
			service.slug,
			service.name[lang],
			service.short[lang],
			servicePath(service.slug, lang),
			{
				decisionStage: service.decisionState[lang],
				topicCluster: service.kind === "advisory" ? __cms("text_eb2db92a") : __cms("text_a25ee3fa"),
			},
			[
				...service.deliverables[lang],
				...service.boundaries[lang],
				service.price[lang],
			],
		));

	const caseStudies = (casesResult.entries as CmsEntry[])
		.filter((entry) => isPublicContent(entry, lang))
		.toSorted(byOrder)
		.map((entry) => createItem(
			lang,
			"case-study",
			entry.id,
			entry.data.title,
			entry.data.one_line_summary || entry.data.description || entry.data.context || entry.data.decision_improved,
			caseStudyHref(entry, lang),
			{ topicCluster: normalize(entry.data.topic_cluster) || undefined },
			[
				entry.data.situation,
				entry.data.decision_risk,
				entry.data.first_assumption,
				entry.data.misread_pattern,
				entry.data.what_se_ocean_checked,
				entry.data.shared_reality_created,
			],
		));

	const faqs = (faqsResult.entries as CmsEntry[])
		.filter((entry) => isPublicContent(entry, lang))
		.toSorted(byOrder)
		.map((entry) => createItem(
			lang,
			"faq",
			entry.id,
			entry.data.question || entry.data.title,
			entry.data.answer || entry.data.description,
			`${prefix}/faq`,
			{ topicCluster: normalize(entry.data.category) || undefined },
		));

	const insights = articleCatalog(articleResult.articles,lang).map((article) => createItem(
		lang,
		"insight",
		article.slug,
		article.title,
		article.excerpt || article.description,
		articlePath(article),
		{ topicCluster: article.targetKeyword || undefined },
		[article.kicker, ...article.summary, article.targetKeyword, ...article.secondaryKeywords,richText(article.richBody)],
	));

const currentFaqs=Object.entries(companyFAQs[lang]).flatMap(([context,section])=>section.items.map((item,index)=>createItem(lang,'faq',`company-${context}-${index}`,item.question,item.answer,`${prefix}${context==='home'?'':`/${context}`}#questions-${context}`)));
const companyItems = [
 ...getWebsitePageIndex(lang).map(page=>createItem(lang,'page',page.id,page.title,page.description,page.href)),
 ...entryOffers.map(offer=>createItem(lang,'work-format',offer.slug,offer.name,offer[lang].summary,`${prefix}/services/${offer.slug}`,{},[offer[lang].question,...offer[lang].inputs])),
 ];
    const items = [
        ...companyItems,
		...pages.filter(item => !companyItems.some(company => company?.href === item?.href)&&![`${prefix}/apply`].includes(item?.href||'')),
		...problems,
		...gates,
		...workFormats,
		...caseStudies,
		...faqs,
        ...currentFaqs,
		...insights,
	].filter((item): item is SearchItem => item !== null && !getRedirectTarget(item.href));

	const filteredItems = filterItems(items, filters);
	return {
		items,
		filteredItems,
		typeOptions: optionsFrom(items, "type"),
		decisionStageOptions: optionsFrom(items, "decisionStage"),
		problemCategoryOptions: optionsFrom(items, "problemCategory"),
		topicClusterOptions: optionsFrom(items, "topicCluster"),
		cacheHint: {tags:[...new Set([pagesResult,gatesResult,casesResult,faqsResult,articleResult,standaloneResult].flatMap(r=>r.cacheHint?.tags||[]))]},
	};
}
