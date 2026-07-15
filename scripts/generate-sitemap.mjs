import { writeFile } from "node:fs/promises";
import { articles } from "../src/data/articles.ts";
import { CANONICAL_ROUTES } from "../src/lib/route-registry.ts";

const SITE_URL = "https://seocean.co.th";
const OUTPUT_PATH = new URL("../public/sitemap.xml", import.meta.url);
const CASE_STUDY_PATHS = [
	"/case-studies/trust-under-constraints",
	"/th/case-studies/trust-under-constraints",
	"/case-studies/agensea",
	"/th/case-studies/agensea",
	"/case-studies/search-growth-systems",
	"/th/case-studies/search-growth-systems",
];

function absoluteUrl(pathname) {
	return new URL(pathname, SITE_URL).toString();
}

function escapeXml(value) {
	return value
		.replaceAll("&", "&amp;")
		.replaceAll("<", "&lt;")
		.replaceAll(">", "&gt;")
		.replaceAll('"', "&quot;")
		.replaceAll("'", "&apos;");
}

function renderEntry(location, lastmod) {
	const lines = ["  <url>", `    <loc>${escapeXml(location)}</loc>`];
	if (lastmod) lines.push(`    <lastmod>${lastmod}</lastmod>`);
	lines.push("  </url>");
	return lines.join("\n");
}

const routePaths = CANONICAL_ROUTES
	.filter((route) => route.sitemap && route.robots === "index")
	.flatMap((route) => [route.path, route.thPath]);
const articleEntries = articles.map((article) => {
	const prefix = article.language === "en" ? "" : "/th";
	return {
		path: `${prefix}/blog/${article.slug}`,
		lastmod: (article.updatedAt || article.publishedAt).split("T")[0],
	};
});

const entries = [
	...routePaths.map((path) => ({ path })),
	...articleEntries,
	...CASE_STUDY_PATHS.map((path) => ({ path })),
];
const uniqueEntries = [...new Map(entries.map((entry) => [entry.path, entry])).values()];
const body = [
	'<?xml version="1.0" encoding="UTF-8"?>',
	'<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
	...uniqueEntries.map((entry) => renderEntry(absoluteUrl(entry.path), entry.lastmod)),
	'</urlset>',
	'',
].join("\n");

await writeFile(OUTPUT_PATH, body, "utf8");
process.stdout.write(`Generated public/sitemap.xml with ${uniqueEntries.length} URLs.\n`);
