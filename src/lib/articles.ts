import { getEmDashCollection } from "emdash";
import {
	articles as staticArticles,
	articlesBySlug as staticArticlesBySlug,
	type Article,
} from "../data/articles";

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

export type UnifiedArticle = Article & { source: ArticleSource };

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
	summary?: string;
	body?: string;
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
	if (!data.title || !data.description || !data.published_at) return null;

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
		kicker: data.kicker || "บทความ",
		publishedAt: data.published_at,
		updatedAt: data.updated_at || data.published_at,
		readingTime: data.reading_time || "5 นาที",
		targetKeyword: data.target_keyword || "",
		secondaryKeywords: [],
		image: data.image || "/hero-visual.svg",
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
	};
}

/**
 * Get all articles, CMS first then static.
 * CMS entries with matching slug override static.
 */
export async function getAllArticles(): Promise<UnifiedArticle[]> {
	let cmsArticles: UnifiedArticle[] = [];
	try {
		const result = await getEmDashCollection("articles", {
			orderBy: { published_at: "desc" },
		});
		cmsArticles = result.entries
			.map((entry) =>
				adaptCmsArticle(entry.id, entry.data as CmsArticleData),
			)
			.filter((a): a is UnifiedArticle => a !== null);
	} catch {
		// Collection may not exist yet on a fresh DB — fall back to static only.
		cmsArticles = [];
	}

	const cmsSlugs = new Set(cmsArticles.map((a) => a.slug));
	const staticOnly: UnifiedArticle[] = staticArticles
		.filter((a) => !cmsSlugs.has(a.slug))
		.map((a) => ({ ...a, source: "static" as const }));

	const merged = [...cmsArticles, ...staticOnly];
	// Sort by publishedAt desc (newest first).
	merged.sort((a, b) => (a.publishedAt < b.publishedAt ? 1 : -1));
	return merged;
}

/**
 * Look up a single article by slug. CMS first, static fallback.
 * Returns null if neither has it.
 */
export async function getArticleBySlug(
	slug: string,
): Promise<UnifiedArticle | null> {
	try {
		const result = await getEmDashCollection("articles", {});
		const entry = result.entries.find((e) => e.id === slug);
		if (entry) {
			const adapted = adaptCmsArticle(entry.id, entry.data as CmsArticleData);
			if (adapted) return adapted;
		}
	} catch {
		// fallthrough to static
	}
	const fallback = staticArticlesBySlug[slug];
	return fallback ? { ...fallback, source: "static" } : null;
}
