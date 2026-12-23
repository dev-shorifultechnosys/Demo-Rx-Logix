// Deterministic isolated DOM fixture. Does not claim real-browser QA.
import assert from 'node:assert/strict';
import vm from 'node:vm';
import fs from 'node:fs';
const code=fs.readFileSync(new URL('../assets/js/inner-v21.js',import.meta.url),'utf8');
const cls=()=>{const s=new Set();return {toggle:(n,on)=>on?s.add(n):s.delete(n),contains:n=>s.has(n),add:n=>s.add(n),remove:n=>s.delete(n)}};
function fixture(triage=false,reduced=false,mobile=false){
 const card={classList:cls()}, chart={classList:cls(),offsetWidth:400}, feedback={hidden:true},announcement={textContent:''};
 const button=(i)=>{const li={classList:cls(),querySelector:()=>({textContent:'Step '+i})},attrs={'aria-pressed':'false'};return {hidden:true,focus(){this.focused=true},closest:()=>li,getAttribute:n=>attrs[n],setAttribute:(n,v)=>attrs[n]=v,addEventListener:(n,f)=>{if(n==='click')li.run=f},click:()=>li.run(),li};};
 const steps=[button(0),button(1),button(2)],reset=button(3),replay=button(4);replay.closest=()=>chart;
 const rows=steps.map((_,i)=>({classList:cls(),dataset:{v21Row:triage?'0 1 2':String(i)}}));
 const table=triage?{dataset:{}}:null;
 const record={focus(){this.focused=true},scrollIntoView(){this.scrolled=true}};
 const section={querySelectorAll:s=>s==='[data-v21-step]'?steps:rows,querySelector:s=>({'[data-v21-feedback]':feedback,'[data-v21-announcement]':announcement,'.v21-triage-table':table,'[data-v21-reset]':reset,'#workflow-record':record}[s])};
 vm.runInNewContext(code,{document:{querySelectorAll:s=>s==='[data-v21-workflow]'?[section]:[replay]},window:{matchMedia:q=>({matches:q.includes("max-width")?mobile:reduced})}});
 return {steps,rows,feedback,announcement,reset,table,chart,replay,record};
}
let n=0;
for(const triage of [false,true])for(const reduced of [false,true])for(const mobile of [false,true]){
 const f=fixture(triage,reduced,mobile);
 assert(f.steps.every(b=>!b.hidden));n++;
 for(let i=0;i<3;i++){
  f.steps[i].click();assert.equal(f.steps[i].getAttribute('aria-pressed'),'true');
  assert.equal(f.steps.filter(b=>b.getAttribute('aria-pressed')==='true').length,1);
  assert.equal(f.feedback.hidden,false);assert.equal(f.announcement.textContent,'Step '+i);
  if(triage)assert.equal(f.table.dataset.v21Stage,String(i));else assert.deepEqual(f.rows.map(r=>r.classList.contains('is-current')),[0,1,2].map(j=>i===j));
  assert.equal(Boolean(f.record.focused),mobile);assert.equal(Boolean(f.record.scrolled),mobile);n+=7;
 }
 f.reset.click();assert(f.feedback.hidden);assert(f.steps[2].focused);assert(f.steps.every(b=>b.getAttribute('aria-pressed')==='false'));
 if(triage)assert.equal(f.table.dataset.v21Stage,undefined);else assert(f.rows.every(r=>!r.classList.contains('is-current')));n+=4;
 f.replay.click();assert.equal(f.chart.classList.contains('v21-chart-play'),!reduced);n++;
}
console.log(JSON.stringify({status:'PASS',assertions:n,scope:'deterministic fixture: step selection, row/column highlighting, announcements, reset, focus, replay and reduced motion'},null,2));
