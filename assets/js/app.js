/* RxLogix V8 – Progressive enhancement for the static site.
   Each controller is independently initialized; HTML links work without JS.
   Do not add secrets, patient information, or Salesforce credentials here. */
(() => {
  'use strict';
  const $ = (s, el=document) => el.querySelector(s);
  const $$ = (s, el=document) => [...el.querySelectorAll(s)];
  const ja = document.body.dataset.lang === 'ja';
  const t = (en,jp) => ja ? jp : en;
  const base = document.body.dataset.root || './';
  const locale = ja ? 'ja/' : '';
  // Match build.mjs: explicit filenames in private preview, clean routes in release.
  const localURL = p => base + locale + p + (document.body.dataset.linkMode !== 'directory' || location.protocol === 'file:' ? 'index.html' : '');
  // Some file:// origins disallow History API changes. Do not break filtering.
  const replaceHistory = url => { try { history.replaceState(null, '', url); } catch { /* Keep the current UI state. */ } };
  const query = new URLSearchParams(location.search);
  const safeStore = {
    get(k,session=false){try{return (session?sessionStorage:localStorage).getItem(k)}catch{return null}},
    set(k,v,session=false){try{(session?sessionStorage:localStorage).setItem(k,v);return true}catch{return false}}
  };
  // V12: consent-aware source attribution. Only known page routes are recorded.
  // No phone, email, name, arbitrary query, or user-entered fields are retained.
  function approvedSource() {
    if(safeStore.get('rx-consent')!=='accept')return '';
    const source=query.get('source')||'';
    return source==='home'||(window.RX_SEARCH_INDEX||[]).some(r=>r.p===source)?source:'';
  }
  function purgeAttribution(){
    safeStore.set('rx-events','[]',true);
    try{
      const receipt=JSON.parse(safeStore.get('rx-demo-receipt',true)||'null');
      if(receipt?.source){delete receipt.source;delete receipt.sourceConsentAt;safeStore.set('rx-demo-receipt',JSON.stringify(receipt),true);}
    }catch{}
  }
  // Optional local-only event ledger. No personal fields or network requests.
  const log = (event) => {
    if(safeStore.get('rx-consent')!=='accept') return;
    try {
      const list=JSON.parse(safeStore.get('rx-events',true)||'[]');
      if(!list.some(x=>x.event===event&&x.page===document.body.dataset.page)){
        const source=approvedSource();
        list.push({event,page:document.body.dataset.page,time:new Date().toISOString(),...(source?{source}:{})});
        safeStore.set('rx-events',JSON.stringify(list),true);
      }
    }catch{}
  };

  // Customer logo rail: continuous, seamless movement with no visible scrollbar.
  // The duplicate list is decorative (aria-hidden), and the control is accessible
  // on hover / focus and on touch devices. No motion for reduced-motion users.
  const logoRail=$('[data-logo-rail]');
  if(logoRail){
    const section=$('[data-logo-section]'), original=$('[data-logo-original]'),
      control=$('[data-logo-toggle]'), pauseIcon=$('[data-motion-icon="pause"]'),
      playIcon=$('[data-motion-icon="play"]'), motion=matchMedia('(prefers-reduced-motion: reduce)');
    let frame=0,last=null,position=0,span=0,userPaused=false,hover=false,railFocused=false,
      visible=!('IntersectionObserver' in window),enabled=false,drag=null,touch=null;
    function stop(){
      if(frame){cancelAnimationFrame(frame);frame=0;}
      last=null;position=logoRail.scrollLeft;
    }
    function running(){return enabled&&!motion.matches&&!userPaused&&!hover&&!railFocused&&visible&&!document.hidden;}
    function tick(now){
      frame=0;
      if(!running()){stop();return;}
      if(last!==null){const elapsed=Math.min(64,Math.max(0,now-last));position=(position+elapsed*.043)%span;logoRail.scrollLeft=position;}
      last=now;frame=requestAnimationFrame(tick);
    }
    function update(){
      control.hidden=!enabled;
      pauseIcon.hidden=userPaused;playIcon.hidden=!userPaused;
      control.setAttribute('aria-pressed',String(userPaused));
      control.setAttribute('aria-label',t('Pause customer logo movement','顧客ロゴの動きを一時停止'));
      section.dataset.motion=enabled?(userPaused?'paused':'running'):'static';
      if(running()){if(!frame){position=logoRail.scrollLeft%span;last=null;frame=requestAnimationFrame(tick);}}else stop();
    }
    function configure(){
      stop();enabled=false;
      if(!motion.matches){
        // Measure one repeated group including its trailing gap, not viewport width.
        section.dataset.motion='running';span=original.getBoundingClientRect().width;
        enabled=span>logoRail.clientWidth+2;
      }
      if(!enabled){section.dataset.motion='static';logoRail.scrollLeft=0;span=0;}
      update();
    }
    function setPaused(value){userPaused=value;update();}
    control.addEventListener('click',()=>setPaused(!userPaused));
    logoRail.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){hover=true;update();}});
    logoRail.addEventListener('pointerleave',()=>{hover=false;update();});
    logoRail.addEventListener('focusin',()=>{railFocused=true;update();});
    logoRail.addEventListener('focusout',()=>{railFocused=false;update();});
    logoRail.addEventListener('wheel',e=>{if(Math.abs(e.deltaX)>0||e.shiftKey)setPaused(true);},{passive:true});
    logoRail.addEventListener('touchstart',e=>{const p=e.touches[0];touch=p?{x:p.clientX,y:p.clientY}:null;},{passive:true});
    logoRail.addEventListener('touchmove',e=>{const p=e.touches[0];if(enabled&&touch&&p){const dx=Math.abs(p.clientX-touch.x),dy=Math.abs(p.clientY-touch.y);if(dx>8&&dx>dy)setPaused(true);}},{passive:true});
    for(const event of ['touchend','touchcancel'])logoRail.addEventListener(event,()=>{touch=null;},{passive:true});
    logoRail.addEventListener('keydown',e=>{
      if(!enabled)return;
      if(e.key===' '||e.key==='Enter'){e.preventDefault();setPaused(!userPaused);}
      if(['ArrowLeft','ArrowRight','Home','End','PageUp','PageDown'].includes(e.key))setPaused(true);
    });
    logoRail.addEventListener('pointerdown',e=>{
      if(!enabled||e.pointerType!=='mouse'||e.button!==0)return;
      // Permit drag while paused. A deliberate Resume restores continuous motion.
      setPaused(true);drag={id:e.pointerId,x:e.clientX,scroll:logoRail.scrollLeft};
      logoRail.dataset.dragging='true';logoRail.setPointerCapture?.(e.pointerId);
    });
    logoRail.addEventListener('pointermove',e=>{if(drag&&drag.id===e.pointerId)logoRail.scrollLeft=drag.scroll+drag.x-e.clientX;});
    for(const event of ['pointerup','pointercancel','lostpointercapture'])logoRail.addEventListener(event,()=>{drag=null;delete logoRail.dataset.dragging;});
    if('IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>{visible=entries.some(e=>e.isIntersecting);update();},{threshold:0});observer.observe(logoRail);}
    motion.addEventListener('change',configure);
    document.addEventListener('visibilitychange',update);
    if('ResizeObserver' in window){const ro=new ResizeObserver(configure);ro.observe(logoRail);}else window.addEventListener('resize',configure);
    configure();
  }

  // V15 navigation: V16 adds mouse hover intent without removing disclosure clicks.
  // Mouse opens briefly, a click pins the panel; touch and keyboard stay explicit.
  const header=$('.site-header');
  const menuButtons=$$('[data-menu]');
  const mobile=$('.mobile-toggle'), mobileMenu=$('#mobile-menu');
  let openButton=null,openMode=null;
  let hoverOpenTimer=null,hoverCloseTimer=null,pendingButton=null;
  const hoverMedia=matchMedia('(min-width: 921px) and (any-hover: hover) and (any-pointer: fine)');
  const mouseHover=e=>hoverMedia.matches&&e.pointerType==='mouse';
  // Grace periods keep the view stable when crossing the header-panel gap;
  // explicit click/keyboard actions never depend on pointer timing.
  const HOVER_OPEN=180,HOVER_CLOSE=320;
  function cancelHoverOpen(){clearTimeout(hoverOpenTimer);hoverOpenTimer=null;pendingButton=null;}
  function cancelHoverClose(){clearTimeout(hoverCloseTimer);hoverCloseTimer=null;}
  function cancelHover(){cancelHoverOpen();cancelHoverClose();}

  const panelFor=b=>$('#menu-'+b.dataset.menu);
  const firstLink=panel=>panel?.querySelector('a[href]:not([hidden])');
  const focusControl=el=>el?.focus({preventScroll:true});
  function availableMenuHeight(){
    if(!header)return;
    const viewport=window.visualViewport?.height||window.innerHeight;
    const y=header.getBoundingClientRect().bottom;
    header.style.setProperty('--v15-menu-available',Math.max(90,Math.floor(viewport-y-10))+'px');
  }
  function closeMenus(restore=false){
    cancelHover();const previous=openButton;openButton=null;openMode=null;
    menuButtons.forEach(b=>{b.setAttribute('aria-expanded','false');const panel=panelFor(b);if(panel)panel.hidden=true;});
    if(restore)focusControl(previous);
  }
  function closeMobile(restore=false){
    if(!mobile||!mobileMenu)return;
    mobileMenu.hidden=true;mobile.setAttribute('aria-expanded','false');
    if(restore)focusControl(mobile);
  }
  function openMenu(b,keyboard=false,mode='explicit'){
    closeMobile();closeMenus();availableMenuHeight();
    const panel=panelFor(b);if(!panel)return;
    b.setAttribute('aria-expanded','true');panel.hidden=false;panel.scrollTop=0;openButton=b;openMode=mode;
    if(keyboard)focusControl(firstLink(panel));
  }
  function scheduleHoverClose(){
    cancelHoverClose();
    if(openMode!=='hover')return;
    hoverCloseTimer=setTimeout(()=>{
      hoverCloseTimer=null;if(openMode==='hover')closeMenus();
    },HOVER_CLOSE);
  }
  function inActivePair(target){
    return !!(openButton&&target&&(openButton.contains(target)||panelFor(openButton)?.contains(target)));
  }
  function beginHover(b,e){
    if(!mouseHover(e))return;
    // Do not hide a focused submenu link when a different trigger is hovered.
    if(openButton&&openButton!==b&&panelFor(openButton)?.contains(document.activeElement))return;
    cancelHoverClose();cancelHoverOpen();
    if(openButton===b)return;
    pendingButton=b;
    hoverOpenTimer=setTimeout(()=>{
      if(pendingButton!==b||!hoverMedia.matches)return;
      openMenu(b,false,'hover');
    },HOVER_OPEN);
  }
  menuButtons.forEach(b=>{
    const panel=panelFor(b);
    b.addEventListener('pointerenter',e=>beginHover(b,e));
    b.addEventListener('pointerleave',e=>{
      if(!mouseHover(e))return;
      if(pendingButton===b)cancelHoverOpen();
      if(!inActivePair(e.relatedTarget))scheduleHoverClose();
    });
    panel?.addEventListener('pointerenter',e=>{
      if(!mouseHover(e))return;cancelHover();
    });
    panel?.addEventListener('pointerleave',e=>{
      if(mouseHover(e)&&!inActivePair(e.relatedTarget))scheduleHoverClose();
    });
    b.addEventListener('click',e=>{
      cancelHover();
      if(openButton===b){
        if(openMode==='hover'){
          // First click after hover keeps the panel open. Second click closes.
          openMode='explicit';if(e.detail===0)focusControl(firstLink(panel));
        }else closeMenus();
      }else openMenu(b,e.detail===0,'explicit');
    });
    b.addEventListener('keydown',e=>{
      if(e.key==='ArrowDown'){e.preventDefault();openMenu(b,true);}
      else if(e.key==='Tab'&&!e.shiftKey&&openButton===b){
        e.preventDefault();cancelHover();openMode='explicit';focusControl(firstLink(panel));
      }
    });
  });
  $$('[data-menu-close]').forEach(b=>b.addEventListener('click',()=>closeMenus(true)));
  mobile?.addEventListener('click',e=>{
    closeMenus();
    if(!mobileMenu.hidden)closeMobile();
    else{availableMenuHeight();mobileMenu.hidden=false;mobileMenu.scrollTop=0;mobile.setAttribute('aria-expanded','true');
      if(e.detail===0)focusControl(firstLink(mobileMenu));}
  });
  document.addEventListener('click',e=>{if(!e.target.closest('.site-header')){closeMenus();closeMobile();}});
  document.addEventListener('focusin',e=>{
    if(header&&!header.contains(e.target)){closeMenus();closeMobile();}
    else if(openButton&&panelFor(openButton)?.contains(e.target)){cancelHover();openMode='explicit';}
  });
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape'){
      cancelHover();
      if(openButton){e.preventDefault();closeMenus(true);}
      else if(mobileMenu&&!mobileMenu.hidden){e.preventDefault();closeMobile(true);}
      return;
    }
    // Logical Tab order around a desktop disclosure, without trapping focus.
    if(e.key==='Tab'&&openButton){
      const trigger=openButton,panel=panelFor(trigger);
      if(!panel.contains(document.activeElement))return;
      const items=[...panel.querySelectorAll('a[href],button:not([disabled])')].filter(el=>el.getClientRects().length);
      const active=document.activeElement;
      if(e.shiftKey&&active===items[0]){e.preventDefault();closeMenus(true);}
      else if(!e.shiftKey&&active===items.at(-1)){
        e.preventDefault();const next=menuButtons[menuButtons.indexOf(trigger)+1]||$('.search-icon');
        closeMenus();focusControl(next);
      }
    }
  });
  matchMedia('(min-width: 921px)').addEventListener('change',()=>{closeMobile();closeMenus();availableMenuHeight();});
  hoverMedia.addEventListener('change',()=>{cancelHover();if(!hoverMedia.matches&&openMode==='hover')closeMenus();});
  window.addEventListener('resize',availableMenuHeight,{passive:true});
  window.visualViewport?.addEventListener('resize',availableMenuHeight,{passive:true});
  if('ResizeObserver' in window&&header){new ResizeObserver(availableMenuHeight).observe(header);}

  // Dialogs: native modal handles keyboard focus trapping and Escape.
  let dialogTrigger=null;
  function showDialog(d,trigger){dialogTrigger=trigger;d.showModal();$('.close',d)?.focus();}
  $$('[data-cookie]').forEach(b=>b.addEventListener('click',()=>{
    $('[data-consent-state]').textContent=t('Current choice: ','現在の設定：')+(safeStore.get('rx-consent')||t('not set','未設定'));
    showDialog($('#cookie-dialog'),b);
  }));
  $$('dialog').forEach(d=>{
    $('[data-close]',d)?.addEventListener('click',()=>d.close());
    d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close();}});
    d.addEventListener('close',()=>{const video=$('video',d);if(video)video.pause();dialogTrigger?.focus();dialogTrigger=null;});
  });
  $$('[data-consent]').forEach(b=>b.addEventListener('click',()=>{safeStore.set('rx-consent',b.dataset.consent);if(b.dataset.consent==='reject')purgeAttribution();else if(document.body.dataset.page==='request-a-demo/')log('demo_start');$('#cookie-dialog').close();}));
  // Inline video: actual native controls, no new page and no modal. Hero request is
  // a user gesture. If playback is blocked, the native controls and transcript remain.
  const film=$('#film-video');
  if(film){
    const card=$('[data-inline-film]'), layout=$('[data-film-layout]'), cover=$('[data-film-cover]'),
      play=$('[data-inline-play]'), expand=$('[data-film-expand]'), sizeLabel=$('[data-film-size-label]'),
      volume=$('[data-film-volume]'), tools=$('[data-film-tools]'), message=$('#film-error'),
      transcript=$('[data-film-transcript]'),close=$('[data-film-close]');
    let trigger=null, expanded=false, active=false;
    const reduce=matchMedia('(prefers-reduced-motion: reduce)');
    cover.hidden=false;tools.hidden=false;
    // Respect the platform's volume handling. On iOS the hardware controls may own media volume.
    try{film.volume=Number(volume.value);}catch{}
    volume.addEventListener('input',()=>{try{film.muted=false;film.volume=Number(volume.value);}catch{}});
    film.addEventListener('volumechange',()=>{volume.value=String(film.muted?0:film.volume);});
    function showError(){message.hidden=false;cover.hidden=false;transcript.open=true;}
    function attemptPlay(){
      message.hidden=true;active=true;close.hidden=false;
      try{
        const promise=film.play();
        if(promise?.catch)promise.catch(error=>{if(film.error||film.networkState===3||error?.name==='NotSupportedError')showError();else cover.hidden=false;});
      }catch{showError();}
    }
    function size(open){
      expanded=open;layout.dataset.filmExpanded=String(open);
      if(open){active=true;close.hidden=false;}
      expand.setAttribute('aria-expanded',String(open));
      sizeLabel.textContent=open?t('Reduce','縮小'):t('Expand','拡大');
      if(open)card.scrollIntoView({behavior:reduce.matches?'instant':'smooth',block:'start'});
    }
    // Reset only this embedded player and restore the control that opened it.
    function closeFilm(){
      film.pause();try{film.currentTime=0;}catch{}
      size(false);active=false;message.hidden=true;cover.hidden=false;close.hidden=true;
      (trigger||play).focus();trigger=null;
    }
    close.addEventListener('click',closeFilm);
    play.addEventListener('click',()=>{trigger=play;attemptPlay();film.focus({preventScroll:true});});
    $$('[data-inline-watch]').forEach(link=>link.addEventListener('click',event=>{
      event.preventDefault();trigger=link;
      card.scrollIntoView({behavior:reduce.matches?'instant':'smooth',block:'start'});
      // Call play directly within this explicit Watch Film click, not a page-load event.
      attemptPlay();film.focus({preventScroll:true});
    }));
    expand.addEventListener('click',()=>size(!expanded));
    film.addEventListener('play',()=>{active=true;close.hidden=false;log('film_start');});
    film.addEventListener('playing',()=>{cover.hidden=true;message.hidden=true;if(document.activeElement===play)film.focus({preventScroll:true});});
    film.addEventListener('ended',()=>{log('film_complete');cover.hidden=false;});
    film.addEventListener('error',showError);
    film.querySelector('source:last-of-type')?.addEventListener('error',showError);
    // Source elements may fail individually before fallback succeeds. Only a final media error opens the transcript.
    film.addEventListener('loadeddata',()=>{message.hidden=true;});
    film.addEventListener('pause',()=>{if(film.currentTime===0)cover.hidden=false;});
    card.addEventListener('keydown',e=>{
      if(e.key!=='Escape'||document.fullscreenElement)return;
      if(active||expanded){e.preventDefault();closeFilm();}
    });
  }

  // V11: preserve intent when switching to the equivalent language page.
  // Only known non-form routing parameters are retained; no field data is used.
  const languageLink=$('.lang');
  languageLink?.addEventListener('click',()=>{
    const target=new URL(languageLink.href,location.href);
    const current=new URLSearchParams(location.search);
    for(const k of ['product','domain','source','group','region','format','q','campaign','utm_source','utm_medium','utm_campaign']){
      if(current.has(k))target.searchParams.set(k,current.get(k));
    }
    if(location.hash && document.getElementById(location.hash.slice(1)))target.hash=location.hash;
    languageLink.href=target.href;
  });
  // Product, domain, office, and agent filters.
  $$('[data-filter-area]').forEach(area=>{
    let key='group', value='all';
    const chips=$$('[data-filter]',area), select=$('[data-select-filter]',area);
    if(chips.length)key=chips[0].dataset.filter;
    if(select)key=select.dataset.selectFilter;
    const items=$$('[data-item]',area);
    function filter(k,v,update=true){
      key=k;value=v;let count=0;
      for(const item of items){const match=v==='all'||(v==='core'?item.dataset.core==='true':item.dataset[k]===v);item.hidden=!match;if(match)count++;}
      chips.forEach(b=>{const active=b.dataset.value===v&&b.dataset.filter===k;b.classList.toggle('active',active);b.setAttribute('aria-pressed',active);});
      if(select)select.value=v;
      const countText=$('.result-count',area);if(countText)countText.textContent=t(count+' results',count+' 件');
      const empty=$('.empty',area);if(empty)empty.hidden=count>0;
      if(update){const params=new URLSearchParams(location.search);v==='all'?params.delete(k):params.set(k,v);replaceHistory(location.pathname+(params.size?'?'+params:'')+location.hash);}
    }
    chips.forEach(b=>b.addEventListener('click',()=>filter(b.dataset.filter,b.dataset.value)));
    select?.addEventListener('change',()=>filter(key,select.value));
    $('[data-reset]',area)?.addEventListener('click',()=>filter(key,'all'));
    const initial=query.get(key)||'all';
    filter(key,initial,false);
    if(area.id==='module-catalog')$$('[data-catalog-select]').forEach(a=>a.addEventListener('click',()=>filter('group',a.dataset.catalogSelect)));
  });
  // Resource filters use query string to persist state across reload and Back.
  $$('[data-resource-filter]').forEach(area=>{
    const selects=$$('[data-resource]',area),input=$('[data-query]',area), cards=$$('.resource-card',area);
    const originalFormat=selects.find(s=>s.dataset.resource==='format')?.value||'all';
    selects.forEach(s=>{if(query.has(s.dataset.resource)&&[...s.options].some(o=>o.value===query.get(s.dataset.resource)))s.value=query.get(s.dataset.resource);});
    input.value=query.get('q')||'';
    function apply(update=true){const q=input.value.trim().toLowerCase();let count=0;
      for(const card of cards){const ok=card.dataset.expired!=='true'&&selects.every(s=>s.value==='all'||card.dataset[s.dataset.resource]===s.value)&&(!q||card.dataset.keywords.includes(q));card.hidden=!ok;if(ok)count++;}
      $('.result-count',area).textContent=t(count+' resources',count+' 件');$('.empty',area).hidden=count>0;
      if(update){const params=new URLSearchParams();selects.forEach(s=>{if(s.value!=='all')params.set(s.dataset.resource,s.value);});if(q)params.set('q',input.value);replaceHistory(location.pathname+(params.size?'?'+params:''));}
    }
    selects.forEach(s=>s.addEventListener('change',()=>{if(originalFormat!=='all'&&s.dataset.resource==='format'&&s.value!==originalFormat){const p=new URLSearchParams();selects.forEach(x=>{if(x.value!=='all')p.set(x.dataset.resource,x.value)});if(input.value)p.set('q',input.value);location.href=localURL('interact/')+(p.size?'?'+p:'');return;}apply();}));
    input.addEventListener('input',()=>apply());const clear=()=>{input.value='';selects.forEach(s=>s.value=s.dataset.resource==='format'?originalFormat:'all');apply();};
    $('[data-clear-res]',area)?.addEventListener('click',clear);
    $('[data-clear-res-secondary]',area)?.addEventListener('click',clear);apply(false);
  });
  // V12: event lifecycle. In addition to build-time filtering, a tab open
  // across an event boundary moves cards and closes its booking action.
  function syncEvents(){
    const now=Date.now();
    $$('[data-event-start][data-event-end]').forEach(el=>{
      const start=Date.parse(el.dataset.eventStart),end=Date.parse(el.dataset.eventEnd);
      if(!Number.isFinite(start)||!Number.isFinite(end))return;
      const archived=now>=end,upcoming=now<start;
      const status=$('[data-event-status]',el);
      if(status)status.textContent=archived?t('Past event','過去のイベント'):upcoming?t('Upcoming event','開催予定イベント'):t('In progress','開催中');
      const registration=$('[data-event-register]',el);
      if(registration){
        registration.hidden=!upcoming;
        if(!upcoming)registration.setAttribute('aria-disabled','true');
      }
      const closed=$('[data-event-closed]',el);if(closed)closed.hidden=!archived;
      const cal=el.closest('[data-event-calendar]');
      if(cal){const target=$('[data-event-group="'+(archived?'archive':'upcoming')+'"]',cal);if(target&&el.parentElement!==target)target.append(el);}
    });
    $$('[data-event-calendar]').forEach(cal=>{
      for(const name of ['upcoming','archive']){
        const group=$('[data-event-group="'+name+'"]',cal),empty=$('[data-event-empty="'+name+'"]',cal);
        if(group&&empty)empty.hidden=group.children.length>0;
        if(group){const ordered=[...group.children].sort((a,b)=>name==='upcoming'?Date.parse(a.dataset.eventStart)-Date.parse(b.dataset.eventStart):Date.parse(b.dataset.eventStart)-Date.parse(a.dataset.eventStart));
          if(ordered.some((el,i)=>group.children[i]!==el))ordered.forEach(el=>group.append(el));}
      }
    });
  }
  if($('[data-event-start][data-event-end]')){
    syncEvents();
    setInterval(syncEvents,30000);
    document.addEventListener('visibilitychange',()=>{if(!document.hidden)syncEvents();});
    document.addEventListener('click',event=>{const link=event.target.closest('[data-event-register]');if(link){const eventCard=link.closest('[data-event-end]');if(!eventCard||Date.now()>=Date.parse(eventCard.dataset.eventStart)){event.preventDefault();syncEvents();}}});
  }
  // Expired approvals never remain displayed in an open page. A scheduled
  // rebuild is still required to remove their HTML, URLs and search records.
  function hideExpiredApprovals(){
    $$('[data-approval-until]').forEach(el=>{
      const deadline=Date.parse(el.dataset.approvalUntil+'T23:59:59Z');
      if(!Number.isFinite(deadline)||Date.now()>deadline){
        if(el.matches('[data-inline-film]')){
          $('video',el)?.pause();
          $$('[data-inline-watch]').forEach(a=>a.hidden=true);
        }
        el.hidden=true;
        el.dataset.expired='true';
      }
    });
  }
  if($('[data-approval-until]')){
    hideExpiredApprovals();
    setInterval(hideExpiredApprovals,30000);
    document.addEventListener('visibilitychange',()=>{if(!document.hidden)hideExpiredApprovals();});
  }
  // Accessible report tabs.
  const tabs=$$('[data-report-tab]');
  function reportTab(v){tabs.forEach(b=>{b.classList.toggle('active',b.dataset.reportTab===v);b.setAttribute('aria-pressed',b.dataset.reportTab===v)});$$('[data-report-row]').forEach(row=>row.hidden=row.dataset.reportRow!==v);}
  tabs.forEach(b=>b.addEventListener('click',()=>reportTab(b.dataset.reportTab)));if(tabs.length)reportTab('periodic');

  // Search index is generated at build time, including approved-public or
  // clearly labeled concept preview pages. No query leaves the browser.
  const search=$('[data-site-search]');
  if(search){
    const input=$('input',search),result=$('[data-search-results]');
    input.value=query.get('q')||'';
    const normalize=s=>String(s||'').toLowerCase().trim();
    function score(item,q){
      const title=normalize(ja?item.ja:item.title),all=normalize([item.title,item.ja,item.desc,item.jaDesc,item.keywords,item.p].join(' '));
      if(q==='pvr'||q==='pv reprots'||q==='aggregate reporting')return item.p==='platform/pv-reports/'?100:0;
      if(q==='pvcm')return item.p==='platform/pv-case-management/'?100:0;
      if(title===q)return 100;if(title.includes(q))return 80;if(all.includes(q))return 50;return q.split(/\s+/).every(x=>all.includes(x))?20:0;
    }
    function run(update=true){const q=normalize(input.value);result.replaceChildren();
      if(update)replaceHistory(location.pathname+(q?'?q='+encodeURIComponent(input.value):''));
      if(!q){result.textContent=t('Try PV Reports, PV Signal or a domain.','製品名や領域名で検索してください。');return;}
      const matches=(window.RX_SEARCH_INDEX||[]).map(i=>({i,n:score(i,q)})).filter(x=>x.n>0).sort((a,b)=>b.n-a.n).slice(0,30);
      if(q==='pv reprots'){
        const suggestion=document.createElement('a');suggestion.className='btn outline';suggestion.href=localURL('platform/pv-reports/');suggestion.textContent=t('Did you mean PV Reports?','PV Reportsをお探しですか？');result.append(suggestion);
      }
      const status=document.createElement('p');status.className='result-count';status.textContent=t(matches.length+' matching pages',matches.length+' 件');result.append(status);
      matches.forEach(({i})=>{const a=document.createElement('a');a.className='search-result';a.href=localURL(i.p);const h=document.createElement('h3');h.textContent=ja?i.ja:i.title;const p=document.createElement('p');p.textContent=ja?i.jaDesc:i.desc;const s=document.createElement('small');s.textContent=t('Open page ↗','ページを開く ↗');a.append(h,p,s);result.append(a);});
      if(!matches.length){const p=document.createElement('p');p.textContent=t('No results. Try a different term or contact RxLogix.','結果がありません。別の検索語をお試しください。');result.append(p);for(const [url,label] of [['platform/',t('Platform','プラットフォーム')],['solutions/',t('Solutions','ソリューション')],['contact/',t('Contact','お問い合わせ')]]){const a=document.createElement('a');a.className='btn outline';a.href=localURL(url);a.textContent=label;result.append(a);}}
    }
    search.addEventListener('submit',e=>{e.preventDefault();run();});run(false);
  }
  // Calculators illustrate user-entered values only; no commercial price claims.
  $$('[data-calc]').forEach(calc=>{
    const out=$('[data-output]',calc),schedule=$('[data-cost-schedule]',calc),num=s=>Number($(s,calc).value);
    const fmt=v=>v.toLocaleString(ja?'ja-JP':'en-US',{maximumFractionDigits:2});
    const unit=t('k USD','千米ドル');
    const chart=$('[data-v24-costchart]',calc);
    // Display relative lengths and exact values; numbers are user inputs only.
    function chartValues(entries,suffix=''){
      if(!chart)return;
      chart.replaceChildren();chart.hidden=!entries.length;
      if(!entries.length)return;
      const title=document.createElement('h4');title.textContent=t('Comparison of your example inputs','入力した例の比較');chart.append(title);
      const max=Math.max(...entries.map(e=>e[1]),0);
      for(const [label,value] of entries){
        const row=document.createElement('div');row.className='v24-cost-row';
        const name=document.createElement('span'),valueText=document.createElement('strong'),track=document.createElement('div'),bar=document.createElement('i');
        name.textContent=label;valueText.textContent=fmt(value)+(suffix?' '+suffix:'');
        track.className='v24-cost-track';track.setAttribute('aria-hidden','true');
        bar.style.setProperty('--amount',(max?value/max*100:0)+'%');
        track.append(bar);row.append(name,valueText,track);chart.append(row);
      }
    }
    function addRow(values){
      if(!schedule)return;
      const row=document.createElement('div');
      values.forEach(v=>{const cell=document.createElement('span');cell.textContent=v;row.append(cell);});schedule.append(row);
    }
    const update=()=>{
      const inputs=$$('input',calc);
      if(schedule)schedule.replaceChildren();
      let invalid=false;
      inputs.forEach(x=>{const bad=x.value===''||!Number.isFinite(Number(x.value))||Number(x.value)<0;x.setAttribute('aria-invalid',String(bad));invalid||=bad;});
      if(invalid){chartValues([]);out.textContent=t('Enter non-negative amounts.','0以上の金額を入力してください。');return;}
      if(calc.dataset.calc==='roi'){
        const cost=num('[data-cost]'),benefit=num('[data-benefit]');
        const ratio=(benefit-cost)/cost*100;
        out.textContent=cost===0?t('Unavailable (zero cost)','計算不可（費用0）'):Number.isFinite(ratio)?fmt(ratio)+'%':t('Enter smaller amounts.','金額を小さくしてください。');
        chartValues([[t('Benefit','効果'),benefit],[t('Cost','費用'),cost]]);
      }else{
        const years=num('[data-years]'),bs=num('[data-build-start]'),br=num('[data-build-run]'),ss=num('[data-buy-start]'),sr=num('[data-buy-run]');
        const build=bs+br*years,buy=ss+sr*years;
        if(!Number.isFinite(build)||!Number.isFinite(buy)){chartValues([]);out.textContent=t('Enter smaller amounts.','金額を小さくしてください。');return;}
        chartValues([[t('Build','内製'),build],[t('Subscribe','サブスクリプション'),buy]],unit);
        out.textContent=t('Build: ','内製：')+fmt(build)+unit+'\n'+t('Subscribe: ','サブスクリプション：')+fmt(buy)+unit+'\n'+t('Difference: ','差額：')+fmt(build-buy)+unit;
        addRow([t('Period','期間'),t('Build: annual / accumulated','内製：年額／累計'),t('Subscribe: annual / accumulated','購入：年額／累計')]);
        addRow([t('Initial','初期'),fmt(bs),fmt(ss)]);
        for(let i=1;i<=years;i++)addRow([t('Year ','年 ')+i,fmt(br)+' / '+fmt(bs+br*i),fmt(sr)+' / '+fmt(ss+sr*i)]);
      }
    };
    calc.addEventListener('input',update);calc.addEventListener('change',update);update();
  });

  // Form is a CONTEST PREVIEW ONLY. No entered identity is stored, logged or
  // transmitted. A local non-PII receipt must be saved before success.
  const form=$('[data-demo-form]');
  if(form){
    const product=form.elements.product,domain=form.elements.domain;
    if([...product.options].some(o=>o.value===query.get('product')))product.value=query.get('product');
    if([...domain.options].some(o=>o.value===query.get('domain')))domain.value=query.get('domain');
    log('demo_start');
    let submitting=false;
    form.addEventListener('submit',e=>{
      e.preventDefault();if(submitting)return;
      const required=$$('[required]',form),errors=[];
      for(const field of required){
        let message='';const value=field.value.trim();
        if(!value)message=t('Please complete this field.','必須項目を入力してください。');
        else if(field.type==='email'&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))message=t('Enter a valid work email.','有効なメールアドレスを入力してください。');
        field.setAttribute('aria-invalid',String(!!message));$('#'+field.name+'-error').textContent=message;if(message)errors.push(field);
      }
      if(errors.length){errors[0].focus();$('.form-status',form).textContent=t('Please correct the marked fields.','指摘された項目を修正してください。');return;}
      submitting=true;const submit=$('button[type=submit]',form);submit.disabled=true;
      let ref;try{ref='RX-PREVIEW-'+crypto.randomUUID().slice(0,8).toUpperCase();}catch{ref='RX-PREVIEW-'+Date.now().toString(36).toUpperCase();}
      const source=approvedSource();
      const receipt={reference:ref,product:product.value,domain:domain.value,created:new Date().toISOString(),preview:true,...(source?{source,sourceConsentAt:new Date().toISOString()}:{})};
      if(!safeStore.set('rx-demo-receipt',JSON.stringify(receipt),true)){
        $('.form-status',form).textContent=t('Local storage unavailable. Please retry. No request has been submitted.','ローカル保存に失敗しました。再試行してください。');submitting=false;submit.disabled=false;return;
      }
      log('demo_submit');form.reset();location.href=localURL('confirmation/')+(location.protocol==='file:'?'#preview-'+ref:'');
    });
  }
  const confirmation=$('[data-confirmation]');
  if(confirmation){
    let r=null;try{r=JSON.parse(safeStore.get('rx-demo-receipt',true)||'null')}catch{}
    // File URLs may have isolated session storage. Only a synthetic reference crosses files.
    const diskRef=location.protocol==='file:' && /^#preview-(RX-PREVIEW-[A-Z0-9]{6,20})$/.exec(location.hash)?.[1];
    if(!r?.preview&&diskRef){r={preview:true,reference:diskRef};}
    if(r?.preview&&r.reference){confirmation.replaceChildren();const h=document.createElement('h2');h.textContent=t('Preview complete.','プレビュー完了。');const p=document.createElement('p');p.textContent=t('Local reference: ','ローカル参照番号：')+r.reference;const note=document.createElement('p');note.textContent=t('This is a local test receipt only. No live request was sent.','ローカルテストの受付番号です。実際の送信は行われていません。');confirmation.append(h,p,note);}
  }
  if(document.body.dataset.page.startsWith('platform/')&&document.body.dataset.page!=='platform/')log('product_view');
})();
