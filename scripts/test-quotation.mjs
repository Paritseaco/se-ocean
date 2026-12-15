import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {spawnSync} from 'node:child_process';
import {writeFileSync,mkdtempSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
const base=process.env.TEST_BASE_URL??'http://127.0.0.1:4432';
assert.equal(new URL(base).hostname,'127.0.0.1','Only isolated local tests');
const state=process.env.TEST_STATE??'/tmp/quotation-product-state';
const temp=mkdtempSync(join(tmpdir(),'quotation-tests-'));
const hash=s=>createHash('sha256').update(s).digest('hex');
function sql(s){const f=join(temp,'test.sql');writeFileSync(f,s);const r=spawnSync('npx',['wrangler','d1','execute','se-ocean-site','--config','wrangler.jsonc','--local','--persist-to',state,'--file',f,'--json'],{encoding:'utf8'});assert.equal(r.status,0,r.stderr);return JSON.parse(r.stdout);}
let ip=1;
async function post(action,body,options={}){const r=await fetch(base+'/api/quotation/'+action,{method:'POST',headers:{Origin:base,'Content-Type':'application/json','CF-Connecting-IP':'192.0.2.'+(options.ip??ip++),...options.headers},body:typeof body==='string'?body:JSON.stringify(body)});return {status:r.status,body:await r.json()};}
try{
 sql(`INSERT OR REPLACE INTO quotation_invites VALUES('${hash('TEST-VALID-INVITE')}','2099-01-01T00:00:00.000Z',NULL,'2026-12-07'); INSERT OR REPLACE INTO quotation_invites VALUES('${hash('TEST-EXPIRED-INVITE')}','2000-01-01',NULL,'2026-12-07'); INSERT OR REPLACE INTO quotation_invites VALUES('${hash('TEST-REVOKED-INVITE')}','2099-01-01','2026-12-07','2026-12-07');`);
 assert.equal((await post('waitlist',{email:'invalid',language:'th'})).status,400);
 assert.equal((await post('waitlist',{email:'test@example.invalid',language:'xx'})).status,400);
 assert.equal((await post('waitlist','{')).status,400);
 assert.equal((await post('waitlist',{email:'test@example.invalid',language:'th',website:'bot'})).status,400);
 assert.equal((await post('waitlist',{email:'test@example.invalid',language:'th'},{headers:{Origin:'https://outside.invalid'}})).status,403);
 const email='quotation-'+Date.now()+'@example.invalid';
 assert.equal((await post('waitlist',{email,language:'th'})).status,200);
 assert.equal((await post('waitlist',{email:email.toUpperCase(),language:'en'})).status,200);
 const saved=sql(`SELECT COUNT(*) AS count,notification_status FROM quotation_waitlist WHERE email='${email}';`)[0].results[0];assert.equal(saved.count,1);assert.equal(saved.notification_status,'mocked');
 assert.equal((await post('invite',{code:'test-valid-invite'})).status,200);
 assert.equal((await post('invite',{code:'TEST-VALID-INVITE'})).status,200);
 for(const code of ['TEST-WRONG-INVITE','TEST-EXPIRED-INVITE','TEST-REVOKED-INVITE'])assert.equal((await post('invite',{code})).status,400);
 for(let n=0;n<10;n++)assert.equal((await post('invite',{code:'TEST-WRONG-INVITE'},{ip:240})).status,400);
 assert.equal((await post('invite',{code:'TEST-WRONG-INVITE'},{ip:240})).status,429);
 sql('ALTER TABLE quotation_waitlist RENAME TO quotation_waitlist_test_offline;');
 try{assert.equal((await post('waitlist',{email:'offline@example.invalid',language:'th'})).status,503);}finally{sql('ALTER TABLE quotation_waitlist_test_offline RENAME TO quotation_waitlist;');}
 for(const path of ['/products/quotation','/en/products/quotation']){const r=await fetch(base+path);const body=await r.text();assert.equal(r.status,200);assert.equal((body.match(/<h1[ >]/g)||[]).length,1);assert.ok(body.includes('qp-code'));assert.ok(body.includes('qp-email'));assert.ok(body.includes('rel="canonical"'));}
 console.log('Quotation integration passed: validation, origin, duplicates, mocked notification, reusable/invalid/expired/revoked codes, rate limit, storage failure, bilingual SSR. No production writes.');
}finally{rmSync(temp,{recursive:true,force:true});}
