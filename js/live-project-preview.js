/* Responsive live preview — preserve aspect and fit the whole site width. */
(function(){
  'use strict';
  function init(){
    document.querySelectorAll('[data-project-live-preview]').forEach(function(preview){
      var viewport=preview.querySelector('.project-live-preview__viewport'),frame=preview.querySelector('iframe'),buttons=preview.querySelectorAll('[data-preview-mode]'),mode='desktop';
      if(!viewport||!frame||!buttons.length)return;
      function fit(){
        var available=viewport.clientWidth,height=viewport.clientHeight;if(!available||!height)return;
        var nativeWidth=mode==='desktop'?1200:390,scale=Math.min(1,available/nativeWidth);
        frame.style.width=nativeWidth+'px';frame.style.height=Math.ceil(height/scale)+'px';frame.style.transform='scale('+scale+')';
        frame.style.left=Math.max(0,(available-nativeWidth*scale)/2)+'px';
        viewport.classList.toggle('is-mobile',mode==='mobile');
      }
      function setMode(next){mode=next;buttons.forEach(function(b){b.setAttribute('aria-pressed',String(b.dataset.previewMode===mode))});fit()}
      buttons.forEach(function(b){b.addEventListener('click',function(){setMode(b.dataset.previewMode)})});
      window.addEventListener('resize',fit,{passive:true});if('ResizeObserver' in window)new ResizeObserver(fit).observe(viewport);fit();
    });
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
