import handler from "@astrojs/cloudflare/entrypoints/server";
import { SITE_URL } from "./lib/site";

export { PluginBridge } from "@emdash-cms/cloudflare/sandbox";

export default {
	async fetch(request: Request, env: any, ctx: ExecutionContext) {
		const url = new URL(request.url);
		if (url.hostname === "www.seocean.co.th" || url.hostname.endsWith(".workers.dev")) {
			return Response.redirect(`${SITE_URL}${url.pathname}${url.search}`, 301);
		}
		if (url.pathname === "/_emdash/admin/login" && !url.searchParams.has("error")) {
			return Response.redirect(`${url.origin}/_emdash/api/auth/oauth/github`, 302);
		}

		return handler.fetch(request, env, ctx);
	},
};
