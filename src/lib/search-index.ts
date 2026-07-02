import { getEmDashCollection } from "emdash";
import type { CacheHint } from "emdash";
import { getAllArticles } from "./articles";
import { asStringArray, byOrder, caseStudyHref, isPublicContent } from "./cms-content";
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

const typeLabels: Record<SiteLang, Record<SearchContentType, string>> = {
	en: {
		page: "Page",
		"problem-pattern": "Problem pattern",
		"decision-gate": "Decision Gate",
		"work-format": "Work format",
		insight: "Insight",
		"case-study": "Case study",
		faq: "FAQ",
	},
	th: {
		page: "หน้า",
		"problem-pattern": "Problem pattern",
		"decision-gate": "Decision Gate",
		"work-format": "Work format",
		insight: "บทความ",
		"case-study": "กรณีศึกษา",
		faq: "FAQ",
	},
};

const normalize = (value: unknown) => String(value ?? "").trim();
const normalizeKey = (value: unknown) => normalize(value).toLowerCase();
const words = (item: SearchItem) => item.searchText.toLowerCase();
const prefixFor = (lang: SiteLang) => (lang === "th" ? "/th" : "");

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
		problemsResult,
		gatesResult,
		workResult,
		casesResult,
		faqsResult,
		articleResult,
	] = await Promise.all([
		collection("pages"),
		collection("problem_patterns"),
		collection("decision_gates"),
		collection("work_formats"),
		collection("case_studies"),
		collection("faqs"),
		getAllArticles(lang),
	]);

	const pages = (pagesResult.entries as CmsEntry[])
		.filter((entry) => isPublicContent(entry, lang))
		.toSorted(byOrder)
		.map((entry) => createItem(
			lang,
			"page",
			entry.id,
			entry.data.title,
			entry.data.seo_description,
			normalize(entry.data.canonical_path) || normalize(entry.data.route_path),
			{
				decisionStage: normalize(entry.data.decision_stage) || undefined,
				topicCluster: normalize(entry.data.seo_cluster) || undefined,
			},
			[entry.data.route_path],
		));

	const problems = (problemsResult.entries as CmsEntry[])
		.filter((entry) => isPublicContent(entry, lang))
		.toSorted(byOrder)
		.map((entry) => createItem(
			lang,
			"problem-pattern",
			entry.id,
			entry.data.title,
			entry.data.situation || entry.data.hidden_pattern,
			`${prefix}/problems/${entry.id}`,
			{
				decisionStage: normalize(entry.data.decision_stage) || undefined,
				problemCategory: normalize(entry.data.category) || undefined,
				topicCluster: normalize(entry.data.seo_cluster) || normalize(entry.data.category) || undefined,
			},
			[
				...asStringArray(entry.data.organizational_signals),
				...asStringArray(entry.data.decision_questions),
				entry.data.hidden_pattern,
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

	const workFormats = (workResult.entries as CmsEntry[])
		.filter((entry) => isPublicContent(entry, lang))
		.toSorted(byOrder)
		.map((entry) => createItem(
			lang,
			"work-format",
			entry.id,
			entry.data.name || entry.data.title,
			entry.data.purpose || entry.data.description,
			`${prefix}/work-with-us/${entry.id}`,
			{
				decisionStage: normalize(entry.data.decision_state) || undefined,
				topicCluster: normalize(entry.data.layer) || undefined,
			},
			[
				...asStringArray(entry.data.outcomes),
				...asStringArray(entry.data.boundaries),
				entry.data.pricing_visibility,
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

	const insights = articleResult.articles.map((article) => createItem(
		lang,
		"insight",
		article.slug,
		article.title,
		article.excerpt || article.description,
		`${prefix}/blog/${article.slug}`,
		{ topicCluster: article.targetKeyword || undefined },
		[article.kicker, ...article.summary, article.targetKeyword, ...article.secondaryKeywords],
	));

	const items = [
		...pages,
		...problems,
		...gates,
		...workFormats,
		...caseStudies,
		...faqs,
		...insights,
	].filter((item): item is SearchItem => item !== null);

	const filteredItems = filterItems(items, filters);
	return {
		items,
		filteredItems,
		typeOptions: optionsFrom(items, "type"),
		decisionStageOptions: optionsFrom(items, "decisionStage"),
		problemCategoryOptions: optionsFrom(items, "problemCategory"),
		topicClusterOptions: optionsFrom(items, "topicCluster"),
		cacheHint: pagesResult.cacheHint,
	};
}
