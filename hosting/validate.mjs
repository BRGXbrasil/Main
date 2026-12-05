import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import assert from 'node:assert/strict';
const base=path.dirname(fileURLToPath(import.meta.url));
const pub=path.join(base,'public');
const html=fs.readFileSync(path.join(pub,'index.html'),'utf8');
const config=JSON.parse(fs.readFileSync(path.join(base,'firebase.json'),'utf8'));
const manifest=JSON.parse(fs.readFileSync(path.join(base,'assets-manifest.json'),'utf8'));
const screenshots=['panel','commercial','presence','queue','inventory','results','clients','procedures','routines'].map(x=>'hub-'+x+'.png');
const expected=[...manifest.files.map(x=>x.name),...screenshots,'brgx-logo.png','brgx-avatar.png'].sort();
const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
const anchors=[...html.matchAll(/href="#([^"]+)"/g)].map(m=>m[1]);
const links=[...html.matchAll(/href="(https:[^"]+)"/g)].map(m=>m[1]);
const assets=[...html.matchAll(/(?:src|poster|href)="assets\/([^"]+)"/g)].map(m=>m[1].split('?')[0]);
const allowedHosts=['brgx-brasil.web.app','wa.me','brgxbrasil.github.io','www.instagram.com','www.tiktok.com'];
const checks={
  products:['Classe','Diagnóstico ProPositivo','Plano A'].every(s=>html.includes(`<h3>${s}</h3>`)),
  twelveLessons: (html.match(/<article class="card" id="classe">([\s\S]*?)<\/article>/)?.[1].match(/<ol>([\s\S]*?)<\/ol>/)?.[1].match(/<li>/g)||[]).length===12,
  uniqueIds: ids.length===new Set(ids).size,
  anchorTargets: anchors.every(a=>ids.includes(a)),
  contacts: links.filter(l=>l.startsWith('https://wa.me/5511990130811?text=')).length===5,
  allowedExternalLinks: links.every(l=>allowedHosts.includes(new URL(l).hostname)),
  demoOnly: links.includes('https://brgxbrasil.github.io/app/')&&!links.includes('https://brgxbrasil.github.io/hub/'),
  noInternalContent: !/(supabase|e\.lab|github\.com|docs\.google\.com|service_role|api[_-]?key)/i.test(html),
  noScriptsForms: !/<(?:script|form|iframe|input)\b/i.test(html),
  responsive: html.includes('@media(max-width:900px)')&&html.includes('name="viewport"'),
  publicDirectory: config.hosting.public==='public',
  securityHeaders: ['X-Content-Type-Options','X-Frame-Options','Referrer-Policy','Content-Security-Policy'].every(k=>config.hosting.headers.some(h=>h.headers.some(v=>v.key===k))),
  assetReferences: JSON.stringify([...new Set(assets)].sort())===JSON.stringify(expected),
  rootAllowlist: JSON.stringify(fs.readdirSync(pub).sort())===JSON.stringify(['assets','index.html']),
  assetAllowlist: JSON.stringify(fs.readdirSync(path.join(pub,'assets')).sort())===JSON.stringify(expected),
  screenshots: screenshots.every(name=>{const b=fs.readFileSync(path.join(pub,'assets',name));return b.length>1000&&b.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10]))&&b.readUInt32BE(16)===1440&&b.readUInt32BE(20)===1000;}),
  assetIntegrity: manifest.files.every(({name,sha})=>{const b=fs.readFileSync(path.join(pub,'assets',name));return createHash('sha1').update('blob '+b.length+'\0').update(b).digest('hex')===sha;})
};
for(const [name,ok] of Object.entries(checks)){ console.log(name+': '+(ok?'OK':'FAIL')); assert.ok(ok,name); }
console.log('Validação estática concluída. Verifique a prévia visual, o vídeo e os destinos externos antes do deploy definitivo.');
