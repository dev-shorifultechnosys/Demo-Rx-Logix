// Progressive enhancement: exact original product artwork. Plain links still
// work if JS/dialog is unavailable. No external calls or automatic playback.
(() => {
 const links=[...document.querySelectorAll('main a[data-v23-zoom]')];
 if(!links.length || typeof HTMLDialogElement==='undefined' || !HTMLDialogElement.prototype.showModal)return;
 const ja=document.documentElement.lang==='ja';
 const dialog=document.createElement('dialog');
 dialog.className='v23-lightbox';
 dialog.setAttribute('aria-labelledby','v23-image-title');
 const bar=document.createElement('div');bar.className='v23-lightbox-bar';
 const title=document.createElement('h2');title.id='v23-image-title';
 const close=document.createElement('button');close.type='button';close.textContent='×';
 close.setAttribute('aria-label',ja?'画像を閉じる':'Close image');
 const image=document.createElement('img');image.alt='';
 bar.append(title,close);dialog.append(bar,image);document.body.append(dialog);
 let opener=null;
 links.forEach(link=>link.addEventListener('click',event=>{
  if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey||event.button!==0)return;
  const original=link.closest('figure')?.querySelector('img');
  if(!original)return;
  event.preventDefault();opener=link;
  title.textContent=original.alt|| (ja?'製品画像':'Product artwork');
  image.alt=title.textContent;image.src=link.href;
  dialog.showModal();close.focus();
 }));
 close.addEventListener('click',()=>dialog.close());
 dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
 dialog.addEventListener('close',()=>{image.removeAttribute('src');opener?.focus();opener=null});
})();
