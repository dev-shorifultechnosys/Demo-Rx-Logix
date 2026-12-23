// Load a third-party player only after explicit activation. Keep official
// source links usable offline, on file://, or when an embed is blocked.
document.querySelectorAll('[data-v20-video]').forEach(link=>{
 const card=link.closest('.v20-video'),player=card?.querySelector('[data-v20-player]'),frame=card?.querySelector('[data-v20-frame]'),stop=card?.querySelector('[data-v20-stop]');
 const id=link.dataset.v20Video;
 if(!player||!frame||!stop||!/^[-_a-zA-Z0-9]{11}$/.test(id))return;
 link.addEventListener('click',e=>{
  if(!/^https?:$/.test(location.protocol)||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
  e.preventDefault();
  if(!frame.firstChild){
   const iframe=document.createElement('iframe');
   iframe.src='https://www.youtube-nocookie.com/embed/'+id;
   iframe.title=link.dataset.v20Title;
   iframe.referrerPolicy='strict-origin-when-cross-origin';
   iframe.allow='encrypted-media; picture-in-picture; fullscreen';
   iframe.allowFullscreen=true;
   frame.append(iframe);
  }
  player.hidden=false;
  stop.focus();
 });
 stop.addEventListener('click',()=>{frame.replaceChildren();player.hidden=true;link.focus();});
});
