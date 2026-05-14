import type { APIRoute } from "astro";
import { SEO_PAGES, SITE_URL, absoluteUrl } from "../lib/site";
import { articles } from "../data/articles";

/**
 * /sitemap.xml — primary sitemap with ALL URLs inline.
 *
 * This route deliberately overrides the EmDash-generated sitemap-index
 * (which only nested into sitemap-pages.xml). Search Console + curl
 * users now see the actual URL list directly at the canonical location.
 *
 * /sitemap-pages.xml continues to serve the same content for backward
 * compatibility with previously submitted index entries (see
 * src/pages/sitemap-pages.xml.ts — both routes share output).
 */

const escapeXml = (value: string) =>
	value
		.replace(/&/g, "&amp;")
		.replace(/</g, "&lt;")
		.replace(/>/g, "&gt;")
		.replace(/"/g, "&quot;")
		.replace(/'/g, "&apos;");

export const GET: APIRoute = () => {
	const today = new Date().toISOString().split("T")[0];

	const articleUpdatedAt = new Map(
		articles.map((a) => [`/blog/${a.slug}`, a.updatedAt || a.publishedAt]),
	);

	const urls = SEO_PAGES.map((page) => {
		const loc = absoluteUrl(page.path);
		const lastmod = articleUpdatedAt.get(page.path) || today;
		const altPath = page.alternate;

		const altLinks = altPath
			? [
					`    <xhtml:link rel="alternate" hreflang="${page.lang === "th" ? "en" : "th"}" href="${escapeXml(absoluteUrl(altPath))}" />`,
					`    <xhtml:link rel="alternate" hreflang="${page.lang}" href="${escapeXml(loc)}" />`,
					`    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeXml(absoluteUrl("/"))}" />`,
				].join("\n")
			: "";

		return [
			"  <url>",
			`    <loc>${escapeXml(loc)}</loc>`,
			`    <lastmod>${lastmod}</lastmod>`,
			`    <changefreq>${page.changefreq}</changefreq>`,
			`    <priority>${page.priority.toFixed(2)}</priority>`,
			altLinks,
			"  </url>",
		]
			.filter(Boolean)
			.join("\n");
	}).join("\n");

	const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset
  xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
  xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>
`;

	return new Response(body, {
		headers: {
			"Content-Type": "application/xml; charset=utf-8",
			"Cache-Control": "public, max-age=3600",
			"X-Canonical-Domain": SITE_URL,
		},
	});
};
