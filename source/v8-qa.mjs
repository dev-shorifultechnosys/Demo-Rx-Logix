/* Isolated source logic tests (not a real browser). */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import {customerLogos,visibleCustomerLogos} from './customer-logos.mjs';
const now=new Date('2026-12-22T12:00:00Z');
assert.equal(visibleCustomerLogos(false,now).length,9);
assert.equal(visibleCustomerLogos(true,now).length,0);
const first=customerLogos[0],original={...first};
Object.assign(first,{status:'approved',reviewer:'synthetic-test',approvedUntil:'2026-12-23'});
assert.equal(visibleCustomerLogos(true,now).length,1);
assert.equal(visibleCustomerLogos(true,new Date('2026-12-24')).length,0);
Object.assign(first,original);
const src=fs.readFileSync(new URL('../assets/js/app.js',import.meta.url),'utf8');
const railBlock=src.slice(src.indexOf('  // Customer logo rail:'),src.indexOf('  // V15 navigation:'));
function railTest(reduced=false,small=false){
 let observer,seq=0,resize;const frames=new Map(),listeners={},docListeners={},motionListeners={};
 const rail={scrollLeft:0,clientWidth:1000,dataset:{},addEventListener:(k,v)=>listeners[k]=v};
 const section={dataset:{}},original={getBoundingClientRect:()=>({width:small?700:1600})};
 const attrs={},control={hidden:true,addEventListener:(k,v)=>listeners.control=v,setAttribute:(k,v)=>attrs[k]=v};
 const pause={},play={},motion={matches:reduced,addEventListener:(k,v)=>motionListeners[k]=v};
 const map={'[data-logo-rail]':rail,'[data-logo-section]':section,'[data-logo-original]':original,'[data-logo-toggle]':control,'[data-motion-icon="pause"]':pause,'[data-motion-icon="play"]':play};
 const doc={hidden:false,addEventListener:(k,v)=>docListeners[k]=v};
 const context={$:s=>map[s],t:(en,ja)=>en,matchMedia:()=>motion,window:{IntersectionObserver:true,addEventListener:(k,v)=>resize=v},document:doc,IntersectionObserver:class{constructor(fn){observer=fn;}observe(){}},requestAnimationFrame:f=>{frames.set(++seq,f);return seq},cancelAnimationFrame:k=>frames.delete(k)};
 vm.runInNewContext(railBlock,context);
 observer([{isIntersecting:true}]);
 if(reduced||small){assert.equal(section.dataset.motion,'static');assert(control.hidden);assert.equal(frames.size,0);return;}
 assert.equal(section.dataset.motion,'running');assert(!control.hidden);assert.equal(frames.size,1);
 const advance=time=>{const [id,fn]=frames.entries().next().value;frames.delete(id);fn(time)};
 // A full loop including >5 seconds and a seam wrap. The same group continues.
 for(let time=0;time<=40000;time+=50)advance(time);
 assert.equal(frames.size,1);assert(rail.scrollLeft>0&&rail.scrollLeft<1600);
 assert(Math.abs(rail.scrollLeft-120)<.2,'wrap at 1600px without stopping');
 listeners.pointerenter({pointerType:'mouse'});assert.equal(frames.size,0);
 listeners.pointerleave();assert.equal(frames.size,1);
 listeners.focusin();assert.equal(frames.size,0);listeners.focusout();assert.equal(frames.size,1);
 listeners.touchstart({touches:[{clientX:10,clientY:10}]});listeners.touchmove({touches:[{clientX:12,clientY:50}]});assert.equal(section.dataset.motion,'running');
 listeners.touchmove({touches:[{clientX:50,clientY:12}]});assert.equal(section.dataset.motion,'paused');listeners.control();assert.equal(section.dataset.motion,'running');
 listeners.control();assert.equal(section.dataset.motion,'paused');assert.equal(attrs['aria-pressed'],'true');assert.equal(frames.size,0);
 listeners.control();assert.equal(section.dataset.motion,'running');assert.equal(frames.size,1);
 observer([{isIntersecting:false}]);assert.equal(frames.size,0);
 observer([{isIntersecting:true}]);assert.equal(frames.size,1);
 doc.hidden=true;docListeners.visibilitychange();assert.equal(frames.size,0);
 doc.hidden=false;docListeners.visibilitychange();assert.equal(frames.size,1);
 motion.matches=true;motionListeners.change();assert.equal(section.dataset.motion,'static');assert(control.hidden);assert.equal(frames.size,0);
}
railTest();railTest(true);railTest(false,true);
const filmBlock=src.slice(src.indexOf('  // Inline video:'),src.indexOf('  // Product, domain'));
function element(){return {events:{},dataset:{},hidden:true,addEventListener(k,v){this.events[k]=v},setAttribute(k,v){this[k]=v},focus(){this.focused=true},scrollIntoView(){this.scrolled=true;}};}
for(const locale of ['en','ja']){
 const film=Object.assign(element(),{volume:.7,muted:false,paused:true,currentTime:0,plays:0,play(){this.plays++;this.paused=false;return Promise.resolve()},pause(){this.paused=true},querySelector(){return null}});
 const card=element(),layout=element(),cover=element(),play=element(),expand=element(),sizeLabel=element(),volume=Object.assign(element(),{value:'.7'}),tools=element(),message=element(),transcript=element(),hero=element(),close=element();
 const map={'#film-video':film,'[data-inline-film]':card,'[data-film-layout]':layout,'[data-film-cover]':cover,'[data-inline-play]':play,'[data-film-expand]':expand,'[data-film-size-label]':sizeLabel,'[data-film-volume]':volume,'[data-film-tools]':tools,'#film-error':message,'[data-film-transcript]':transcript,'[data-film-close]':close};
 vm.runInNewContext(filmBlock,{$:s=>map[s],$$:()=>[hero],matchMedia:()=>({matches:false}),t:(en,ja)=>locale==='ja'?ja:en,document:{activeElement:null},log(){}});
 assert.equal(film.plays,0);
 hero.events.click({preventDefault(){}});assert.equal(film.plays,1);assert(card.scrolled);assert.equal(close.hidden,false);
 film.events.playing();assert.equal(cover.hidden,true);
 volume.value='.3';volume.events.input();assert.equal(film.volume,.3);
 expand.events.click();assert.equal(layout.dataset.filmExpanded,'true');
 card.events.keydown({key:'Escape',preventDefault(){}});assert.equal(layout.dataset.filmExpanded,'false');assert(film.paused);assert(close.hidden);assert(hero.focused);
 play.events.click();film.currentTime=6;film.pause();close.events.click();assert.equal(film.currentTime,0);assert(play.focused);assert(cover.hidden===false);
 film.events.error();assert.equal(transcript.open,true);assert.equal(message.hidden,false);
}
console.log(JSON.stringify({source_logic:'PASS',customer_logos:9,release_gate:'PASS',continuous_loop:'PASS (40 seconds, seamless wrap)',pause_focus_reduced_motion_visibility:'PASS',inline_media_controls:'PASS (EN/JA mock DOM)',browser_execution:'NOT RUN'},null,2));
