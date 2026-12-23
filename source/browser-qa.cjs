/* Optional browser QA: start local preview first; npm install playwright and install Chromium. This script was prepared but not run in the build environment. */
const {chromium}=require('playwright');
const fs=require('fs');
const path=require('path');
const {pathToFileURL}=require('url');
(async()=>{
 const browser=await chromium.launch({headless:true,...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{})});
 const base=process.env.PREVIEW_URL||'http://127.0.0.1:8080/';
 const output=path.resolve(__dirname,'../docs');fs.mkdirSync(output+'/previews',{recursive:true});
 const report={timestamp:new Date().toISOString(),viewportTests:[],journeys:[],errors:[]};
 const p=await browser.newPage();
 p.on('pageerror',e=>report.errors.push(e.message));
 const root=path.resolve(__dirname,'..');
 const collect=(dir)=>fs.readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()&&!['assets','docs','source'].includes(e.name)?collect(path.join(dir,e.name)):e.isFile()&&e.name==='index.html'?[path.relative(root,dir).split(path.sep).join('/')+(dir===root?'':'/')]:[]);
 const checks=collect(root);
 for(const width of [360,390,768,1024,1440,1920]){
  await p.setViewportSize({width,height:width===360?844:900});
  for(const url of checks){
   const resp=await p.goto(base+url,{waitUntil:'load'});
   await p.evaluate(async()=>{const images=[...document.images];for(const i of images)if(i.loading==='lazy')i.loading='eager';await Promise.all(images.map(i=>i.decode().catch(()=>{})));});
   const o=await p.evaluate(()=>({body:document.body.scrollWidth,doc:document.documentElement.scrollWidth,view:innerWidth,title:document.querySelector('h1')?.textContent,badImages:[...document.images].filter(i=>!i.complete||!i.naturalWidth).map(i=>i.src)}));
   report.viewportTests.push({width,url,status:resp.status(),...o,pass:o.doc<=width+1&&o.body<=width+1&&!o.badImages.length&&resp.status()===200});
   if(url===''||width===1440&&['platform/','platform/pv-signal/','request-a-demo/'].includes(url)){
    await p.screenshot({path:output+'/previews/'+(url||'home').replace(/\/$/,'').replaceAll('/','-')+'-'+width+'.png',fullPage:true});
   }
  }
 }
 const test=async(name,fn)=>{try{await fn();report.journeys.push({name,pass:true})}catch(e){report.journeys.push({name,pass:false,error:e.message})}};
 const assert=(cond,msg)=>{if(!cond)throw Error(msg)};
 await p.setViewportSize({width:1440,height:900});
 await test('V9 three-band cube assembly and reduced motion',async()=>{
  await p.emulateMedia({reducedMotion:'no-preference'});
  await p.goto(base,{waitUntil:'domcontentloaded'});
  const cube=p.locator('[data-cube-assembly]');
  assert(await cube.locator('.v9-cube-layer').count()===3,'three visible bands');
  assert(await cube.locator('.v9-cube-layer').evaluateAll(els=>els.every(el=>getComputedStyle(el).clipPath.startsWith('polygon'))),'mask geometry');
  await p.waitForTimeout(2150);
  assert(await cube.locator('.v9-cube-finished').evaluate(el=>getComputedStyle(el).opacity)==='1','exact static picture restored');
  assert(await cube.locator('.v9-cube-layers').evaluate(el=>getComputedStyle(el).visibility)==='hidden','decorative layers retired');
  await p.emulateMedia({reducedMotion:'reduce'});await p.reload({waitUntil:'domcontentloaded'});
  assert(await cube.locator('.v9-cube-finished').evaluate(el=>getComputedStyle(el).opacity)==='1','immediate static picture');
  assert(await cube.locator('.v9-cube-layers').isHidden(),'reduced motion');
  await p.emulateMedia({reducedMotion:'no-preference'});
 });
 await test('V8 seamless logo motion, hidden scrollbar, accessible pause and reduced motion',async()=>{
  await p.goto(base);const rail=p.locator('[data-logo-rail]'), section=p.locator('[data-logo-section]'),control=p.locator('[data-logo-toggle]');
  assert(await rail.locator('[data-logo-original] img').count()===9,'nine source logos');
  assert(await rail.locator('.v8-logo-clone[aria-hidden=true] img[alt=""]').count()===9,'decorative copies');
  assert(await rail.evaluate(el=>getComputedStyle(el).scrollbarWidth)==='none','scrollbar hidden');
  await rail.scrollIntoViewIfNeeded();await p.mouse.move(1,1);
  await p.waitForTimeout(800);const left=await rail.evaluate(r=>r.scrollLeft);await p.waitForTimeout(6000);
  assert(await rail.evaluate(r=>r.scrollLeft)!==left,'continuous >5s');
  await control.focus();await control.press('Enter');
  assert(await section.getAttribute('data-motion')==='paused','persistently paused');const paused=await rail.evaluate(r=>r.scrollLeft);
  await p.waitForTimeout(500);assert(await rail.evaluate(r=>r.scrollLeft)===paused,'stationary');
  await control.press('Enter');assert(await section.getAttribute('data-motion')==='running','resumed');
  await p.emulateMedia({reducedMotion:'reduce'});await p.reload();
  assert(await section.getAttribute('data-motion')==='static','reduced motion static');
  assert(await rail.locator('.v8-logo-clone').isHidden(),'clone hidden');
  await p.emulateMedia({reducedMotion:'no-preference'});
 });
 await test('V6 menu labels are text-only',async()=>{
  await p.goto(base);assert(await p.locator('.desktop-nav .nav-button').count()===5,'5 menus');
  assert(await p.locator('.desktop-nav .nav-button span').count()===0,'no arrow spans');
 });
 await test('Desktop platform menu: 14 direct module links',async()=>{await p.goto(base);await p.locator('[data-menu=platform]').click();assert(await p.locator('#menu-platform .product-menu a').count()===14,'module count');await p.keyboard.press('Escape');assert(await p.locator('#menu-platform').isHidden(),'Escape');});
 await test('Mobile one-tap platform menu and direct link',async()=>{await p.setViewportSize({width:360,height:844});await p.goto(base);await p.locator('.mobile-toggle').click();assert(await p.locator('#mobile-menu .product-menu a').count()===14,'mobile count');await p.locator('#mobile-menu a[href*="pv-reports/"]').first().click();assert(p.url().includes('pv-reports/'),'navigation');});
 await test('Product filter counts: 14, 3, 4, 5, 4, 1',async()=>{await p.goto(base+'platform/');for(const [v,n] of [['all',14],['core',3],['case',4],['report',5],['signal',4],['data',1]]){await p.locator('[data-value="'+v+'"]').click();assert(await p.locator('[data-item]:visible').count()===n,v);}});
 await test('Domain filter and reset',async()=>{await p.goto(base+'solutions/');await p.locator('[data-select-filter=product]').selectOption('pv-case-management');assert(await p.locator('[data-item]:visible').count()===2,'two domains');await p.locator('[data-select-filter=product]').selectOption('all');assert(await p.locator('[data-item]:visible').count()===8,'all domains');});
 await test('Search abbreviations, task, typo',async()=>{for(const q of ['PVR','aggregate reporting','PV Reprots','PVCM']){await p.goto(base+'site-search/?q='+encodeURIComponent(q));const href=await p.locator('.search-result').first().getAttribute('href');assert(href.includes(q==='PVCM'?'pv-case-management':'pv-reports'),q);}});
 await test('Resources combined filters and reload',async()=>{await p.goto(base+'interact/');await p.locator('[data-resource=format]').selectOption('webinars');await p.locator('[data-resource=product]').selectOption('pv-reports');assert(await p.locator('.resource-card:visible').count()===1,'filter');await p.reload();assert(await p.locator('.resource-card:visible').count()===1,'reload');await p.locator('.resource-card:visible a').click();await p.goBack();assert(await p.locator('[data-resource=product]').inputValue()==='pv-reports','back');});
 await test('Demo context, inline validation, receipt persists',async()=>{await p.goto(base+'platform/pv-signal/');await p.locator('.page-hero a.btn').click();assert(await p.locator('[name=product]').inputValue()==='pv-signal','preselect');await p.locator('[name=name]').fill('Synthetic Visitor');await p.locator('[name=email]').fill('bad');await p.locator('[name=organization]').fill('Demo Organization');await p.locator('[name=country]').selectOption('Japan');await p.locator('[data-demo-form] button[type=submit]').click();assert(await p.locator('[name=email]').getAttribute('aria-invalid')==='true','invalid');await p.locator('[name=email]').fill('synthetic@example.test');await p.locator('[data-demo-form] button[type=submit]').click();await p.waitForURL('**/confirmation/index.html');const ref=await p.locator('[data-confirmation]').innerText();assert(ref.includes('RX-PREVIEW-'),'reference');await p.reload();assert(await p.locator('[data-confirmation]').innerText()===ref,'same receipt');});
 await test('ROI and ownership calculators',async()=>{await p.goto(base+'roi/');assert((await p.locator('[data-output]').textContent())==='50%','roi');await p.locator('[data-cost]').fill('0');assert((await p.locator('[data-output]').textContent()).includes('Unavailable'),'zero');await p.goto(base+'ownership-costs/');assert((await p.locator('[data-output]').textContent()).includes('Difference: 0'),'equal');await p.locator('[data-years]').selectOption('5');assert(await p.locator('[data-cost-schedule] > div').count()===7,'five-year schedule');});
 await test('Film inline, playback, captions, volume, expansion and Escape',async()=>{
  await p.goto(base);const video=p.locator('#film-video');const start=p.url();
  assert(await video.evaluate(v=>v.paused),'no autoplay');
  await p.locator('[data-inline-watch]').click();
  await p.waitForFunction(()=>document.querySelector('#film-video').currentTime>0,{},{timeout:12000});
  assert(p.url()===start,'same page');
  assert(await p.locator('#film-dialog').count()===0,'no modal');
  assert(await video.locator('track').count()===2,'captions');
  assert(await video.evaluate(v=>v.controls),'native controls');
  await p.locator('[data-film-volume]').fill('0.3');
  assert(await video.evaluate(v=>Math.abs(v.volume-.3)<.01),'volume');
  await p.locator('[data-film-expand]').click();
  assert(await p.locator('[data-film-layout]').getAttribute('data-film-expanded')==='true','expand');
  await p.keyboard.press('Escape');
  assert(await p.locator('[data-film-layout]').getAttribute('data-film-expanded')==='false','reduce');
  await video.evaluate(v=>v.pause());assert(await video.evaluate(v=>v.paused),'pause');
 });
 await test('Language equivalent',async()=>{await p.goto(base+'platform/pv-signal/');await p.locator('.lang').click();assert(p.url().includes('/ja/platform/pv-signal/'),'JA equivalent');assert(await p.locator('html').getAttribute('lang')==='ja','language');await p.locator('.lang').click();assert(!p.url().includes('/ja/'),'EN equivalent');});
 await test('Local cookie withdrawal',async()=>{await p.goto(base);await p.locator('footer [data-cookie]').click();await p.locator('[data-consent=accept]').click();assert(await p.evaluate(()=>localStorage.getItem('rx-consent'))==='accept','accept');await p.locator('footer [data-cookie]').click();await p.locator('[data-consent=reject]').click();assert(await p.evaluate(()=>localStorage.getItem('rx-consent'))==='reject','reject');});
 await test('V11 preserves language context',async()=>{await p.goto(base+'platform/?group=core#module-catalog');await p.locator('.lang').click();assert(p.url().includes('/ja/platform/index.html?group=core#module-catalog'),'localized context');assert(await p.locator('[data-item]:visible').count()===3,'core filter preserved');});
 // V13 regression for the exact local-file directory-listing bug.
 await test('File URL: home, menu, product, language and dynamic search',async()=>{
  await p.setViewportSize({width:1440,height:900});
  await p.goto(pathToFileURL(path.join(root,'index.html')).href);
  await p.locator('[data-menu=platform]').click();
  await p.locator('#menu-platform a[href*="pv-reports/index.html"]').first().click();
  assert(p.url().endsWith('/platform/pv-reports/index.html'),'direct file product');
  await p.locator('.lang').click();
  assert(p.url().endsWith('/ja/platform/pv-reports/index.html'),'direct localized file');
  await p.locator('.search-icon').click();
  assert(p.url().endsWith('/ja/site-search/index.html'),'search file');
  const search=p.locator('main input[type=search]').first();
  await search.fill('PVR');
  await p.locator('.search-result').first().click();
  assert(p.url().endsWith('/ja/platform/pv-reports/index.html'),'dynamic result file');
 });
 // V14 local device readability and touch-target regression.
 await test('V14 handheld header and logo control geometry',async()=>{
  for(const locale of ['', 'ja/']) for(const width of [320,360,390,768]){
   await p.setViewportSize({width,height:844});
   await p.goto(base+locale+'index.html');
   const result=await p.evaluate(()=>{
    const selectors=['.brand','.search-icon','.lang','.header-demo','.mobile-toggle'];
    const dims=selectors.map(selector=>{
     const el=document.querySelector('.site-header '+selector);
     const r=el.getBoundingClientRect();
     return {selector,width:r.width,height:r.height,left:r.left,right:r.right};
    });
    const rail=document.querySelector('[data-logo-toggle]');
    const logo=rail?.getBoundingClientRect();
    return {dims,logo:logo&&{width:logo.width,height:logo.height},
     scrollWidth:document.documentElement.scrollWidth,view:innerWidth};
   });
   assert(result.scrollWidth<=width+1,'no horizontal page overflow '+locale+width);
   assert(result.dims.every(x=>x.height>=44&&x.left>=-1&&x.right<=width+1),'visible header controls '+locale+width);
   assert(result.dims.filter(x=>x.selector!=='.brand').every(x=>x.width>=44),'44px control width');
   if(result.logo&&result.logo.width>0)assert(result.logo.width>=44&&result.logo.height>=44,'44px logo pause');
   if(locale)assert((await p.locator('[data-home-feature] time').first().innerText()).includes('年'),'JA localized date');
  }
 });
 fs.writeFileSync(output+'/browser-qa.json',JSON.stringify(report,null,2));
 console.log(JSON.stringify({viewports:report.viewportTests.length,failed:report.viewportTests.filter(x=>!x.pass),journeys:report.journeys,errors:report.errors},null,2));
 await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
