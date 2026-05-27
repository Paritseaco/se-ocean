import type { APIRoute } from "astro";
import { SEO_PAGES, SITE_URL, absoluteUrl } from "../lib/site";
import { getAllArticles } from "../lib/articles";

/**
 * /sitemap.xml — primary sitemap with ALL URLs inline.
 *
 * Auto-update behaviour (read before changing):
 *   1. Sitemap renders fresh on every request (SSR APIRoute) and is
 *      edge-cached for 1 hour (Cache-Control max-age=3600).
 *   2. Page list comes from SEO_PAGES in src/lib/site.ts — add a new
 *      .astro page → add an SEO_PAGES entry → it appears in sitemap.
 *   3. Blog articles come from getAllArticles() which merges:
 *        - EmDash CMS collection "articles" (admin UI)  ← primary
 *        - src/data/articles.ts static array            ← fallback
 *      CMS posts created via /admin appear on next request, no deploy
 *      required.
 *   4. lastmod uses article.updatedAt for blog posts, BUILD_TIME
 *      otherwise. BUILD_TIME = the moment this bundle was built, so
 *      lastmod reliably advances on each deploy without falsely
 *      changing on every request.
 *
 * /sitemap-pages.xml continues to serve the same content for backward
 * compatibility with previously submitted index entries.
 */

// Injected as a string literal by Vite at build time (see
// astro.config.mjs → vite.define).
declare const __BUILD_TIME_ISO__: string;
const BUILD_TIME_ISO = __BUILD_TIME_ISO__;

const escapeXml = (value: string) =>
	value
		.replace(/&/g, "&amp;")
		.replace(/</g, "&lt;")
		.replace(/>/g, "&gt;")
		.replace(/"/g, "&quot;")
		.replace(/'/g, "&apos;");

function renderPageEntry(opts: { loc: string; lastmod?: string }) {
	const lines = ["  <url>", `    <loc>${escapeXml(opts.loc)}</loc>`];
	if (opts.lastmod) lines.push(`    <lastmod>${opts.lastmod}</lastmod>`);
	lines.push("  </url>");
	return lines.join("\n");
}

export const GET: APIRoute = async () => {
	// Static pages from SEO_PAGES.
	const pageUrls = SEO_PAGES.map((page) =>
		renderPageEntry({
			loc: absoluteUrl(page.path),
			lastmod: BUILD_TIME_ISO,
		}),
	).join("\n");

	// Blog articles from CMS + static, deduped & sorted.
	const articles = await getAllArticles();
	const articleUrls = articles
		.map((article) =>
			renderPageEntry({
				loc: absoluteUrl(`/blog/${article.slug}`),
				lastmod: (article.updatedAt || article.publishedAt).split("T")[0],
			}),
		)
		.join("\n");

	const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pageUrls}
${articleUrls}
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
