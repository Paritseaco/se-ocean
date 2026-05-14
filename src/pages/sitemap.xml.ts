import type { APIRoute } from "astro";
import { SEO_PAGES, SITE_URL, absoluteUrl } from "../lib/site";
import { articles } from "../data/articles";

/**
 * /sitemap.xml — primary sitemap with ALL URLs inline.
 *
 * Auto-update behaviour (read before changing):
 *   1. Sitemap renders fresh on every request (SSR APIRoute) and is
 *      edge-cached for 1 hour (Cache-Control max-age=3600).
 *   2. Page list comes from SEO_PAGES in src/lib/site.ts — add a new
 *      .astro page → add an SEO_PAGES entry → it appears in sitemap.
 *      There is NO auto file-system scan; this is intentional so that
 *      not every internal page lands in Google's index.
 *   3. Blog articles come from src/data/articles.ts — add an entry →
 *      next deploy publishes it. (No EmDash collection for articles
 *      yet; if one is added later, query getEmDashCollection here.)
 *   4. lastmod uses article.updatedAt for blog posts, BUILD_TIME
 *      otherwise. BUILD_TIME = the moment this bundle was built, so
 *      lastmod reliably advances on each deploy without falsely
 *      changing on every request.
 *
 * /sitemap-pages.xml continues to serve the same content for backward
 * compatibility with previously submitted index entries.
 */

// Injected as a string literal by Vite at build time (see
// astro.config.mjs → vite.define). This means lastmod reflects the
// actual last deploy date, not "today" on every request — Google
// trusts the sitemap more when lastmod is stable.
declare const __BUILD_TIME_ISO__: string;
const BUILD_TIME_ISO = __BUILD_TIME_ISO__;

const escapeXml = (value: string) =>
	value
		.replace(/&/g, "&amp;")
		.replace(/</g, "&lt;")
		.replace(/>/g, "&gt;")
		.replace(/"/g, "&quot;")
		.replace(/'/g, "&apos;");

export const GET: APIRoute = () => {
	const articleUpdatedAt = new Map(
		articles.map((a) => [`/blog/${a.slug}`, a.updatedAt || a.publishedAt]),
	);

	const urls = SEO_PAGES.map((page) => {
		const loc = absoluteUrl(page.path);
		const lastmod = articleUpdatedAt.get(page.path) || BUILD_TIME_ISO;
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
