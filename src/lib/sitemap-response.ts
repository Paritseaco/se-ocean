import { articles as staticArticles } from "../data/articles";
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

function renderEntry(loc: string, lastmod?: string) {
	const lines = ["  <url>", `    <loc>${esc(loc)}</loc>`];
	if (lastmod) lines.push(`    <lastmod>${lastmod}</lastmod>`);
	lines.push("  </url>");
	return lines.join("\n");
}

const CASE_STUDY_PATHS = [
	"/case-studies/trust-under-constraints",
	"/th/case-studies/trust-under-constraints",
	"/case-studies/agensea",
	"/th/case-studies/agensea",
	"/case-studies/search-growth-systems",
	"/th/case-studies/search-growth-systems",
] as const;

/**
 * Return the sitemap without runtime CMS queries.
 *
 * Google fetches this machine endpoint on a short infrastructure timeout.
 * Querying D1 for articles and case studies made the response vary from roughly
 * two to nine seconds in production while Search Console reported that it could
 * not read the sitemap. Removing that avoidable fetch risk also makes the XML
 * deterministic. All current public article routes already live in
 * the static article registry; the current public case routes are listed above.
 * A newly published route must enter one of these source registries and ship
 * through the normal release gate before it is advertised in the sitemap.
 */
export function buildSitemapResponse(buildTime?: string) {
	const today = buildTime ?? new Date().toISOString().split("T")[0];
	const pages = SEO_PAGES.map((page) => renderEntry(absoluteUrl(page.path), today));
	const articles = staticArticles.map((article) => {
		const prefix = article.language === "en" ? "" : "/th";
		const own = absoluteUrl(`${prefix}/blog/${article.slug}`);
		return renderEntry(own, (article.updatedAt || article.publishedAt).split("T")[0]);
	});
	const caseEntries = CASE_STUDY_PATHS.map((path) => renderEntry(absoluteUrl(path), today));
	const body = `<?xml version="1.0" encoding="UTF-8"?>` + "\n" +
		`<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">` + "\n" +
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
