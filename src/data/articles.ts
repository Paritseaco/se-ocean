export interface ArticleTable {
	headers: string[];
	rows: string[][];
}

export interface ArticleSection {
	heading: string;
	paragraphs: string[];
	bullets?: string[];
	table?: ArticleTable;
}

export interface ArticleFaq {
	question: string;
	answer: string;
}

export interface ArticleRelatedLink {
	href: string;
	label: string;
}

export interface Article {
	slug: string;
	title: string;
	seoTitle: string;
	description: string;
	excerpt: string;
	kicker: string;
	publishedAt: string;
	updatedAt: string;
	readingTime: string;
	targetKeyword: string;
	secondaryKeywords: string[];
	image: string;
	imageAlt: string;
	summary: string[];
	sections: ArticleSection[];
	faqs: ArticleFaq[];
	language?: "th" | "en";
	translationSlug?: string;
	relatedLinks?: ArticleRelatedLink[];
	sources?: ArticleRelatedLink[];
}

export const ARTICLE_SLUG_MAX_LENGTH = 60;
export const ARTICLE_SLUG_MIN_WORDS = 2;
export const ARTICLE_SLUG_MAX_WORDS = 5;
const articleSlugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

// Article content has moved to the EmDash articles collection.
