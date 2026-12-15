import {randomBytes,createHash} from 'node:crypto';
import {spawnSync} from 'node:child_process';
import {mkdtempSync,writeFileSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
const [action,...args]=process.argv.slice(2);
const remote=args.includes('--remote');
const value=(flag)=>{const i=args.indexOf(flag);return i>=0?args[i+1]:undefined;};
if(!['create','revoke','list'].includes(action)){console.error('Usage: node scripts/quotation-admin.mjs create [--days 30] [--remote]\n revoke --hash <hash> [--remote]\n list [--remote]\nDefault target: local D1. For local Worker testing add --persist-to <directory>.');process.exit(1);}
const temp=mkdtempSync(join(tmpdir(),'quotation-admin-'));
try{
 let sql,code;
 if(action==='create'){
  const days=Number(value('--days')??30);if(!Number.isInteger(days)||days<1||days>365)throw Error('Days must be 1–365');
  code='SEOQ-'+randomBytes(16).toString('hex').toUpperCase();
  const hash=createHash('sha256').update(code).digest('hex');const now=new Date().toISOString(),expires=new Date(Date.now()+days*86400000).toISOString();
  sql=`INSERT INTO quotation_invites(code_hash,created_at,expires_at) VALUES('${hash}','${now}','${expires}');`;
 }else if(action==='revoke'){
  const hash=value('--hash');if(!/^[a-f0-9]{64}$/.test(hash??''))throw Error('Provide the stored SHA-256 hash');
  sql=`UPDATE quotation_invites SET revoked_at='${new Date().toISOString()}' WHERE code_hash='${hash}';`;
 }else sql='SELECT code_hash,created_at,expires_at,revoked_at FROM quotation_invites ORDER BY created_at DESC; SELECT ref,email,language,created_at,notification_status FROM quotation_waitlist ORDER BY created_at DESC LIMIT 100;';
 const file=join(temp,'query.sql');writeFileSync(file,sql,{mode:0o600});
 const options=['wrangler','d1','execute','se-ocean-site','--config','wrangler.jsonc',remote?'--remote':'--local','--file',file];
 if(!remote&&value('--persist-to'))options.push('--persist-to',value('--persist-to'));
 const result=spawnSync('npx',options,{stdio:'inherit'});if(result.status!==0)process.exitCode=1;else if(code)console.log('Save this code now; only its hash is stored:\n'+code);
}finally{rmSync(temp,{recursive:true,force:true});}
