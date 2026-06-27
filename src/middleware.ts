import { defineMiddleware } from "astro:middleware";
import { buildSitemapResponse } from "./lib/sitemap-response";
import { articles as staticArticles } from "./data/articles";
import { getD1, getRuntimeEnv } from "./lib/booking-service";
import { ensureAdminAuthFoundation } from "./lib/admin-auth-foundation";
import {
	handleGitHubAdminCallback,
	shouldAutoStartGitHubAdmin,
	startGitHubAdminAuth,
} from "./lib/github-admin-auth";

const legacyThaiArticleSlugs = new Set(staticArticles.map((article) => article.slug));

const legacy: Record<string, string> = {
	"/services/life-decision": "/th/advisory/founder-pattern",
	"/services/business-clarity": "/th/services/system-clarity-review",
	"/services/complex-navigation": "/th/advisory/strategic-systems",
	"/services/systems-diagnosis": "/th/services/decision-operating-system-diagnostic",
	"/services/crisis-navigation": "/th/advisory/strategic-systems",
	"/reading": "/th/advisory/founder-pattern",
	"/hybrid-coaching": "/th/advisory/founder-pattern",
	"/problem-clarity-sprint": "/th/services/decision-operating-system-diagnostic",
	"/diagnosis": "/th/services/decision-operating-system-diagnostic",
	"/transformation": "/th/services/operating-model-workflow-architecture",
	"/performance": "/th/services/operating-model-workflow-architecture",
	"/automation": "/th/services/ai-workflow-architecture",
	"/intervention": "/th/advisory/strategic-systems",
	"/contact": "/th/apply",
	"/start": "/th/services",
	"/single-decision-authority": "/th/about",
	"/approach": "/method",
};

const englishLegacy: Record<string, string> = {
	"/en": "/",
	"/en/services/life-decision": "/advisory/founder-pattern",
	"/en/services/business-clarity": "/services/system-clarity-review",
	"/en/services/complex-navigation": "/advisory/strategic-systems",
	"/en/services/systems-diagnosis": "/services/decision-operating-system-diagnostic",
	"/en/services/crisis-navigation": "/advisory/strategic-systems",
	"/en/reading": "/advisory/founder-pattern",
	"/en/hybrid-coaching": "/advisory/founder-pattern",
	"/en/problem-clarity-sprint": "/services/decision-operating-system-diagnostic",
	"/en/diagnosis": "/services/decision-operating-system-diagnostic",
	"/en/transformation": "/services/operating-model-workflow-architecture",
	"/en/performance": "/services/operating-model-workflow-architecture",
	"/en/automation": "/services/ai-workflow-architecture",
	"/en/intervention": "/advisory/strategic-systems",
	"/en/contact": "/apply",
	"/en/approach": "/method",
};

function normalizePath(pathname: string) {
	return pathname !== "/" ? pathname.replace(/\/$/, "") : "/";
}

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
	const path = normalizePath(url.pathname);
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
	if (path === "/sitemap.xml") return buildSitemapResponse();
	const legacyArticleSlug = path.match(/^\/blog\/([^/]+)$/)?.[1];
	if (legacyArticleSlug && legacyThaiArticleSlugs.has(legacyArticleSlug)) {
		return redirect(`/th/blog/${legacyArticleSlug}${url.search}`, 301);
	}
	const target = englishLegacy[path] ?? legacy[path] ?? (
		path.startsWith("/en/") ? path.replace(/^\/en/, "") : undefined
	);
	if (target && target !== path) return redirect(`${target}${url.search}`, 301);
	return next();
});
