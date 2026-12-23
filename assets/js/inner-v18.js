/* Independent inner-page enhancement. Never blocks navigation or content. */
(() => {
 'use strict';
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
 for(const story of document.querySelectorAll('[data-v18-story]')){
   const steps=[...story.querySelectorAll('[data-v18-step]')], replay=story.querySelector('[data-v18-replay]');
   let timer=0, current=0, observer;
   function stop(){clearTimeout(timer);timer=0;observer?.disconnect();}
   function select(i){current=i;story.dataset.v18Active=String(i);steps.forEach((b,n)=>b.setAttribute('aria-pressed',String(n+1===i)));}
   function advance(){select(current+1);if(current<steps.length)timer=setTimeout(advance,900);}
   function play(){stop();if(reduced.matches){select(1);return;}current=0;advance();}
   steps.forEach((b,i)=>{b.disabled=false;b.addEventListener('click',()=>{stop();select(i+1);});});
   replay.hidden=false;replay.addEventListener('click',play);
   story.addEventListener('focusin',stop);
   reduced.addEventListener?.('change',()=>{stop();if(reduced.matches)select(1);});
   if(reduced.matches)select(1);else if('IntersectionObserver' in window){
     observer=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){observer.disconnect();play();}},{threshold:0.2});
     observer.observe(story);
   }else play();
 }
})();
