import { getEmDashCollection } from "emdash";
import { getAllArticles } from "./articles";
import { caseStudyHref, isPublicContent } from "./cms-content";
import { SEO_PAGES, SITE_URL, absoluteUrl } from "./site";

const AMP = String.fromCharCode(38) + "amp;";
const LT = String.fromCharCode(38) + "lt;";
const GT = String.fromCharCode(38) + "gt;";
const QUOT = String.fromCharCode(38) + "quot;";
const APOS = String.fromCharCode(38) + "apos;";

function esc(s: string): string {
	return s
		.replace(/&/g, AMP)
		.replace(/</g, LT)
		.replace(/>/g, GT)
		.replace(/"/g, QUOT)
		.replace(/'/g, APOS);
}

type SitemapAlternate = {
	lang: string;
	href: string;
};

function renderEntry(loc: string, lastmod?: string, alternates: SitemapAlternate[] = []) {
	const lines = ["  <url>", `    <loc>${esc(loc)}</loc>`];
	for (const alternate of alternates) {
		lines.push(`    <xhtml:link rel="alternate" hreflang="${esc(alternate.lang)}" href="${esc(alternate.href)}" />`);
	}
	if (lastmod) lines.push(`    <lastmod>${lastmod}</lastmod>`);
	lines.push("  </url>");
	return lines.join("\n");
}

export async function buildSitemapResponse(buildTime?: string) {
	const today = buildTime ?? new Date().toISOString().split("T")[0];
	const pages = SEO_PAGES.map((page) => {
		const alternates = [
			{ lang: page.lang, href: absoluteUrl(page.path) },
			...(page.alternate ? [{ lang: page.lang === "th" ? "en" : "th", href: absoluteUrl(page.alternate) }] : []),
			{ lang: "x-default", href: absoluteUrl(page.lang === "th" && page.alternate ? page.alternate : page.path) },
		];
		return renderEntry(absoluteUrl(page.path), today, alternates);
	});
	const { articles: allArticles } = await getAllArticles();
	const articles = allArticles.map((article) => {
		const prefix = article.language === "th" ? "/th" : "";
		const own = absoluteUrl(`${prefix}/blog/${article.slug}`);
		return renderEntry(own, (article.updatedAt || article.publishedAt).split("T")[0]);
	});
	let caseEntries: string[] = [];
	try {
		const { entries: cases } = await getEmDashCollection("case_studies", { status: "published", limit: 100, orderBy: { order: "asc" } });
		caseEntries = cases
			.filter((entry) => isPublicContent(entry as any, "en") || isPublicContent(entry as any, "th"))
			.map((entry: any) => {
				const lang = entry.data.language === "th" ? "th" : "en";
				const own = absoluteUrl(caseStudyHref(entry, lang));
				return renderEntry(own, today);
			});
	} catch {
		caseEntries = [];
	}
	const body = `<?xml version="1.0" encoding="UTF-8"?>` + "\n" +
		`<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">` + "\n" +
		[...pages, ...articles, ...caseEntries].join("\n") + "\n" +
		`</urlset>` + "\n";

	return new Response(body, {
		headers: {
			"Content-Type": "application/xml; charset=UTF-8",
			"Cache-Control": "public, max-age=0, s-maxage=300, must-revalidate",
			"X-Canonical-Domain": SITE_URL,
		},
	});
}
