import {publicSitemap} from './lib/public-sitemap';
import handler from "@astrojs/cloudflare/entrypoints/server";
import { SITE_URL } from "./lib/site";
import { retryOwnerEmails } from './lib/owner-email';

export default {
	async scheduled(_event: ScheduledEvent, env: Record<string, unknown>, ctx: ExecutionContext) {
		ctx.waitUntil(retryOwnerEmails(env));
        // Bounded retention for consented aggregate events; no contact records are touched.
        const db=env.DB as {prepare(sql:string):{bind(...v:unknown[]):{run():Promise<unknown>}}}|undefined;
        if(db)ctx.waitUntil(db.prepare('DELETE FROM company_measurement_events WHERE created_at < ?').bind(new Date(Date.now()-60*86400000).toISOString()).run().catch(()=>{}));
	},
	async fetch(request: Request, env: any, ctx: ExecutionContext) {
		const url = new URL(request.url);
		if (url.hostname === "www.seocean.co.th" || url.hostname.endsWith(".workers.dev")) {
			return Response.redirect(`${SITE_URL}${url.pathname}${url.search}`, 301);
		}
		if (url.pathname === "/_emdash/admin/login" && !url.searchParams.has("error")) {
			return Response.redirect(`${url.origin}/_emdash/api/auth/oauth/github`, 302);
		}

        if(url.pathname==='/sitemap.xml'&&['GET','HEAD'].includes(request.method)&&env.DB){
            const response=await publicSitemap(env.DB);
            return request.method==='HEAD'?new Response(null,response):response;
        }
		return handler.fetch(request, env, ctx);
	},
};
