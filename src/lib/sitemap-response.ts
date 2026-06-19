import { getAllArticles } from "./articles";
import { SEO_PAGES, SITE_URL, absoluteUrl } from "./site";

declare const __BUILD_TIME_ISO__: string;
const BUILD_TIME_ISO = __BUILD_TIME_ISO__;

const escapeXml = (value: string) =>
	value
		.replace(/&/g, "&amp;")
		.replace(/</g, "&lt;")
		.replace(/>/g, "&gt;")
		.replace(/\"/g, "&quot;")
		.replace(/'/g, "&apos;");

function renderEntry(loc: string, lastmod?: string) {
	const lines = ["  <url>", `    <loc>${escapeXml(loc)}</loc>`];
	if (lastmod) lines.push(`    <lastmod>${lastmod}</lastmod>`);
	lines.push("  </url>");
	return lines.join("\n");
}

export async function buildSitemapResponse() {
	const pages = SEO_PAGES.map((page) =>
		renderEntry(absoluteUrl(page.path), BUILD_TIME_ISO),
	);
	const articles = (await getAllArticles()).map((article) =>
		renderEntry(
			absoluteUrl(`/blog/${article.slug}`),
			(article.updatedAt || article.publishedAt).split("T")[0],
		),
	);
	const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${[...pages, ...articles].join("\n")}
</urlset>
`;

	return new Response(body, {
		headers: {
			"Content-Type": "application/xml; charset=utf-8",
			"Cache-Control": "public, max-age=3600",
			"X-Canonical-Domain": SITE_URL,
		},
	});
}
