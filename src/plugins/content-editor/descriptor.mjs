export default function contentEditor() {
 return {
  id: 'seocean-content', version: '1.0.0', capabilities:['content:write'], format: 'native',
  entrypoint: new URL('./index.ts',import.meta.url).pathname,
  adminEntry: new URL('./admin.tsx',import.meta.url).pathname,
  adminPages: [{path:'/guide',label:'คู่มือแก้ไขเว็บไซต์',icon:'notebook'}],
 };
}
