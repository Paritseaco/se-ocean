import { defineMiddleware } from "astro:middleware";

export const onRequest = defineMiddleware(async (_context, next) => {
	const response = await next();

	// Early-bail on non-redirect responses (2xx, 4xx, 5xx).
	// CRITICAL: never call response.headers.get() on a successful response
	// since some response wrappers (Astro 6 streaming) throw on header access.
	if (
		!response ||
		response.status < 300 ||
		response.status >= 400
	) {
		return response;
	}

	const location = response.headers.get("location");
	if (!location) return response;

	const requestUrl = new URL(_context.request.url);
	const sourcePath = requestUrl.pathname.replace(/\/$/, "") || "/";

	let redirectPath: string;
	try {
		const u = new URL(location, requestUrl.origin);
		redirectPath = u.pathname.replace(/\/$/, "") || "/";
	} catch {
		return response;
	}

	const sourceIsThai = sourcePath !== "/en" && !sourcePath.startsWith("/en/");
	const redirectIsEn = redirectPath === "/en" || redirectPath.startsWith("/en/");
	if (!sourceIsThai || !redirectIsEn) return response;

	// Allow only specific TH → EN redirects
	if (sourcePath === "/approach" && redirectPath === "/en/approach") {
		return response;
	}

	// Block any other TH → EN redirect: rewrite back to original TH path
	return _context.rewrite(`${sourcePath}${requestUrl.search}`);
});
