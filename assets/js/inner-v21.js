// Progressive enhancement: all example content is available without JS.
// The visitor chooses a step; no autoplay, timers or synthetic product UI.
document.querySelectorAll('[data-v21-workflow]').forEach(section=>{
 const steps=Array.from(section.querySelectorAll('[data-v21-step]'));
 const rows=Array.from(section.querySelectorAll('[data-v21-row]'));
 const feedback=section.querySelector('[data-v21-feedback]');
 const announcement=section.querySelector('[data-v21-announcement]');
 const table=section.querySelector('.v21-triage-table');
 const reset=section.querySelector('[data-v21-reset]');
 if(!steps.length||!rows.length||!feedback||!announcement||!reset)return;
 const show=(selection)=>{
  steps.forEach((button,i)=>{
   const active=i===selection;
   button.setAttribute('aria-pressed',String(active));
   button.closest('li').classList.toggle('is-current',active);
  });
  rows.forEach(row=>row.classList.toggle('is-current',!table&&selection>=0&&row.dataset.v21Row.split(' ').includes(String(selection))));
  if(table){if(selection>=0)table.dataset.v21Stage=String(selection);else delete table.dataset.v21Stage;}
  feedback.hidden=selection<0;
  announcement.textContent=selection<0?'':steps[selection].closest('li').querySelector('p').textContent;
 };
 const record=section.querySelector('#workflow-record');
 steps.forEach((button,i)=>{button.hidden=false;button.addEventListener('click',()=>{
  show(i);
  // The record is below the three step cards on narrow screens. Move focus
  // there only on user selection, not on load. Reset returns to that step.
  if(record&&window.matchMedia('(max-width: 760px)').matches){
   record.focus({preventScroll:true});
   record.scrollIntoView({block:'start',behavior:'instant'});
  }
 });});
 reset.addEventListener('click',()=>{const active=steps.find(b=>b.getAttribute('aria-pressed')==='true');show(-1);(active||steps[0]).focus();});
});
document.querySelectorAll('[data-v21-chart]').forEach(button=>{
 const chart=button.closest('.v11-chart');
 if(!chart)return;
 button.hidden=false;
 button.addEventListener('click',()=>{
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  chart.classList.remove('v21-chart-play');
  void chart.offsetWidth;
  chart.classList.add('v21-chart-play');
 });
});
