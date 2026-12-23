// Verify the controller without fetching external media; not a playback test.
import vm from 'node:vm';
import fs from 'node:fs';
import assert from 'node:assert/strict';
const source=fs.readFileSync(new URL('../assets/js/inner-v20.js',import.meta.url),'utf8');
function run(protocol,id='Dj0wnwzd1PI'){
 const listeners={},stopListeners={},frame={firstChild:null,append(el){this.firstChild=el},replaceChildren(){this.firstChild=null}};
 const player={hidden:true},stop={focused:false,addEventListener(n,cb){stopListeners[n]=cb},focus(){this.focused=true}};
 const card={querySelector(s){return {'[data-v20-player]':player,'[data-v20-frame]':frame,'[data-v20-stop]':stop}[s]}};
 const link={dataset:{v20Video:id,v20Title:'Official resource'},closest(){return card},addEventListener(n,cb){listeners[n]=cb},focus(){this.focused=true}};
 vm.runInNewContext(source,{document:{querySelectorAll(){return[link]},createElement(){return {}}},location:{protocol}});
 assert.equal(frame.firstChild,null);
 const e={prevented:false,preventDefault(){this.prevented=true}};
 listeners.click?.(e);
 if(protocol==='file:'||id==='invalid'){assert.equal(e.prevented,false);assert.equal(frame.firstChild,null);return;}
 assert.equal(e.prevented,true);assert.equal(player.hidden,false);assert.equal(frame.firstChild.src,'https://www.youtube-nocookie.com/embed/'+id);
 assert.equal(stop.focused,true);stopListeners.click();assert.equal(player.hidden,true);assert.equal(frame.firstChild,null);assert.equal(link.focused,true);
}
run('http:');run('https:');run('file:');run('http:','invalid');
console.log('PASS: 4 controller paths (deferred iframe, close/focus restoration, file fallback, invalid ID).');
