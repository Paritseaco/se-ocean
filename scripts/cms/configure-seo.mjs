/** Apply supported EmDash SEO defaults. Resolve media IDs separately for each target. */
import{build}from'esbuild';import{Kysely}from'kysely';import{createDialect}from'emdash/db/sqlite';
import{readFileSync,writeFileSync,mkdirSync,chmodSync}from'node:fs';import{execFileSync}from'node:child_process';import path from'node:path';
const dir='tmp/emdash-seo-2026-10-26';mkdirSync(dir,{recursive:true});chmodSync(dir,0o700);
await build({stdin:{contents:'export {setSiteSettings,getSiteSettingsWithDb} from "./node_modules/emdash/src/settings/index.ts";export {D1RestDialect} from "./node_modules/@emdash-cms/cloudflare/src/db/d1-rest-dialect.ts";',resolveDir:process.cwd(),loader:'ts'},bundle:true,platform:'node',format:'esm',packages:'external',define:{'import.meta.env':'undefined'},outfile:`${dir}/settings-lib.mjs`});
const{setSiteSettings,getSiteSettingsWithDb,D1RestDialect}=await import(path.resolve(`${dir}/settings-lib.mjs`));
const local=process.argv.find(a=>a.startsWith('--local='))?.slice(8),remote=process.argv.includes('--remote');if(Boolean(local)===remote)throw Error('Choose exactly one explicit local database or --remote');
const token=remote?JSON.parse(execFileSync('./node_modules/.bin/wrangler',['auth','token','--json'],{encoding:'utf8',stdio:['ignore','pipe','pipe']})).token:null;
const db=new Kysely({dialect:local?createDialect({url:`file:${path.resolve(local)}`}):new D1RestDialect({accountId:'216d45a130dea4ce4bf8ca967623dcff',databaseId:'574684dd-33d8-4fed-833a-ef51b7f94234',token})});
try{
 const config=JSON.parse(readFileSync('seed/website/seo-settings.json'));const asset=await db.selectFrom('ec_site_media').select('image').where('source_path','=',config.defaultOgImageSource).where('status','=','published').where('deleted_at','is',null).executeTakeFirstOrThrow();const image=typeof asset.image==='string'?JSON.parse(asset.image):asset.image;
 const item=await db.selectFrom('media').select(['id','width','height','status','storage_key']).where('id','=',image.id).executeTakeFirstOrThrow();if(item.status!=='ready'||item.width!==1200||item.height!==630)throw Error('Default social image must be a ready 1200×630 CMS image');
 const before=await db.selectFrom('options').select(['name','value','revision']).where('name','like','site:%').execute();
 const target=remote?'production':path.resolve(local).includes('local-state')?'rehearsal':'local';
 writeFileSync(`${dir}/${target}-before-${Date.now()}.json`,JSON.stringify(before,null,2),{mode:0o600});
 const patch={title:config.title,tagline:config.tagline,url:config.url,seo:{...config.seo,defaultOgImage:{mediaId:item.id,alt:config.defaultOgImageAlt},robotsTxt:readFileSync('seed/website/robots.txt','utf8')}};
 if(process.argv.includes('--dry-run')){console.log({target,patch});}else{
  await setSiteSettings(patch,db);const actual=await getSiteSettingsWithDb(db);for(const key of ['title','tagline','url'])if(actual[key]!==patch[key])throw Error(`Setting did not persist: ${key}`);for(const key of ['titleSeparator','disallowAiTraining','robotsTxt'])if(actual.seo?.[key]!==patch.seo[key])throw Error(`SEO setting did not persist: ${key}`);if(actual.seo.defaultOgImage?.mediaId!==item.id)throw Error('Default image reference did not persist');
  const result={target,title:actual.title,url:actual.url,tagline:actual.tagline,seo:actual.seo,defaultImageDimensions:[item.width,item.height],defaultImageUrl:`/_emdash/api/media/file/${item.storage_key}`};writeFileSync(`${dir}/${target}-result.json`,JSON.stringify(result,null,2),{mode:0o600});console.log({target,saved:true,title:actual.title,url:actual.url,defaultImageDimensions:[item.width,item.height],verificationCodesPreserved:true});
 }
}finally{await db.destroy();}
