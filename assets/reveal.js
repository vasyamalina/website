/* Плавное появление блоков при прокрутке. Без IntersectionObserver и при "уменьшить движение" ничего не делает. */
(function(){
  try{ document.addEventListener('touchstart',function(){},{passive:true}); }catch(e){} /* чтобы :active работал на iPhone */
  try{
    var bar=document.querySelector('.glass-bar'); if(!bar) return;
    var on=function(){ bar.classList.toggle('scrolled', window.scrollY>8); };
    window.addEventListener('scroll',on,{passive:true}); on();
  }catch(e){}
})();
(function(){
  try{
    if(!('IntersectionObserver' in window)) return;
    if(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var st=document.createElement('style');
    st.textContent='.rvl{opacity:0;transform:translateY(14px);transition:opacity .6s ease,transform .6s cubic-bezier(.2,.7,.2,1)}.rvl.rvl-in{opacity:1;transform:none}@media print{.rvl{opacity:1!important;transform:none!important}}';
    document.head.appendChild(st);
    function ready(fn){ if(document.readyState!=='loading') fn(); else document.addEventListener('DOMContentLoaded',fn); }
    ready(function(){
      var secs=[].slice.call(document.querySelectorAll('section'));
      var targets=[];
      secs.forEach(function(sec,i){
        if(i===0 || sec.closest('dialog')) return; // первый экран показываем сразу
        [].slice.call(sec.children).forEach(function(ch){
          if(ch.tagName==='SCRIPT'||ch.tagName==='STYLE'||ch.tagName==='DIALOG') return;
          var kids=[].slice.call(ch.children);
          if(kids.length>1 && kids.length<=12 && getComputedStyle(ch).display==='grid'){
            kids.forEach(function(k,n){ targets.push([k,n]); });
          } else targets.push([ch,0]);
        });
      });
      var io=new IntersectionObserver(function(es){
        es.forEach(function(e){
          if(!e.isIntersecting) return;
          var el=e.target; io.unobserve(el);
          el.classList.add('rvl-in');
          setTimeout(function(){ el.classList.remove('rvl','rvl-in'); el.style.transitionDelay=''; },1100);
        });
      },{threshold:0.08,rootMargin:'0px 0px -6% 0px'});
      targets.forEach(function(t){
        var el=t[0];
        if(el.getBoundingClientRect().top<window.innerHeight) return; /* то, что видно сразу при загрузке, не анимируем: без прыжков */ el.classList.add('rvl'); el.style.transitionDelay=(Math.min(t[1],5)*90)+'ms'; io.observe(el);
      });
    });
  }catch(e){}
})();
