import { definePlugin } from 'emdash';
import contentMap from '../../lib/website-content-map.json';
export function createPlugin() {
 return definePlugin({ id: 'seocean-content', version: '1.0.0', capabilities:['content:write'], admin:{entry:'seocean-content/admin',pages:[{path:'/guide',label:'คู่มือแก้ไขเว็บไซต์',icon:'notebook'}]},hooks:{'content:beforeSave':{errorPolicy:'abort',handler:async event=>{
  if(event.collection!=='site_pages'||event.content.route_path===undefined||event.content.route_path==='')return;
  const path=String(event.content.route_path);
  if(!/^\/(?!\/)[a-z0-9][a-z0-9/-]*$/.test(path)||path.endsWith('/')||path.includes('//')||/^\/(?:th|en|api|_emdash|_astro|downloads|pages|website_content|content-view)(?:\/|$)/.test(path))throw new Error('ใช้ URL เช่น /team-workshop โดยไม่ใส่ชื่อโดเมนหรือ /th');
  const dynamicRoots=Object.keys(contentMap).filter(route=>route.includes('[')).map(route=>route.split('/[')[0]).filter(Boolean);
  if(Object.hasOwn(contentMap,path)||dynamicRoots.some(root=>path.startsWith(root+'/')))throw new Error('URL นี้เป็นหน้าที่มีอยู่แล้ว กรุณาแก้เนื้อหาจากคู่มือแก้ไขเว็บไซต์ หรือเลือก URL ใหม่');
 }}} });
}
