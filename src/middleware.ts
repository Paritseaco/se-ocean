import { defineMiddleware } from "astro:middleware";

/**
 * Guard against accidental locale redirects:
 * - Thai/default routes (e.g. /diagnosis) must NOT auto-redirect to /en/diagnosis
 * - Only explicitly allowed TH -> EN redirects are permitted
 *
 * This protects against regressions from future redirect rules/middleware changes.
 */
const ALLOWED_TH_TO_EN_REDIRECTS = new Map<string, string>([
	["/approach", "/en/approach"],
]);

function normalizePathname(pathname: string) {
	if (pathname !== "/" && pathname.endsWith("/")) {
		return pathname.slice(0, -1);
	}
	return pathname;
}

export const onRequest = defineMiddleware(async (context, next) => {
	const requestUrl = new URL(context.request.url);
	const sourcePath = normalizePathname(requestUrl.pathname);

	const response = await next();

	const location = response.headers.get("location");
	if (!location || response.status < 300 || response.status >= 400) {
		return response;
	}

	const redirectUrl = new URL(location, requestUrl.origin);
	const redirectPath = normalizePathname(redirectUrl.pathname);

	const sourceIsThaiPath = sourcePath !== "/en" && !sourcePath.startsWith("/en/");
	const redirectIsEnglishPath =
		redirectPath === "/en" || redirectPath.startsWith("/en/");

	if (!sourceIsThaiPath || !redirectIsEnglishPath) {
		return response;
	}

	const allowedRedirect = ALLOWED_TH_TO_EN_REDIRECTS.get(sourcePath);
	if (allowedRedirect && normalizePathname(allowedRedirect) === redirectPath) {
		return response;
	}

	// Block unintended TH -> EN redirect.
	// We rewrite back to the original request path so Thai/default pages stay canonical.
	return context.rewrite(`${sourcePath}${requestUrl.search}`);
});
