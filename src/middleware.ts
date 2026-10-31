import {articlePath,cleanThaiArticleSlug,canonicalTermSlug} from './lib/locale-paths';
import {homepageLanguage} from './lib/language-preference';
import { defineMiddleware } from "astro:middleware";
import { legacyArticlePaths as staticArticles } from "./lib/legacy-article-paths";
import { loadWebsiteContent, runWithWebsiteContent } from './lib/website-content';
import { getRedirectTarget, normalizeRoutePath } from "./lib/route-registry";
import { getD1, getRuntimeEnv } from "./lib/booking-service";
import { ensureAdminAuthFoundation } from "./lib/admin-auth-foundation";
import {
	handleGitHubAdminCallback,
	shouldAutoStartGitHubAdmin,
	startGitHubAdminAuth,
} from "./lib/github-admin-auth";

const thaiSlugs = new Set<string>(staticArticles.filter(a=>a.language==='th').map(a=>cleanThaiArticleSlug(a.slug)));
const oldEnglishOnly = new Map<string,string>(staticArticles.filter(a=>a.language==='en'&&!thaiSlugs.has(a.slug)).map(a=>['/blog/'+a.slug,articlePath(a)]));
const oldThaiSuffixes = new Map<string,string>(staticArticles.filter(a=>a.language==='th'&&a.slug.endsWith('-th')).map(a=>['/blog/'+a.slug,articlePath(a)]));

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

export const onRequest = defineMiddleware(async ({ request, redirect, locals, session, cookies, cache, routePattern }, next) => {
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
 const publicGet=['GET','HEAD'].includes(request.method)&&!/^\/(?:_emdash|api|_astro|admin)(?:\/|$)/.test(path)&&!path.startsWith('/_image');
 if(publicGet){
  const selected=url.searchParams.get('language');
  if(selected==='th'||selected==='en'){
   cookies.set('seocean_language',selected,{path:'/',maxAge:31536000,sameSite:'lax',httpOnly:true,secure:url.protocol==='https:'});
   url.searchParams.delete('language');
   return new Response(null,{status:302,headers:{Location:url.pathname+url.search,'Cache-Control':'private, no-store'}});
  }
  let destination:string|undefined;
  if(/^\/th(?:\/|$)/.test(path))destination=(path.replace(/^\/th(?=\/|$)/,'')||'/').replace(/^(\/blog\/[^/]+)-th$/,'$1');
  destination=destination||oldThaiSuffixes.get(path)||oldEnglishOnly.get(path);
  if(!destination&&url.pathname!==path)destination=path;
  const target=getRedirectTarget(destination||path);if(target)destination=target;
  if(destination&&destination!==url.pathname){const nextUrl=new URL(destination,url);for(const [key,value]of url.searchParams)nextUrl.searchParams.set(key,value);return redirect(nextUrl.pathname+nextUrl.search+nextUrl.hash,301);}
  if(['/blog','/en/blog'].includes(path)){
   let changed=false;
   for(const name of ['category','tag']){const value=url.searchParams.get(name);if(value){const canonical=canonicalTermSlug(name,value);if(canonical!==value){url.searchParams.set(name,canonical);changed=true;}}}
   if(changed)return redirect(path+url.search,301);
  }
  if(path==='/'){
   const country=(request as Request&{cf?:{country?:string}}).cf?.country;
   if(homepageLanguage(cookies.get('seocean_language')?.value,country,request.headers.get('user-agent')||'')==='en')return new Response(null,{status:302,headers:{Location:'/en'+url.search,'Cache-Control':'private, no-store',Vary:'Cookie, CF-IPCountry'}});
  }
 }
 const contentRequest = ['GET','HEAD'].includes(request.method) && !path.startsWith('/_emdash') && !path.startsWith('/api/') && !path.startsWith('/content-view/') && !path.startsWith('/pages/') && !path.startsWith('/website_content/') && !path.startsWith('/_astro/') && path!=='/_image' && path!=='/robots.txt' && (!/\.(?:css|js|png|jpe?g|webp|svg|woff2?|pdf|docx|pptx|ico)$/.test(path)||routePattern==='/[...page]'||routePattern==='/404');
	const response = contentRequest ? await (async () => {
  const content = await loadWebsiteContent(routePattern,getD1(locals),url.searchParams.has('_preview')||url.searchParams.has('_edit')||cookies.get('emdash-edit-mode')?.value==='true');
  for(const hint of content.cacheHints)cache?.set(hint);
  return runWithWebsiteContent(content, async () => {
   const rendered = await next();
   // Consume the stream within the request context so every deferred Astro
   // component resolves against this request's published content snapshot.
   return new Response(await rendered.arrayBuffer(), rendered);
  });
 })() : await next();
	// Revalidate public HTML: CMS modification dates do not change when a new
	// build changes its hashed CSS/JS assets. Reusing that HTML can break styling.
	if (!path.startsWith("/_emdash") && response.headers.get("content-type")?.includes("text/html")) {
		const headers = new Headers(response.headers);
		const local = ["localhost", "127.0.0.1"].includes(url.hostname);
		if (local || !headers.get("Cache-Control")?.includes("no-store")) {
			headers.set("Cache-Control", local ? "no-store" : "no-cache");
		}
		headers.delete("Last-Modified");
		headers.delete("ETag");
		return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
	}
	return response;
});
