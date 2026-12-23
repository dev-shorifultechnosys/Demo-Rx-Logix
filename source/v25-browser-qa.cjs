/* Optional local browser matrix for the private preview. No uploads.
   Install Playwright locally: npm install --no-save playwright
   npx playwright install chromium
   node source/v25-browser-qa.cjs
   Optional FULL_MATRIX=1 (360,390,768,1024,1440) and CAPTURE=1 (screenshots).
   Use browser screenshots for human visual review; geometry tests are not WCAG sign-off. */
const fs=require('fs'),path=require('path'),{spawn}=require('child_process');
const {chromium}=require('playwright');
const root=path.resolve(__dirname,'..'),dir=path.resolve(root,'../RxLogix-V25-browser-QC');
const port=18173,origin='http://127.0.0.1:'+port;
const sizes=process.env.FULL_MATRIX==='1'?[[360,800],[390,844],[768,1024],[1024,768],[1440,900]]:[[390,844],[1440,900]];
const capture=process.env.CAPTURE==='1';
function walk(d){return fs.readdirSync(d,{withFileTypes:true}).flatMap(x=>x.isDirectory()&&!['assets','source','docs','node_modules'].includes(x.name)?walk(path.join(d,x.name)):x.isFile()&&x.name==='index.html'?[path.join(d,x.name)]:[])}
const routes=walk(root).map(f=>path.relative(root,f).split(path.sep).join('/')).filter(f=>f!=='index.html'&&f!=='ja/index.html').sort();
const result={routes:routes.length,viewports:sizes,checks:[],issues:[]};
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{
 let browser,server;
 try{
  fs.mkdirSync(dir,{recursive:true});
  browser=await chromium.launch({headless:true,...(process.env.CHROME_PATH?{executablePath:process.env.CHROME_PATH}:{})});
  server=spawn(process.execPath,['source/serve.mjs'],{cwd:root,env:{...process.env,PORT:String(port)},stdio:'ignore'});
  for(let i=0;i<30;i++){try{if((await fetch(origin+'/')).ok)break}catch{}await sleep(150);}
  for(const [width,height] of sizes){
   const ctx=await browser.newContext({viewport:{width,height},reducedMotion:'reduce',deviceScaleFactor:1});
   await ctx.route('**/*',r=>r.request().url().startsWith(origin+'/')?r.continue():r.abort());
   for(const route of routes){
    const page=await ctx.newPage(),errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    page.on('response',r=>{if(r.url().startsWith(origin+'/')&&r.status()>=400)errors.push(r.status()+' '+r.url())});
    try{
     await page.goto(origin+'/'+route,{waitUntil:'load',timeout:20000});
     await page.evaluate(()=>document.fonts.ready);
     const check=await page.evaluate(()=>{
      const problems=[],main=document.querySelector('main'),h=main.querySelector('h1'),w=document.documentElement.clientWidth;
      if(document.documentElement.scrollWidth>w+2)problems.push('Document horizontal overflow');
      if(!h||h.getBoundingClientRect().width<1)problems.push('Missing/hidden heading');
      const hero=main.querySelector('.v24-module-hero'),demo=hero?.querySelector('a.btn.primary');
      if(hero&&demo&&demo.getBoundingClientRect().bottom>innerHeight)problems.push('Product demo CTA below initial viewport');
      const broken=[...main.querySelectorAll('img')].filter(i=>i.complete&&!i.naturalWidth);
      if(broken.length)problems.push('Broken local image(s): '+broken.length);
      const iconOverflows=[...main.querySelectorAll('.v11-symbol svg,.v24-domain-icon svg,.v25-resource-symbol svg')].filter(s=>{const a=s.getBoundingClientRect(),b=s.parentElement.getBoundingClientRect();return a.width>0&&(a.width>b.width+1||a.height>b.height+1)});
      if(iconOverflows.length)problems.push('Icon container overflow: '+iconOverflows.length);
      return {heading:h?.textContent,problems};
     });
     result.checks.push({route,width,height,heading:check.heading});
     for(const issue of [...errors,...check.problems])result.issues.push({route,width,issue});
     if(capture){const file=route.replace(/\/index\.html$/,'').replace(/\//g,'--')+'-'+width+'.png';await page.screenshot({path:path.join(dir,file),fullPage:true,animations:'disabled'});}
    }catch(e){result.issues.push({route,width,issue:String(e.message)})}
    finally{await page.close()}
   }
   await ctx.close();
  }
  result.status=result.issues.length?'REVIEW':'PASS';
 }catch(e){result.status='NOT COMPLETED';result.error=String(e.message);process.exitCode=1}
 finally{
  if(browser)await browser.close();
  if(server)server.kill();
  fs.writeFileSync(path.join(dir,'browser-qc.json'),JSON.stringify(result,null,2));
  console.log(JSON.stringify({status:result.status,checks:result.checks.length,issues:result.issues.length,error:result.error,output:dir},null,2));
 }
})();
