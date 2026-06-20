import { getAllArticles } from "./articles";
import { SEO_PAGES, SITE_URL, absoluteUrl } from "./site";

const escapeXml = (value: string) =>
	value
		.replace(/&/g, "&amp;")
		.replace(/</g, "&lt;")
		.replace(/>/g, "&gt;")
		.replace(/\"/g, "&quot;")
		.replace(/'/g, "&apos;");

function renderEntry(loc: string, lastmod?: string, alternates?: { lang: string; href: string }[]) {
	const lines = ["  <url>", `    <loc>${escapeXml(loc)}</loc>`];
	if (lastmod) lines.push(`    <lastmod>${lastmod}</lastmod>`);
	for (const alternate of alternates ?? []) {
		lines.push(`    <xhtml:link rel="alternate" hreflang="${alternate.lang}" href="${escapeXml(alternate.href)}" />`);
	}
	lines.push("  </url>");
	return lines.join("\n");
}

export async function buildSitemapResponse() {
	const pages = SEO_PAGES.map((page) => {
		const own = absoluteUrl(page.path);
		const alternate = absoluteUrl(page.alternate ?? page.path);
		const english = page.lang === "en" ? own : alternate;
		return renderEntry(own, undefined, [
			{ lang: page.lang, href: own },
			{ lang: page.lang === "en" ? "th" : "en", href: alternate },
			{ lang: "x-default", href: english },
		]);
	});
	const articles = (await getAllArticles()).map((article) =>
		renderEntry(
			absoluteUrl(`/blog/${article.slug}`),
			(article.updatedAt || article.publishedAt).split("T")[0],
		),
	);
	const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${[...pages, ...articles].join("\n")}
</urlset>
`;

	return new Response(body, {
		headers: {
			"Content-Type": "application/xml; charset=utf-8",
			"Cache-Control": "public, max-age=300, s-maxage=3600, stale-while-revalidate=86400",
			"X-Canonical-Domain": SITE_URL,
		},
	});
}
