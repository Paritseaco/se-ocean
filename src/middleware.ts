import { defineMiddleware } from "astro:middleware";
import { SEO_PAGES, SITE_URL, absoluteUrl } from "./lib/site";

const xmlEscape = (value: string) =>
	value
		.replaceAll("&", "&amp;")
		.replaceAll("<", "&lt;")
		.replaceAll(">", "&gt;")
		.replaceAll('"', "&quot;")
		.replaceAll("'", "&apos;");

function robotsTxt() {
	return `User-agent: *
Allow: /
Disallow: /_emdash/

Sitemap: ${SITE_URL}/sitemap.xml

# AI discovery files
AI-Usage-Guidance: ${SITE_URL}/ai.txt
LLM-Content-Guide: ${SITE_URL}/llms.txt
`;
}

function sitemapXml() {
	const lastmod = new Date().toISOString();
	const urls = SEO_PAGES.map((page) => {
		const alternates = [
			`<xhtml:link rel="alternate" hreflang="${page.lang}" href="${xmlEscape(
				absoluteUrl(page.path),
			)}" />`,
			page.alternate
				? `<xhtml:link rel="alternate" hreflang="${
						page.lang === "th" ? "en" : "th"
					}" href="${xmlEscape(absoluteUrl(page.alternate))}" />`
				: "",
			page.path === "/"
				? `<xhtml:link rel="alternate" hreflang="x-default" href="${xmlEscape(
						absoluteUrl("/"),
					)}" />`
				: "",
		]
			.filter(Boolean)
			.join("\n    ");

		return `<url>
    <loc>${xmlEscape(absoluteUrl(page.path))}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority.toFixed(2)}</priority>
    ${alternates}
  </url>`;
	}).join("\n");

	return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
  ${urls}
</urlset>
`;
}

export const onRequest = defineMiddleware((context, next) => {
	if (context.url.pathname === "/robots.txt") {
		return new Response(robotsTxt(), {
			headers: {
				"Content-Type": "text/plain; charset=utf-8",
				"Cache-Control": "public, max-age=3600",
			},
		});
	}

	if (context.url.pathname === "/sitemap.xml") {
		return new Response(sitemapXml(), {
			headers: {
				"Content-Type": "application/xml; charset=utf-8",
				"Cache-Control": "public, max-age=3600",
			},
		});
	}

	return next();
});
