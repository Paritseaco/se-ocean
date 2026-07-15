import type { APIRoute } from "astro";

/**
 * Retired sitemap alias.
 *
 * Search engines may still request this historical URL. A permanent redirect
 * consolidates that signal into the only sitemap submitted and advertised by
 * the site: /sitemap.xml.
 */
export const GET: APIRoute = () => new Response(null, {
	status: 301,
	headers: {
		Location: "/sitemap.xml",
		"Cache-Control": "public, max-age=3600, s-maxage=86400",
	},
});
