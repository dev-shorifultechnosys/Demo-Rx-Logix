import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const code=fs.readFileSync(new URL('../assets/js/visual-v23.js',import.meta.url),'utf8');
class El {
 constructor(tag){this.tag=tag;this.events={};this.children=[];this.attrs={};this.focused=false;}
 setAttribute(k,v){this.attrs[k]=v}
 removeAttribute(k){delete this[k]}
 append(...children){this.children.push(...children)}
 addEventListener(k,fn){this.events[k]=fn}
 focus(){this.focused=true}
}
class Dialog extends El {showModal(){this.open=true}close(){this.open=false;this.events.close?.()}}
let checks=0;
for(const lang of ['en','ja']){
 const original={alt:lang==='ja'?'公式製品画像':'Official product artwork'};
 const link=new El('a');link.href='file:///case-poster.webp';link.closest=()=>({querySelector:()=>original});
 const body=new El('body');
 const doc={documentElement:{lang},body,querySelectorAll:()=>[link],createElement:tag=>tag==='dialog'?new Dialog(tag):new El(tag)};
 vm.runInNewContext(code,{document:doc,HTMLDialogElement:Dialog});
 const dlg=body.children[0],bar=dlg.children[0],img=dlg.children[1],title=bar.children[0],close=bar.children[1];
 assert.equal(dlg.attrs['aria-labelledby'],'v23-image-title');checks++;
 let prevented=false;link.events.click({button:0,ctrlKey:true,preventDefault:()=>prevented=true});assert.equal(prevented,false);checks++;
 link.events.click({button:0,preventDefault:()=>prevented=true});assert(prevented&&dlg.open&&close.focused);checks++;
 assert.equal(img.src,link.href);assert.equal(img.alt,original.alt);assert.equal(title.textContent,original.alt);checks+=3;
 close.events.click();assert.equal(dlg.open,false);assert.equal(img.src,undefined);assert(link.focused);checks+=3;
 link.events.click({button:0,preventDefault:()=>{}});dlg.events.click({target:dlg});assert.equal(dlg.open,false);checks++;
}
console.log(JSON.stringify({status:'PASS',assertions:checks,scope:'Isolated EN/JA zoom dialog, explicit activation, modifier fallback, exact image source, label, close and focus restoration; not browser rendering or native Escape verification'},null,2));
