import { getEmDashCollection } from "emdash";
import {
	articles as staticArticles,
	type Article,
} from "../data/articles";
import type { CacheHint } from "emdash";
import type { SiteLang } from "./site";

/**
 * Unified article source.
 *
 * Hybrid strategy:
 *   1. CMS-first: anything added via EmDash admin UI (collection "articles")
 *      becomes the canonical record for that slug.
 *   2. Static fallback: existing rich-content articles in src/data/articles.ts
 *      continue to render with their full sections/faqs structure when no
 *      CMS entry overrides them.
 *
 * Why hybrid: the static array has rich nested structure (sections,
 * paragraphs, tables, FAQs) that the CMS schema doesn't model yet.
 * Migrating those to CMS would require a richer block model. The hybrid
 * lets the user publish new posts via admin UI today without breaking
 * the 5 existing legacy posts.
 */

export type ArticleSource = "cms" | "static";

export type UnifiedArticle = Article & {
	source: ArticleSource;
	language: SiteLang;
	translationSlug?: string;
};

export interface ArticleCollectionResult {
	articles: UnifiedArticle[];
	cacheHint: CacheHint;
}

/**
 * Shape of a CMS article as stored in EmDash. Only fields we read here.
 * Field names match the seed.json `articles` collection.
 */
interface CmsArticleData {
	title?: string;
	seo_title?: string;
	description?: string;
	excerpt?: string;
	kicker?: string;
	target_keyword?: string;
	reading_time?: string;
	image?: string;
	image_alt?: string;
	published_at?: string;
	updated_at?: string;
	publishedAt?: string | Date | null;
	updatedAt?: string | Date | null;
	summary?: string;
	body?: string;
	language?: string;
	translation_slug?: string;
}

function toIsoString(value: string | Date | null | undefined): string | null {
	if (!value) return null;
	return value instanceof Date ? value.toISOString() : value;
}

/**
 * Adapt a CMS article record into the static Article shape so all
 * consumers (sitemap, blog index, blog detail) can treat both uniformly.
 *
 * Limitations:
 *   - `sections` is synthesised from a single Markdown body paragraph
 *     until the CMS schema gets a richer block model.
 *   - `faqs` is empty for CMS articles; add a sibling collection later.
 */
function adaptCmsArticle(
	slug: string,
	data: CmsArticleData,
): UnifiedArticle | null {
	const publishedAt = toIsoString(data.publishedAt) ?? data.published_at;
	const updatedAt = toIsoString(data.updatedAt) ?? data.updated_at ?? publishedAt;
	if (!data.title || !data.description || !publishedAt) return null;

	const summaryBullets = (data.summary ?? "")
		.split("\n")
		.map((line) => line.replace(/^[-*•]\s*/, "").trim())
		.filter(Boolean);

	return {
		slug,
		title: data.title,
		seoTitle: data.seo_title || data.title,
		description: data.description,
		excerpt: data.excerpt || data.description,
		kicker: data.kicker || (data.language === "en" ? "Insight" : "บทความ"),
		publishedAt,
		updatedAt: updatedAt ?? publishedAt,
		readingTime: data.reading_time || (data.language === "en" ? "5 min" : "5 นาที"),
		targetKeyword: data.target_keyword || "",
		secondaryKeywords: [],
		image: data.image || "/og-image.png",
		imageAlt: data.image_alt || data.title,
		summary: summaryBullets.length > 0 ? summaryBullets : [data.description],
		sections: [
			{
				heading: data.title,
				paragraphs: (data.body || "").split(/\n{2,}/).filter(Boolean),
			},
		],
		faqs: [],
		source: "cms",
		language: data.language === "en" ? "en" : "th",
		translationSlug: data.translation_slug || undefined,
	};
}

/**
 * Get all articles, CMS first then static.
 * CMS entries with matching slug override static.
 */
export async function getAllArticles(lang?: SiteLang): Promise<ArticleCollectionResult> {
	let cmsArticles: UnifiedArticle[] = [];
	let cacheHint: CacheHint = {};
	try {
		const result = await getEmDashCollection("articles", {
			orderBy: { published_at: "desc" },
		});
		cacheHint = result.cacheHint;
		cmsArticles = result.entries
			.map((entry) =>
				adaptCmsArticle(entry.id, entry.data as CmsArticleData),
			)
			.filter((a): a is UnifiedArticle => a !== null);
	} catch {
		// Collection may not exist yet on a fresh DB — fall back to static only.
		cmsArticles = [];
	}

	const cmsKeys = new Set(cmsArticles.map((article) => `${article.language}:${article.slug}`));
	const staticOnly: UnifiedArticle[] = staticArticles
		.filter((article) => !cmsKeys.has(`${article.language ?? "th"}:${article.slug}`))
		.map((article) => ({
			...article,
			source: "static" as const,
			language: article.language ?? "th",
		}));

	const merged = [...cmsArticles, ...staticOnly];
	// Sort by publishedAt desc (newest first).
	merged.sort((a, b) => (a.publishedAt < b.publishedAt ? 1 : -1));
	return {
		articles: lang ? merged.filter((article) => article.language === lang) : merged,
		cacheHint,
	};
}

/**
 * Look up a single article by slug. CMS first, static fallback.
 * Returns null if neither has it.
 */
export async function getArticleBySlug(
	slug: string,
	lang: SiteLang,
): Promise<{ article: UnifiedArticle | null; articles: UnifiedArticle[]; cacheHint: CacheHint }> {
	const result = await getAllArticles();
	const sameLanguage = result.articles.filter((article) => article.language === lang);
	const matched = sameLanguage.find((article) => article.slug === slug) ?? null;
	const hasTranslation = matched?.translationSlug && result.articles.some((article) =>
		article.language !== lang && article.slug === matched.translationSlug
	);
	return {
		article: matched && !hasTranslation ? { ...matched, translationSlug: undefined } : matched,
		articles: sameLanguage,
		cacheHint: result.cacheHint,
	};
}
