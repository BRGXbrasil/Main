#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT
git clone --quiet --depth 1 https://github.com/BRGXbrasil/app.git "$tmp/demo"
git -C "$tmp/demo" hash-object index.html | grep -qx '7b597d69c0fa1f9a2267cf28a23a2107a9735612' || { echo 'A versão da demo mudou; revise o código antes de capturar.'; exit 1; }
cd "$tmp"
npm install --no-audit --no-fund --silent playwright@1.56.1
npx playwright install chromium
cat > capture.cjs <<'JS'
const { chromium }=require('playwright');
const fs=require('fs');
const path=require('path');
(async()=>{
 const browser=await chromium.launch({headless:true,args:['--no-sandbox']});
 try{
 const views=['panel','commercial','presence','queue','inventory','results','clients','procedures','imports'];
 const names=['Painel','Comercial','Presença','Lista da Vez','Estoque','Indicadores','Meu Perfil','Procedimentos','Central AVEC'];
 const out=process.argv[2];fs.mkdirSync(out,{recursive:true});
 for(let i=0;i<views.length;i++){
   const context=await browser.newContext({viewport:{width:1440,height:1000},deviceScaleFactor:1,locale:'pt-BR',timezoneId:'America/Sao_Paulo',serviceWorkers:'block'});
   await context.route('**/*',route=>route.request().url().startsWith('http://demo.local/')?route.fulfill({status:200,contentType:'text/html; charset=utf-8',body:fs.readFileSync(path.join(__dirname,'demo/index.html'))}):route.abort());
   const page=await context.newPage();
   await page.goto('http://demo.local/#'+views[i]);
   await page.locator('.breadcrumb strong').filter({hasText:names[i]}).waitFor({timeout:20000});
   await page.waitForTimeout(1200);
   const title=await page.locator('.breadcrumb strong').innerText();
   if(title.trim()!==names[i])throw Error('Tela inesperada: '+title);
   if(!(await page.locator('body').evaluate(el=>getComputedStyle(el,'::after').content)).includes('DADOS FICTÍCIOS'))throw Error('Marca demonstrativa ausente');
   await page.screenshot({path:path.join(out,'hub-'+views[i]+'.png'),animations:'disabled'});
   await context.close();console.log('Captura OK: '+names[i]);
 }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)});
JS
node capture.cjs "$tmp/screens"
cd - >/dev/null
mkdir -p public/assets
cp "$tmp/screens/"hub-*.png public/assets/
echo "Capturas reais da demonstração isolada, com dados fictícios, preparadas."
