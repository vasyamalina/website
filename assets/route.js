/* Карта пути: линия рисуется от города к городу, когда блок появляется на экране */
(function(){
  try{
    var figs=document.querySelectorAll('.route'); if(!figs.length) return;
    var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    function prep(svg){
      var segs=[].slice.call(svg.querySelectorAll('.seg'));
      segs.forEach(function(s){var L=s.getTotalLength();s.style.strokeDasharray=L;s.style.strokeDashoffset=L;s.setAttribute('data-l',L);});
    }
    function play(svg){
      var segs=[].slice.call(svg.querySelectorAll('.seg')), pins=[].slice.call(svg.querySelectorAll('.pin'));
      var total=segs.reduce(function(a,s){return a+(+s.getAttribute('data-l')||0);},0)||1, t=.2;
      if(pins[0]) pins[0].classList.add('on');
      segs.forEach(function(s,i){
        var L=+s.getAttribute('data-l')||0, dur=Math.max(.7,L/total*3.4);
        s.style.transition='stroke-dashoffset '+dur+'s ease-in-out '+t+'s'; s.style.strokeDashoffset=0;
        var p=pins[i+1]; if(p){p.style.transitionDelay=(t+dur-.15)+'s';p.classList.add('on');}
        t+=dur;
      });
    }
    [].forEach.call(figs,function(fig){
      if(reduce) return; // без анимации: показываем сразу готовую карту
      var svgs=[].slice.call(fig.querySelectorAll('svg'));
      svgs.forEach(prep); fig.classList.add('route-ready');
      var started=false;
      function start(){ if(started) return; started=true; svgs.forEach(function(s){ if(s.getBoundingClientRect().width>0) play(s); }); }
      if('IntersectionObserver' in window){
        var io=new IntersectionObserver(function(es){ if(es[0].isIntersecting){ io.disconnect(); start(); } },{threshold:.35});
        io.observe(fig);
      } else start();
    });
  }catch(e){}
})();
