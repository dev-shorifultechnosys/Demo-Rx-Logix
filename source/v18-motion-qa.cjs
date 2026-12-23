const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');
const code=fs.readFileSync(path.join(__dirname,'../assets/js/inner-v18.js'),'utf8');
function fixture(reduce=false){
 let pending=[],nextId=0,observer;
 const make=()=>({disabled:true,hidden:true,attrs:{},f:{},setAttribute(k,v){this.attrs[k]=v},addEventListener(k,f){this.f[k]=f},fire(k){this.f[k]?.()}});
 const buttons=[make(),make(),make()],replay=make(),s=make(),media=make();s.dataset={};media.matches=reduce;
 s.querySelectorAll=()=>buttons;s.querySelector=()=>replay;
 class IO{constructor(f){this.f=f;observer=this;this.disconnected=false;}observe(){}disconnect(){this.disconnected=true;}}
 vm.runInNewContext(code,{window:{matchMedia:()=>media,IntersectionObserver:IO},IntersectionObserver:IO,document:{querySelectorAll:()=>[s]},setTimeout(f){pending.push([++nextId,f]);return nextId},clearTimeout(id){pending=pending.filter(x=>x[0]!==id)}});
 return {s,buttons,replay,media,observer,tick(){const t=pending.shift();t?.[1]()},pending:()=>pending.length};
}
let checks=0;const test=(f)=>{f();checks++};
test(()=>{const x=fixture();assert(x.buttons.every(b=>!b.disabled));assert(!x.replay.hidden)});
test(()=>{const x=fixture();x.observer.f([{isIntersecting:true}]);assert.equal(x.s.dataset.v18Active,'1');x.tick();assert.equal(x.s.dataset.v18Active,'2');x.tick();assert.equal(x.s.dataset.v18Active,'3');assert.equal(x.pending(),0)});
test(()=>{const x=fixture();x.observer.f([{isIntersecting:true}]);x.buttons[2].fire('click');assert.equal(x.s.dataset.v18Active,'3');assert.equal(x.pending(),0);assert.deepEqual(x.buttons.map(b=>b.attrs['aria-pressed']),['false','false','true'])});
test(()=>{const x=fixture();x.observer.f([{isIntersecting:true}]);x.s.fire('focusin');assert.equal(x.pending(),0);x.replay.fire('click');assert.equal(x.s.dataset.v18Active,'1')});
test(()=>{const x=fixture(true);assert.equal(x.s.dataset.v18Active,'1');x.replay.fire('click');assert.equal(x.pending(),0);x.buttons[1].fire('click');assert.equal(x.s.dataset.v18Active,'2')});
test(()=>{const x=fixture();x.observer.f([{isIntersecting:true}]);x.media.matches=true;x.media.fire('change');assert.equal(x.pending(),0);assert.equal(x.s.dataset.v18Active,'1')});
test(()=>{const x=fixture();x.buttons[1].fire('click');assert(x.observer.disconnected);assert.equal(x.s.dataset.v18Active,'2')});
console.log(JSON.stringify({status:'PASS',motion_controller_checks:checks,browser:'NOT RUN'},null,2));
