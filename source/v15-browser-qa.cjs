/* Run with START-PREVIEW.bat / node source/serve.mjs, after installing Playwright
   and chromium: npm install playwright && npx playwright install chromium.
   This is a real-browser test recipe, not a claim of an executed browser pass. */
const {chromium}=require('playwright');
const fs=require('fs'),path=require('path'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({headless:true,...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{})});
 const page=await browser.newPage(), base=process.env.PREVIEW_URL||'http://127.0.0.1:8080/';
 const results=[],errors=[];page.on('pageerror',e=>errors.push(e.message));
 const out=path.resolve(__dirname,'../docs/previews-v15');fs.mkdirSync(out,{recursive:true});
 const checks={'platform':23,'solutions':9,'ai':3,'interact':8,'company':6};
 for(const locale of ['', 'ja/'])for(const width of [320,360,390,768,920,921,1024,1280,1440,1920]){
  const height=width<=390?844:900;
  await page.setViewportSize({width,height});
  await page.goto(base+locale+'index.html');
  const body=await page.evaluate(()=>document.documentElement.scrollWidth);
  assert(body<=width+1,'page overflow '+locale+width);
  if(width<=920){
   await page.locator('.mobile-toggle').click();
   const mobile=page.locator('#mobile-menu');assert(await mobile.isVisible());
   assert.equal(await mobile.locator('.product-menu a').count(),14);
   const dims=await mobile.locator('a:visible').evaluateAll(els=>els.map(a=>{const r=a.getBoundingClientRect();return {w:r.width,h:r.height,l:r.left,r:r.right}}));
   assert.equal(dims.length,49);assert(dims.every(d=>d.w>=44&&d.h>=44&&d.l>=0&&d.r<=width+1),'touch geometry');
   assert(await mobile.evaluate(e=>e.scrollWidth<=e.clientWidth+1),'mobile menu overflow');
   if(width===390)await page.screenshot({path:path.join(out,(locale?'ja':'en')+'-mobile-menu.png')});
   await mobile.locator('.product-menu a[href*="pv-reports/index.html"]').click();
   assert(page.url().includes(locale+'platform/pv-reports/index.html'));
   results.push({locale,width,menu:'mobile',pass:true});
  }else{
   for(const [id,n] of Object.entries(checks)){
    const button=page.locator('[data-menu="'+id+'"]'),panel=page.locator('#menu-'+id);
    await button.click();await panel.waitFor({state:'visible'});
    assert.equal(await panel.locator('a').count(),n);
    assert.equal(await page.locator('.mega-panel:visible').count(),1);
    await page.waitForTimeout(200);
    const dims=await panel.evaluate(e=>{const r=e.getBoundingClientRect();return {l:r.left,r:r.right,t:r.top,b:r.bottom,w:e.scrollWidth,c:e.clientWidth}});
    assert(dims.l>=-1&&dims.r<=width+1&&dims.t>=0&&dims.b<=height+1&&dims.w<=dims.c+1,'panel overflow '+locale+width+id);
    if(width===1440)await page.screenshot({path:path.join(out,(locale?'ja':'en')+'-'+id+'.png')});
    await page.keyboard.press('Escape');assert(await panel.isHidden());assert(await button.evaluate(e=>document.activeElement===e));
    results.push({locale,width,menu:id,pass:true});
   }
   // V16 real mouse hover: enter, cross to the panel, leave, switch, pin and close.
   // Only when an actual hover-capable desktop is available.
   if(width===1440){
    const platform=page.locator('[data-menu="platform"]'), panel=page.locator('#menu-platform');
    const solutions=page.locator('[data-menu="solutions"]'), solPanel=page.locator('#menu-solutions');
    await page.locator('main').evaluate(e=>e.focus?.());
    await platform.hover();await panel.waitFor({state:'visible'});
    await panel.hover({position:{x:25,y:25}});await page.waitForTimeout(400);assert(await panel.isVisible(),'hover grace');
    await page.mouse.move(4,Math.min(height-5,850));await panel.waitFor({state:'hidden'});
    await platform.hover();await panel.waitFor({state:'visible'});
    await solutions.hover();await solPanel.waitFor({state:'visible'});assert(await panel.isHidden(),'hover switching');
    await solutions.click();await page.mouse.move(4,Math.min(height-5,850));await page.waitForTimeout(400);
    assert(await solPanel.isVisible(),'click pins hover disclosure');
    await solutions.click();assert(await solPanel.isHidden(),'second click closes');
    await page.mouse.move(4,850);await solutions.hover();await solPanel.waitFor({state:'visible'});
    await page.keyboard.press('Escape');assert(await solPanel.isHidden(),'escape closes hover');
    await page.mouse.move(4,850);
    results.push({locale,width,menu:'V16 hover and click',pass:true});
   }
   const p=page.locator('[data-menu="platform"]');await p.focus();await p.press('Enter');
   assert(await page.locator('#menu-platform .product-menu a').first().evaluate(e=>e===document.activeElement));
   await page.locator('#menu-platform .product-menu a[href*="pv-reports/index.html"]').click();
   assert(page.url().includes(locale+'platform/pv-reports/index.html'));
  }
 }
 await browser.close();assert.deepEqual(errors,[]);
 const r={status:'PASS',results,errors};fs.writeFileSync(path.resolve(__dirname,'../docs/v15-browser-checks.json'),JSON.stringify(r,null,2));console.log('PASS',results.length);
})().catch(e=>{console.error(e);process.exit(1)});
