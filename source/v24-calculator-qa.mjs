// Exercise the actual application calculator block in a deterministic DOM fixture.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const app=fs.readFileSync(new URL('../assets/js/app.js',import.meta.url),'utf8');
const marker=app.indexOf('  // Calculators illustrate user-entered values only');
const start=app.indexOf("  $$('[data-calc]')",marker);
const end=app.indexOf('\n  });',start)+6;
assert(start>0&&end>start);
const block=app.slice(start,end);
class E{
 constructor(value=''){this.value=value;this.children=[];this.dataset={};this.hidden=false;this.attrs={};this.style={setProperty:(k,v)=>{this[k]=v}};this.events={};}
 append(...els){this.children.push(...els)}
 replaceChildren(){this.children=[]}
 setAttribute(k,v){this.attrs[k]=v}
 addEventListener(k,fn){this.events[k]=fn}
}
let n=0;
function eq(a,b){assert.equal(a,b);n++}
function fixture(type,ja=false){
 const calc=new E(), out=new E(), schedule=type==='ownership'?new E():null,chart=new E();
 calc.dataset.calc=type;
 const fields=type==='roi'?{'[data-benefit]':new E('150'),'[data-cost]':new E('100')}:{'[data-build-start]':new E('100'),'[data-build-run]':new E('50'),'[data-buy-start]':new E('100'),'[data-buy-run]':new E('50'),'[data-years]':new E('3')};
 const selectors={'[data-output]':out,'[data-cost-schedule]':schedule,'[data-v24-costchart]':chart,...fields};
 vm.runInNewContext(block,{document:{createElement:()=>new E()},$:q=>selectors[q],$$:q=>q==='[data-calc]'?[calc]:Object.entries(fields).filter(([k])=>k!=='[data-years]').map(([,e])=>e),ja,t:(en,jp)=>ja?jp:en});
 return {calc,out,schedule,chart,fields,update:()=>calc.events.input()};
}
for(const ja of [false,true]){
 const a=fixture('roi',ja);
 eq(a.out.textContent,'50%');eq(a.chart.children.length,3);
 eq(a.chart.children[1].children[2].children[0]['--amount'],'100%');
 eq(a.chart.children[2].children[1].textContent,'100');
 a.fields['[data-cost]'].value='0';a.update();eq(a.out.textContent,ja?'計算不可（費用0）':'Unavailable (zero cost)');
 a.fields['[data-cost]'].value='-1';a.update();eq(a.chart.hidden,true);eq(a.fields['[data-cost]'].attrs['aria-invalid'],'true');
 a.fields['[data-cost]'].value='100';a.fields['[data-benefit]'].value='100';a.update();eq(a.out.textContent,'0%');eq(a.chart.hidden,false);
 const b=fixture('ownership',ja);
 eq(b.schedule.children.length,5);eq(b.chart.children[1].children[2].children[0]['--amount'],'100%');eq(b.chart.children[2].children[2].children[0]['--amount'],'100%');
 assert(b.out.textContent.includes(ja?'差額：0':'Difference: 0'));n++;
 b.fields['[data-years]'].value='5';b.update();eq(b.schedule.children.length,7);eq(b.schedule.children.at(-1).children[1].textContent,'50 / 350');
 b.fields['[data-buy-run]'].value='0';b.update();eq(b.schedule.children.at(-1).children[2].textContent,'0 / 100');
 b.fields['[data-build-start]'].value='';b.update();eq(b.chart.hidden,true);eq(b.schedule.children.length,0);
}
const report={status:'PASS',assertions:n,scope:'Real calculator code with isolated EN/JA DOM fixture; equal inputs, period, ROI zero, invalid fields and chart values; not a browser rendering'};
console.log(JSON.stringify(report,null,2));fs.writeFileSync(new URL('../docs/v24-calculator-checks.json',import.meta.url),JSON.stringify(report,null,2)+'\n');
