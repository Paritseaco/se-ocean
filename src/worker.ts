import handler from "@astrojs/cloudflare/entrypoints/server";
import { SITE_URL } from "./lib/site";

export { PluginBridge } from "@emdash-cms/cloudflare/sandbox";

export default {
	async fetch(request: Request, env: any, ctx: ExecutionContext) {
		const url = new URL(request.url);
		if (url.hostname.endsWith(".workers.dev")) {
			return Response.redirect(`${SITE_URL}${url.pathname}${url.search}`, 301);
		}

		return handler.fetch(request, env, ctx);
	},
};
