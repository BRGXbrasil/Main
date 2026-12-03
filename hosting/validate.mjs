import { readFileSync, readdirSync } from 'node:fs';
import assert from 'node:assert/strict';
const base = new URL('./', import.meta.url);
const html = readFileSync(new URL('public/index.html',base),'utf8');
const config = JSON.parse(readFileSync(new URL('firebase.json',base),'utf8'));
const files = readdirSync(new URL('public/',base));
const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
const anchors = [...html.matchAll(/href="#([^"]+)"/g)].map(m=>m[1]);
const links = [...html.matchAll(/href="(https:[^"]+)"/g)].map(m=>m[1]);
const checks = {
  products: ['BRGX Classe','BRGX ProPositivo','BRGX Plano A'].every(s=>html.includes(s)),
  uniqueIds: ids.length===new Set(ids).size,
  anchorTargets: anchors.every(a=>ids.includes(a)),
  whatsappLinks: links.length===4 && links.every(l=>l.startsWith('https://wa.me/5511990130811?text=')),
  noInternalContent: !/(intelligence|supabase|e\.lab|github\.com|docs\.google\.com|service_role|api[_-]?key)/i.test(html),
  noScriptsForms: !/<(?:script|form|iframe|input)\b/i.test(html),
  responsive: html.includes('@media(max-width:760px)') && html.includes('name="viewport"'),
  publicDirectory: config.hosting.public==='public',
  securityHeaders: ['X-Content-Type-Options','X-Frame-Options','Referrer-Policy','Content-Security-Policy'].every(k=>config.hosting.headers.some(h=>h.headers.some(v=>v.key===k))),
  allowlist: files.length===1 && files[0]==='index.html'
};
for (const [name,ok] of Object.entries(checks)) { console.log(name+': '+(ok?'OK':'FAIL')); assert.ok(ok,name); }
console.log('Static checks passed. Browser, contact and actual hosting still require verification.');
