/* Isolated tests for dynamically generated links, including search and result filters.
   Not browser execution. The same localURL helper serves all dynamic navigation. */
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath,pathToFileURL} from 'node:url';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const root=fileURLToPath(new URL('../',import.meta.url));
const js=fs.readFileSync(path.join(root,'assets/js/app.js'),'utf8');
const code=js.slice(js.indexOf('  const $ ='),js.indexOf('  const query ='));
const index=vm.runInNewContext(fs.readFileSync(path.join(root,'assets/js/search-index.js'),'utf8')+'\nwindow.RX_SEARCH_INDEX',{window:{}});
let dynamic=0,historyChecks=0;
for(const locale of ['','ja/'])for(const current of ['', 'platform/pv-reports/', 'webinars/', 'site-search/']){
 const folder=locale+current,base='../'.repeat(folder.split('/').filter(Boolean).length)||'./';
 for(const mode of ['file','directory'])for(const protocol of ['file:','http:']){
  const ctx={document:{body:{dataset:{lang:locale?'ja':'en',root:base,linkMode:mode}}},location:{protocol},history:{replaceState(){throw Error('file origin blocked')}}};
  const f=vm.runInNewContext(code+'\n({localURL,replaceHistory})',ctx);
  const origin=protocol==='file:'?pathToFileURL(path.join(root,folder,'index.html')).href:'http://127.0.0.1:8080/'+folder+'index.html';
  for(const route of [...index.map(x=>x.p),'interact/','confirmation/','platform/pv-reports/']){
   const explicit=mode==='file'||protocol==='file:';
   const url=new URL(f.localURL(route),origin);
   const expected=locale+route+(explicit?'index.html':'');
   if(protocol==='file:'){assert.equal(fileURLToPath(url),path.join(root,expected));assert(fs.statSync(fileURLToPath(url)).isFile());}
   else assert.equal(url.pathname,'/'+expected);
   dynamic++;
  }
  assert.doesNotThrow(()=>f.replaceHistory('/filter?group=core'));historyChecks++;
 }
}
const result={status:'PASS',dynamic_route_checks:dynamic,history_error_fallback_checks:historyChecks,controller:'localURL used by search, typo suggestions, filter redirects, confirmation',browser:'NOT RUN'};
fs.writeFileSync(path.join(root,'docs/v13-navigation-logic-qa.json'),JSON.stringify(result,null,2)+'\n');
console.log(JSON.stringify(result,null,2));
