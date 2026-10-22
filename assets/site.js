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
 bgmButton.addEventListener('click',async()=>{bgmStatus.textContent='';if(!bgm.paused){bgm.pause();return;}bgmButton.disabled=true;try{if(bgm.error)bgm.load();await bgm.play();}catch{bgmStatus.textContent=bgmButton.dataset.errorLabel;}finally{bgmButton.disabled=false;syncMusic();}});
 bgm.addEventListener('play',syncMusic);
 bgm.addEventListener('pause',syncMusic);
 bgm.addEventListener('error',()=>{syncMusic();bgmStatus.textContent=bgmButton.dataset.errorLabel;});
 document.querySelectorAll('[data-video]').forEach(button=>button.addEventListener('click',()=>bgm.pause()));
}
document.querySelectorAll('[data-video]').forEach(button=>button.addEventListener('click',()=>{const frame=document.createElement('iframe');frame.src='https://www.youtube-nocookie.com/embed/'+button.dataset.video+'?autoplay=1&rel=0';frame.title=button.getAttribute('aria-label');frame.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';frame.allowFullscreen=true;frame.referrerPolicy='strict-origin-when-cross-origin';button.parentElement.replaceChildren(frame);}));
