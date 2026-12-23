/* Isolated DOM-fixture unit test of the actual shared navigation controller.
   Browser geometry and assistive-technology behaviour require source/v15-browser-qa.cjs. */
import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const source=fs.readFileSync(new URL('../assets/js/app.js',import.meta.url),'utf8');
const code=source.slice(source.indexOf('  // V15 navigation:'),source.indexOf('  // Dialogs:'));
let count=0;
class El{
 constructor(name,parent=null){this.name=name;this.parent=parent;this.children=[];this.dataset={};this.attrs={};this.listeners={};this.hidden=false;this.style={setProperty:(k,v)=>this.attrs[k]=v};parent?.children.push(this);}
 setAttribute(k,v){this.attrs[k]=v}
 getAttribute(k){return this.attrs[k]}
 addEventListener(k,fn){(this.listeners[k]??=[]).push(fn)}
 emit(k,ev={}){const event={target:this,detail:1,preventDefault(){this.prevented=true},...ev};for(const fn of this.listeners[k]||[])fn(event);return event}
 contains(el){for(let n=el;n;n=n.parent)if(n===this)return true;return false}
 closest(s){return s==='.site-header'&&header.contains(this)?header:null}
 focus(){doc.activeElement=this;doc.emit('focusin',{target:this})}
 querySelector(){return this.children.find(e=>e.name.startsWith('link-'))||null}
 querySelectorAll(){return this.children}
 getClientRects(){return this.hidden||this.parent?.hidden?[]:[{width:50,height:44}]}
 getBoundingClientRect(){return {bottom:83}}
}
const doc=new El('document'),header=new El('header',doc),outside=new El('main',doc);
const ids=['platform','solutions','ai','interact','company'];
const buttons=ids.map(id=>{const e=new El('button-'+id,header);e.dataset.menu=id;e.attrs['aria-expanded']='false';return e});
const panels=ids.map(id=>{const e=new El('menu-'+id,header);e.hidden=true;new El('close-'+id,e);new El('link-first-'+id,e);new El('link-last-'+id,e);return e});
const mobile=new El('mobile-toggle',header),mobilePanel=new El('mobile-menu',header),search=new El('search',header);
mobilePanel.hidden=true;new El('link-mobile-first',mobilePanel);new El('link-mobile-last',mobilePanel);
let breakpoint,hoverChange,hoverEnabled=true,clock=0,seq=0;
const timers=new Map();
const fakeSet=(fn,ms)=>{const id=++seq;timers.set(id,{at:clock+ms,fn});return id};
const fakeClear=id=>timers.delete(id);
const advance=ms=>{const until=clock+ms;for(;;){const next=[...timers].filter(([,v])=>v.at<=until).sort((a,b)=>a[1].at-b[1].at)[0];if(!next)break;clock=next[1].at;timers.delete(next[0]);next[1].fn();}clock=until;};
const selector=s=>s==='.site-header'?header:s==='.mobile-toggle'?mobile:s==='#mobile-menu'?mobilePanel:s==='.search-icon'?search:panels.find(p=>'#'+p.name===s);
const context={document:doc,window:{innerHeight:800,addEventListener(){}},$:selector,$$:s=>s==='[data-menu]'?buttons:s==='[data-menu-close]'?panels.map(p=>p.children[0]):[],matchMedia:q=>q.includes('any-hover')?{get matches(){return hoverEnabled},addEventListener:(k,fn)=>hoverChange=fn}:{addEventListener:(k,fn)=>breakpoint=fn},setTimeout:fakeSet,clearTimeout:fakeClear};
vm.runInNewContext(code,context);
const only=(n)=>{assert.deepEqual(panels.map(p=>!p.hidden),ids.map((_,i)=>i===n));count++};
const focus=e=>{assert.equal(doc.activeElement,e);count++};
buttons[0].emit('click');only(0);assert.equal(header.attrs['--v15-menu-available'],'707px');
buttons[1].emit('click');only(1);buttons[1].emit('click');only(-1);
buttons[2].emit('click',{detail:0});only(2);focus(panels[2].children[1]);doc.emit('keydown',{key:'Escape'});only(-1);focus(buttons[2]);
buttons[3].emit('click');panels[3].children[0].emit('click');only(-1);focus(buttons[3]);
buttons[0].focus();buttons[0].emit('click');buttons[0].emit('keydown',{key:'Tab',shiftKey:false});focus(panels[0].children[1]);
panels[0].children[2].focus();doc.emit('keydown',{key:'Tab',shiftKey:false});only(-1);focus(buttons[1]);
buttons[4].emit('keydown',{key:'ArrowDown'});only(4);focus(panels[4].children[1]);panels[4].children[2].focus();doc.emit('keydown',{key:'Tab',shiftKey:false});only(-1);focus(search);
buttons[0].emit('click');panels[0].children[0].focus();doc.emit('keydown',{key:'Tab',shiftKey:true});only(-1);focus(buttons[0]);
buttons[2].emit('click');doc.emit('click',{target:outside});only(-1);
buttons[2].emit('click');outside.focus();only(-1);
mobile.emit('click',{detail:0});assert.equal(mobilePanel.hidden,false);focus(mobilePanel.children[0]);doc.emit('keydown',{key:'Escape'});assert.equal(mobilePanel.hidden,true);focus(mobile);
mobile.emit('click');assert.equal(mobilePanel.hidden,false);breakpoint();assert.equal(mobilePanel.hidden,true);only(-1);
buttons[3].emit('click');breakpoint();only(-1);
// V16 mouse-intent interactions: all tests use the actual controller and deterministic timers.
const pointer=(el,k,target=null,type='mouse')=>el.emit(k,{pointerType:type,relatedTarget:target});
outside.focus();
pointer(buttons[0],'pointerenter');advance(179);only(-1);advance(1);only(0);
pointer(buttons[0],'pointerleave',null);advance(200);only(0);pointer(panels[0],'pointerenter');advance(500);only(0);
pointer(panels[0],'pointerleave',outside);advance(319);only(0);advance(1);only(-1);
// Crossing a nearby trigger changes panel after intent delay, not before.
pointer(buttons[0],'pointerenter');advance(180);only(0);
pointer(buttons[0],'pointerleave',buttons[1]);pointer(buttons[1],'pointerenter');advance(179);only(0);advance(1);only(1);
// First explicit click pins hover-open menu; leave doesn't close; second closes.
buttons[1].emit('click');pointer(buttons[1],'pointerleave',outside);advance(600);only(1);
buttons[1].emit('click');only(-1);
// A quick accidental fly-by doesn't open. Touch and non-hover devices don't hover.
pointer(buttons[2],'pointerenter');advance(70);pointer(buttons[2],'pointerleave',outside);advance(500);only(-1);
pointer(buttons[2],'pointerenter',null,'touch');advance(500);only(-1);
hoverEnabled=false;hoverChange();pointer(buttons[2],'pointerenter');advance(500);only(-1);
buttons[2].emit('click');only(2);buttons[2].emit('click');only(-1);
hoverEnabled=true;hoverChange();
// Escape/X/outside click cancel pending opens, no delayed reopen.
pointer(buttons[3],'pointerenter');doc.emit('keydown',{key:'Escape'});advance(500);only(-1);
pointer(buttons[3],'pointerenter');advance(180);panels[3].children[0].emit('click');advance(500);only(-1);focus(buttons[3]);
pointer(buttons[4],'pointerenter');doc.emit('click',{target:outside});advance(500);only(-1);
pointer(buttons[4],'pointerenter');breakpoint();advance(500);only(-1);
// Preserve a keyboard-focused link when the mouse passes another trigger.
buttons[0].emit('keydown',{key:'ArrowDown'});only(0);focus(panels[0].children[1]);pointer(buttons[1],'pointerenter');advance(500);only(0);
doc.emit('keydown',{key:'Escape'});only(-1);focus(buttons[0]);
// A mouse-open submenu is dismissible with Escape and cannot reopen by stale timers.
outside.focus();pointer(buttons[4],'pointerenter');advance(180);only(4);pointer(panels[4],'pointerleave',outside);doc.emit('keydown',{key:'Escape'});advance(500);only(-1);focus(buttons[4]);
const result={status:'PASS',assertions_of_open_state_and_focus:count,scope:'Isolated controller DOM fixture with deterministic hover timers; no real browser rendering',hover_open_ms:180,hover_close_ms:320};
fs.writeFileSync(new URL('../docs/v16-controller-checks.json',import.meta.url),JSON.stringify(result,null,2)+'\n');console.log(result);
