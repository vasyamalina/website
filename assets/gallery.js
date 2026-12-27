(function(){
  var tabs=[].slice.call(document.querySelectorAll('.gl-tab'));
  var panels=[].slice.call(document.querySelectorAll('.gl-panel'));
  function show(id,push){
    var ok=false;
    panels.forEach(function(p){var on=p.id==='gl-'+id;if(on)ok=true})
    if(!ok){id=panels.length?panels[0].id.slice(3):id}
    panels.forEach(function(p){p.hidden=p.id!=='gl-'+id});
    tabs.forEach(function(t){t.setAttribute('aria-selected',t.getAttribute('data-book')===id?'true':'false')});
    if(push){try{history.replaceState(null,'','#'+id)}catch(e){}}
  }
  tabs.forEach(function(t){t.addEventListener('click',function(){show(t.getAttribute('data-book'),true)})});
  show((location.hash||'').replace('#','')||'vesper',false);

  var dlg=document.getElementById('gl-lb');
  if(!dlg||!dlg.showModal)return;
  var img=dlg.querySelector('.gl-lb-img'),cnt=dlg.querySelector('.gl-lb-count'),cq=dlg.querySelector('.gl-lb-q'),cc=dlg.querySelector('.gl-lb-ch'),stage=dlg.querySelector('.gl-lb-stage');
  var list=[],idx=0;
  var cap=dlg.querySelector('.gl-lb-cap');
  function fit(){var h=cap?cap.offsetHeight:150;dlg.style.setProperty('--cap',(h+8)+'px')}
  function load(i){
    idx=(i+list.length)%list.length;
    var b=list[idx];
    img.style.transition='none';img.style.transform='';
    img.src=b.getAttribute('data-full');img.alt=b.querySelector('img').alt;
    var q=b.getAttribute('data-q')||'',pn=b.closest('.gl-panel').id.replace('gl-',''),tb=document.querySelector('.gl-tab[data-book="'+pn+'"]');
    cq.textContent=q;cq.style.display=q?'':'none';
    cc.textContent=q?((tb?tb.firstChild.textContent+' \u00B7 ':'')+b.getAttribute('data-ch')):'';
    cnt.textContent=(idx+1)+' / '+list.length;
    fit();
    [1,-1].forEach(function(d){var n=list[(idx+d+list.length)%list.length];var p=new Image();p.src=n.getAttribute('data-full')});
  }
  function open(btn){
    list=[].slice.call(btn.closest('.gl-panel').querySelectorAll('.gl-btn'));
    load(list.indexOf(btn));
    dlg.showModal();
    fit();
  }
  document.addEventListener('click',function(e){
    var b=e.target.closest&&e.target.closest('.gl-btn');
    if(b)open(b);
  });
  dlg.querySelector('.gl-lb-close').addEventListener('click',function(){dlg.close()});
  dlg.querySelector('.gl-lb-prev').addEventListener('click',function(){load(idx-1)});
  dlg.querySelector('.gl-lb-next').addEventListener('click',function(){load(idx+1)});
  dlg.addEventListener('click',function(e){if(e.target===dlg||e.target===stage)dlg.close()});
  dlg.addEventListener('keydown',function(e){
    if(e.key==='ArrowLeft'){load(idx-1)}else if(e.key==='ArrowRight'){load(idx+1)}
  });
  window.addEventListener('resize',function(){if(dlg.open)fit()});
  // свайп с «тягой» за пальцем
  var sx=0,sy=0,dx=0,drag=false,lock=null;
  stage.addEventListener('pointerdown',function(e){
    if(e.pointerType==='mouse'&&e.button!==0)return;
    drag=true;sx=e.clientX;sy=e.clientY;dx=0;lock=null;img.style.transition='none';
  });
  stage.addEventListener('pointermove',function(e){
    if(!drag)return;
    var mx=e.clientX-sx,my=e.clientY-sy;
    if(lock===null&&(Math.abs(mx)>8||Math.abs(my)>8))lock=Math.abs(mx)>Math.abs(my)?'x':'y';
    if(lock!=='x')return;
    dx=mx;img.style.transform='translateX('+dx+'px)';
  });
  function end(){
    if(!drag)return;drag=false;
    var w=window.innerWidth;
    if(lock==='x'&&Math.abs(dx)>Math.min(80,w*.2)){
      var dir=dx<0?1:-1;
      img.style.transition='transform .18s ease-out';img.style.transform='translateX('+(dx<0?-w:w)+'px)';
      setTimeout(function(){load(idx+dir)},170);
    }else{
      img.style.transition='transform .2s ease-out';img.style.transform='';
    }
  }
  stage.addEventListener('pointerup',end);stage.addEventListener('pointercancel',end);
})();
