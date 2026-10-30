import{build}from'esbuild';import{Kysely}from'kysely';import{createDialect}from'emdash/db/sqlite';import{Miniflare}from'miniflare';
import{readFileSync,writeFileSync}from'node:fs';import path from'node:path';import{execFileSync}from'node:child_process';import{createHash}from'node:crypto';
const dir='tmp/emdash-content-2026-10-26';
await build({stdin:{contents:'export {MediaRepository} from "./node_modules/emdash/src/database/repositories/media.ts";export {ContentRepository} from "./node_modules/emdash/src/database/repositories/content.ts";export {D1RestDialect} from "./node_modules/@emdash-cms/cloudflare/src/db/d1-rest-dialect.ts";',resolveDir:process.cwd(),loader:'ts'},bundle:true,platform:'node',format:'esm',packages:'external',define:{'import.meta.env':'undefined'},outfile:`${dir}/media-lib.mjs`});
const{MediaRepository,ContentRepository,D1RestDialect}=await import(path.resolve(`${dir}/media-lib.mjs`));
const local=process.argv.find(a=>a.startsWith('--local='))?.slice(8),remote=process.argv.includes('--remote');if(!local&&!remote)throw Error('Choose a target');
const token=remote?JSON.parse(execFileSync('./node_modules/.bin/wrangler',['auth','token','--json'],{encoding:'utf8',stdio:['ignore','pipe','pipe']})).token:null;
const db=new Kysely({dialect:local?createDialect({url:`file:${path.resolve(local)}`}):new D1RestDialect({accountId:'216d45a130dea4ce4bf8ca967623dcff',databaseId:'574684dd-33d8-4fed-833a-ef51b7f94234',token})});
const media=new MediaRepository(db),content=new ContentRepository(db),manifest=JSON.parse(readFileSync('seed/website/media.json'));let mf,bucket;
if(local){mf=new Miniflare({modules:true,script:'export default {fetch(){return new Response("local media migration")}}',defaultPersistRoot:path.resolve(path.dirname(local),'../..'),r2Buckets:{MEDIA:'se-ocean-media'}});bucket=await mf.getR2Bucket('MEDIA');}
const report={created:0,preserved:0,assets:[]};
try{
 for(const asset of manifest){
  const bytes=readFileSync(asset.file);if(createHash('sha256').update(bytes).digest('hex')!==asset.contentHash)throw Error(`Asset changed after manifest: ${asset.file}`);
  let item=await media.findByContentHash(asset.contentHash);
  if(!item){
   if(remote){
    const response=await fetch(`https://api.cloudflare.com/client/v4/accounts/216d45a130dea4ce4bf8ca967623dcff/r2/buckets/se-ocean-media/objects/${asset.storageKey.split('/').map(encodeURIComponent).join('/')}`,{method:'PUT',headers:{Authorization:`Bearer ${token}`,'Content-Type':asset.mimeType,'Content-Length':String(bytes.byteLength),'Cache-Control':'public, max-age=31536000, immutable','cf-r2-data-catalog-check':'true'},body:bytes});
    if(!response.ok)throw Error(`R2 upload failed (${response.status}): ${asset.filename}`);
   }else await bucket.put(asset.storageKey,bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength),{httpMetadata:{contentType:asset.mimeType,cacheControl:'public, max-age=31536000, immutable'}});
   item=await media.create({...asset,alt:asset.slug==='founder-portrait'?'Parit Ritchai — ปาริศ ฤทธิ์ชัย':asset.filename,caption:asset.filename,status:'ready'});report.created++;
  }else report.preserved++;
  const value={id:item.id,src:`/_emdash/api/media/file/${item.storageKey}`,alt:item.alt||'',...(item.width?{width:item.width,height:item.height}:{}),meta:{storageKey:item.storageKey}};
  if(!await content.findBySlugIncludingTrashed('site_media',asset.slug)){
   const row=await content.create({type:'site_media',slug:asset.slug,status:'draft',data:{title:asset.slug==='founder-portrait'?'Founder portrait — ภาพปาริศ':asset.filename,source_path:asset.sourcePath,...(asset.mimeType.startsWith('image/')?{image:value}:{file:{id:item.id,url:value.src,filename:item.filename}})}});
   await content.publish('site_media',row.id);
  }
  report.assets.push({sourcePath:asset.sourcePath,id:item.id,url:value.src,slug:asset.slug});
 }
 // Article cover fields now use editable native media references.
 const seed=JSON.parse(readFileSync('seed/seed.json'));for(const article of seed.content.articles){
  const entry=await content.findBySlug('articles',article.slug),asset=report.assets.find(a=>a.sourcePath===article.data.image);
  if(entry&&asset&&!entry.data.cover_image&&!entry.draftRevisionId&&JSON.stringify(entry.data.rich_body)===JSON.stringify(article.data.rich_body)){const a=manifest.find(m=>m.sourcePath===asset.sourcePath);await content.update('articles',entry.id,{data:{cover_image:{id:asset.id,src:asset.url,alt:article.data.image_alt,width:a.width,height:a.height}}});await content.publish('articles',entry.id,article.publishedAt);await db.updateTable('ec_articles').set({updated_at:article.data.authored_updated_at}).where('id','=',entry.id).execute();}
 }
 writeFileSync(`${dir}/${remote?'remote':'local'}-media.json`,JSON.stringify(report,null,2),{mode:0o600});console.log({target:remote?'production':'local',newMedia:report.created,existingMedia:report.preserved,siteAssets:report.assets.length});
}finally{await db.destroy();if(mf)await mf.dispose();}
