'use strict';
const menuButton = document.querySelector('.menu-toggle');
const mobileNav = document.querySelector('.mobile-nav');
function closeMenu(){mobileNav.hidden=true;menuButton.setAttribute('aria-expanded','false');}
menuButton.addEventListener('click',()=>{const open=menuButton.getAttribute('aria-expanded')!=='true';menuButton.setAttribute('aria-expanded',String(open));mobileNav.hidden=!open;});
mobileNav.querySelectorAll('a').forEach(link=>link.addEventListener('click',closeMenu));
document.addEventListener('keydown',event=>{if(event.key==='Escape'){if(!mobileNav.hidden){closeMenu();menuButton.focus();}document.querySelectorAll('details[open]').forEach(el=>el.open=false);}});
document.querySelector('.ether-button').addEventListener('click',event=>{const active=document.body.classList.toggle('ether');event.currentTarget.setAttribute('aria-pressed',String(active));});
const bgm=document.querySelector('#bgm');
const bgmButton=document.querySelector('.bgm-button');
const bgmStatus=document.querySelector('.bgm-status');
if(bgm && bgmButton){
 bgm.volume=0.4;
 function syncMusic(){const playing=!bgm.paused;bgmButton.setAttribute('aria-pressed',String(playing));const label=playing?bgmButton.dataset.pauseLabel:bgmButton.dataset.playLabel;bgmButton.setAttribute('aria-label',label);bgmButton.querySelector('[data-bgm-label]').textContent=label;}
 bgmButton.addEventListener('click',async()=>{bgmStatus.textContent='';if(!bgm.paused){bgm.pause();return;}try{if(bgm.error)bgm.load();await bgm.play();}catch(error){if(error.name!=='AbortError')bgmStatus.textContent=bgmButton.dataset.errorLabel;}finally{syncMusic();}});
 bgm.addEventListener('play',syncMusic);
 bgm.addEventListener('pause',syncMusic);
 bgm.addEventListener('error',()=>{syncMusic();bgmStatus.textContent=bgmButton.dataset.errorLabel;});
 document.querySelectorAll('[data-video]').forEach(button=>button.addEventListener('click',()=>bgm.pause()));
}
document.querySelectorAll('[data-video]').forEach(button=>button.addEventListener('click',()=>{const frame=document.createElement('iframe');frame.src='https://www.youtube-nocookie.com/embed/'+button.dataset.video+'?autoplay=1&rel=0';frame.title=button.getAttribute('aria-label');frame.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';frame.allowFullscreen=true;frame.referrerPolicy='strict-origin-when-cross-origin';button.parentElement.replaceChildren(frame);}));
const galleryLinks=Array.from(document.querySelectorAll('[data-gallery]'));
const lightbox=document.querySelector('.screenshot-dialog');
if(lightbox && typeof lightbox.showModal==='function'){
 let galleryIndex=0,opener;
 const photo=lightbox.querySelector('figure img');
 function showPhoto(index){galleryIndex=(index+galleryLinks.length)%galleryLinks.length;const link=galleryLinks[galleryIndex];photo.src=link.href;photo.alt=link.dataset.caption;lightbox.querySelector('figcaption').textContent=link.dataset.caption;lightbox.querySelector('.lightbox-count').textContent=(galleryIndex+1)+' / '+galleryLinks.length;lightbox.querySelector('.lightbox-original').href=link.href;}
 galleryLinks.forEach((link,index)=>link.addEventListener('click',event=>{event.preventDefault();opener=link;showPhoto(index);lightbox.showModal();document.body.classList.add('lightbox-open');}));
 lightbox.querySelector('[data-lightbox-close]').addEventListener('click',()=>lightbox.close());
 lightbox.querySelector('[data-lightbox-prev]').addEventListener('click',()=>showPhoto(galleryIndex-1));
 lightbox.querySelector('[data-lightbox-next]').addEventListener('click',()=>showPhoto(galleryIndex+1));
 lightbox.addEventListener('keydown',event=>{if(event.key==='ArrowLeft'){event.preventDefault();showPhoto(galleryIndex-1);}if(event.key==='ArrowRight'){event.preventDefault();showPhoto(galleryIndex+1);}});
 lightbox.addEventListener('close',()=>{document.body.classList.remove('lightbox-open');photo.removeAttribute('src');opener?.focus();});
 lightbox.addEventListener('click',event=>{if(event.target===lightbox)lightbox.close();});
}
