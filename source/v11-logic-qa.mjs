/* Isolated DOM fixtures for the actual filter and calculator controller code. */
import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('../',import.meta.url));
const js=fs.readFileSync(root+'assets/js/app.js','utf8');
const section=(a,b)=>js.slice(js.indexOf(a),js.indexOf(b));
class E{
 constructor(dataset={},value=''){this.dataset=dataset;this.value=value;this.hidden=false;this.children=[];this.events={};this.classList={toggle(){}};this.attrs={};}
 addEventListener(k,f){this.events[k]=f;}
 setAttribute(k,v){this.attrs[k]=v}
 append(...e){this.children.push(...e)}
 replaceChildren(){this.children=[]}
 fire(k){this.events[k]?.()}
}
function run(code,els,ja=false){
 const lookup=(s,scope=els)=>scope.map?.[s]??els.map[s];
 vm.runInNewContext(code,{URLSearchParams,query:new URLSearchParams(),location:{pathname:'/platform/',search:'',hash:''},history:{replaceState(){}},replaceHistory(){},localURL:s=>s,t:(en,jp)=>ja?jp:en,ja,document:{createElement:()=>new E()},$: (...a)=>lookup(...a)||null,$$:(...a)=>lookup(...a)||[]});
}
const reports=[];
for(const ja of [false,true]){
 const area=new E();area.id='module-catalog';const specs=[['case',4],['report',5],['signal',4],['data',1]],items=specs.flatMap(([key,n])=>Array.from({length:n},(_,i)=>new E({group:key,core:String(i===0&&key!=='data')})));
 const chips=['all','core',...specs.map(x=>x[0])].map(value=>new E({filter:'group',value})),counts=new E();
 area.map={'[data-filter]':chips,'[data-item]':items,'.result-count':counts};
 run(section('// Product, domain, office, and agent filters.','// Resource filters'),{map:{'[data-filter-area]':[area],'[data-catalog-select]':[]}},ja);
 ['all','core','case','report','signal','data'].forEach((v,i)=>{chips[i].fire('click');assert.equal(items.filter(x=>!x.hidden).length,[14,3,4,5,4,1][i])});
 const calc=new E({calc:'ownership'}),out=new E(),schedule=new E(),inputs=['100','50','100','40'].map(v=>new E({},v)),years=new E({},'5');
 calc.map={'[data-output]':out,'[data-cost-schedule]':schedule,'input':inputs,'[data-years]':years,'[data-build-start]':inputs[0],'[data-build-run]':inputs[1],'[data-buy-start]':inputs[2],'[data-buy-run]':inputs[3]};
 run(section('// Calculators illustrate','// Form is a CONTEST'),{map:{'[data-calc]':[calc]}},ja);
 assert.equal(schedule.children.length,7);assert.deepEqual(schedule.children.at(-1).children.slice(1).map(e=>e.textContent),['350','300']);
 inputs[1].value='-1';calc.fire('input');assert.equal(inputs[1].attrs['aria-invalid'],'true');assert.equal(schedule.children.length,0);
 const roi=new E({calc:'roi'}),res=new E(),benefit=new E({},'150'),cost=new E({},'100');roi.map={'[data-output]':res,'input':[benefit,cost],'[data-benefit]':benefit,'[data-cost]':cost};
 run(section('// Calculators illustrate','// Form is a CONTEST'),{map:{'[data-calc]':[roi]}},ja);
 assert.equal(res.textContent,'50%');cost.value='0';roi.fire('change');assert.equal(res.textContent,ja?'計算不可（費用0）':'Unavailable (zero cost)');
 reports.push({locale:ja?'JA':'EN',module_filter_counts:'14/3/4/5/4/1 PASS',five_year_accumulation:'350 / 300 PASS',negative_and_zero_cost:'PASS',ROI:'50% PASS'});
}
const output={status:'PASS',scope:'Isolated controller logic, not real-browser execution',reports};
fs.writeFileSync(root+'docs/v11-logic-qa.json',JSON.stringify(output,null,2)+'\n');console.log(output);
