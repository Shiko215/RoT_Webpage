'use strict';
(() => {
 const id=window.ROT_CONFIG?.ga4MeasurementId || '';
 if(!/^G-[A-Z0-9]+$/.test(id))return;
 let allowed=false,loaded=false;
 window.dataLayer=window.dataLayer || [];
 window.gtag=window.gtag || function(){window.dataLayer.push(arguments);};
 const gtag=window.gtag;
 window['ga-disable-'+id]=true;
 gtag('consent','default',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
 function update(granted){
  allowed=granted===true;window['ga-disable-'+id]=!allowed;
  gtag('consent','update',{analytics_storage:allowed?'granted':'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
  if(!allowed||loaded)return;
  loaded=true;gtag('js',new Date());
  gtag('config',id,{send_page_view:true,allow_google_signals:false,allow_ad_personalization_signals:false,page_location:location.origin+location.pathname});
  const script=document.createElement('script');script.async=true;script.src='https://www.googletagmanager.com/gtag/js?id='+encodeURIComponent(id);document.head.append(script);
 }
 function readConsent(event){try{if(typeof window.getCkyConsent==='function'){update(window.getCkyConsent()?.categories?.analytics===true);return;}if(event?.detail?.categories){update(event.detail.categories.analytics===true);return;}const cookie=document.cookie.split(';').map(part=>part.trim()).find(part=>part.startsWith('cookieyes-consent='));const value=cookie?decodeURIComponent(cookie.slice('cookieyes-consent='.length)):'';update(/(?:^|,)analytics:yes(?:,|$)/.test(value));}catch{update(false);}}
 document.addEventListener('cookieyes_banner_loaded',readConsent);
 document.addEventListener('cookieyes_banner_load',readConsent);
 document.addEventListener('cookieyes_consent_update',event=>{if(Array.isArray(event.detail?.accepted))update(event.detail.accepted.includes('analytics'));else readConsent();});
 readConsent();
 document.addEventListener('click',event=>{
  if(!allowed)return;
  const target=event.target.closest('[data-track],[data-video]');if(!target)return;
  if(target.dataset.video)gtag('event','trailer_play',{video_id:target.dataset.video,site_language:document.documentElement.lang});
  else gtag('event',target.dataset.track,{placement:target.dataset.placement||'footer',site_language:document.documentElement.lang});
 });
})();
