/* Runnable browser geometry/interaction checklist. Install Playwright/Chromium
   in your local environment and start source/serve.mjs. No production traffic. */
const {chromium}=require('playwright');
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..');
const list=(dir)=>fs.readdirSync(dir,{withFileTypes:true}).flatMap(f=>f.isDirectory()&&!['assets','source','docs'].includes(f.name)?list(path.join(dir,f.name)):f.name==='index.html'?[path.join(dir,f.name)]:[]);
(async()=>{
 const browser=await chromium.launch({headless:true,...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{})});
 const page=await browser.newPage(),base=process.env.PREVIEW_URL||'http://127.0.0.1:8080/';
 const results=[],errors=[],out=path.join(root,'docs','previews-v18');
 fs.mkdirSync(out,{recursive:true});
 page.on('pageerror',e=>errors.push(e.message));
 const routes=list(root).map(f=>path.relative(root,f).replaceAll(path.sep,'/')).filter(f=>!['index.html','ja/index.html'].includes(f));
 for(const width of [360,390,768,1024,1440])for(const route of routes){
   await page.setViewportSize({width,height:width<=390?844:900});
   await page.goto(base+route,{waitUntil:'load'});
   await page.evaluate(()=>document.fonts.ready);
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),route+' horizontal overflow '+width);
   const primary=page.locator('main .v17-module-hero a.primary').first();
   if(await primary.count()&&[390,1440].includes(width)){
     const r=await primary.boundingBox(); assert(r&&r.y>=0&&r.y+r.height<=(width===390?844:900),route+' primary CTA below fold');
     const title=await page.locator('main h1').boundingBox();assert(title&&title.y+title.height<=r.y,route+' title/action overlap');
     if(/pv-(case-management|gateway|portal|triage)\/index.html$/.test(route))await page.screenshot({path:path.join(out,route.replaceAll('/','-')+'-'+width+'.png'),fullPage:true,animations:'disabled'});
   }
   results.push({route,width,pass:true});
 }
 for(const locale of ['', 'ja/']){
   await page.goto(base+locale+'platform/pv-gateway/index.html');
   await page.locator('[data-v18-step="2"]').click();
   assert.equal(await page.locator('[data-v18-story]').getAttribute('data-v18-active'),'2');
   await page.locator('[data-v18-replay]').click();
   assert.equal(await page.locator('[data-v18-story]').getAttribute('data-v18-active'),'1');
   await page.emulateMedia({reducedMotion:'reduce'});
   await page.reload();
   await page.locator('[data-v18-step="3"]').click();
   await page.waitForTimeout(2000);
   assert.equal(await page.locator('[data-v18-story]').getAttribute('data-v18-active'),'3');
   await page.emulateMedia({reducedMotion:'no-preference'});
   await page.goto(base+locale+'platform/pv-reports/index.html');
   await page.locator('[data-report-tab="adhoc"]').click();
   assert(await page.locator('[data-report-row="adhoc"]').isVisible());
   await page.locator('[data-report-tab="periodic"]').click();
   assert(await page.locator('[data-report-row="periodic"]').isVisible());
   await page.goto(base+locale+'platform/pv-signal/index.html');
   await page.locator('main .v17-module-hero a.primary').click();
   assert(new URL(page.url()).searchParams.get('product')==='pv-signal');
 }
 await browser.close();assert.deepEqual(errors,[]);
 fs.writeFileSync(path.join(root,'docs','v18-browser-checks.json'),JSON.stringify({status:'PASS',checks:results.length,results},null,2));
})().catch(e=>{console.error(e);process.exit(1)});
