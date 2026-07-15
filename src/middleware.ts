import { defineMiddleware } from "astro:middleware";
import { buildSitemapResponse } from "./lib/sitemap-response";
import { articles as staticArticles } from "./data/articles";
import { CANONICAL_ROUTES, getRedirectTarget, normalizeRoutePath } from "./lib/route-registry";
import { getD1, getRuntimeEnv } from "./lib/booking-service";
import { ensureAdminAuthFoundation } from "./lib/admin-auth-foundation";
import {
	handleGitHubAdminCallback,
	shouldAutoStartGitHubAdmin,
	startGitHubAdminAuth,
} from "./lib/github-admin-auth";

declare const __BUILD_TIME_ISO__: string;

const legacyThaiArticleSlugs = new Set(staticArticles.filter((article) => article.language !== "en").map((article) => article.slug));
const publicSlashlessPaths = new Set(
	[
		...CANONICAL_ROUTES.flatMap((route) => [route.path, route.thPath]),
		...staticArticles.map((article) => `/th/blog/${article.slug}`),
	].filter((path) => path !== "/"),
);

function ensureRuntimeEnvCompat(locals: App.Locals) {
	const env = getRuntimeEnv(locals);
	const runtime = (locals as unknown as { runtime?: Record<string, unknown> }).runtime;
	if (!env || !runtime) return;
	try {
		void runtime.env;
	} catch {
		Object.defineProperty(runtime, "env", {
			value: env,
			configurable: true,
			enumerable: true,
		});
	}
}

export const onRequest = defineMiddleware(async ({ request, redirect, locals, session }, next) => {
	const url = new URL(request.url);
	if (url.hostname === "se-ocean.weareinfinite.cloud") {
		return redirect(`https://seocean.co.th${url.pathname}${url.search}`, 301);
	}
	const path = normalizeRoutePath(url.pathname);
	let db = getD1(locals);
	if (path.startsWith("/_emdash")) {
		ensureRuntimeEnvCompat(locals);
		db = getD1(locals);
		if (db) {
			await ensureAdminAuthFoundation(db).catch((error) => {
				console.error("Admin auth foundation check failed", error);
			});
		}
	}
	if (path === "/_emdash/api/auth/oauth/github") {
		return startGitHubAdminAuth(request, locals, redirect, db);
	}
	if (path === "/_emdash/api/auth/oauth/github/callback") {
		return handleGitHubAdminCallback(request, locals, redirect, session, db);
	}
	if (shouldAutoStartGitHubAdmin(path, url, locals)) {
		return startGitHubAdminAuth(request, locals, redirect, db);
	}
	// Intercept sitemap.xml BEFORE Astro router resolves it so we override
	// EmDash's built-in sitemap (which returns a sitemap index pointing to
	// child sitemaps that don't exist). Middleware runs first, before route
	// resolution, guaranteeing Search Console always gets the correct response.
	if (path === "/sitemap.xml") return buildSitemapResponse(__BUILD_TIME_ISO__);
	const legacyArticleSlug = path.match(/^\/blog\/([^/]+)$/)?.[1];
	if (legacyArticleSlug && legacyThaiArticleSlugs.has(legacyArticleSlug)) {
		return redirect(`/th/blog/${legacyArticleSlug}${url.search}`, 301);
	}
	if (url.pathname !== path && publicSlashlessPaths.has(path)) {
		return redirect(`${path}${url.search}`, 301);
	}
	const target = getRedirectTarget(path);
	if (target && target !== path) return redirect(`${target}${url.search}`, 301);
	return next();
});
