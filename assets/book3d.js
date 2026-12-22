/* 3D-книги: обложку можно крутить мышью или пальцем на 360°. Без JS остаётся обычная плоская обложка. */
(function(){
  var EN=location.pathname.indexOf('/en/')===0;
  /* страниц в книге (формат А5, 148 мм): толщина ≈ страниц*0.05 + 3 мм */
  var PAGES={'vesper':700,'vinculum':500,'venezia-nera':500,'voce':350};
  var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var st=document.createElement('style');
  st.textContent=[
    '.b3d-scene{position:relative;width:100%;aspect-ratio:2/3;perspective:1200px;touch-action:pan-y;cursor:grab;user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent;outline:none}',
    '.b3d-scene:active{cursor:grabbing}',
    '.b3d-scene:focus-visible{outline:2px solid #4F7A52;outline-offset:8px;border-radius:8px}',
    '.b3d-book{position:absolute;inset:0;transform-style:preserve-3d;will-change:transform}',
    '.b3d-f{position:absolute;backface-visibility:hidden;-webkit-backface-visibility:hidden;overflow:hidden}',
    '.b3d-front{inset:0;border-radius:3px 9px 9px 3px}',
    '.b3d-front img{width:100%;height:100%;object-fit:cover;display:block;pointer-events:none;-webkit-user-drag:none}',
    '.b3d-front:after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,rgba(0,0,0,.38) 0,rgba(0,0,0,.08) 3.5%,rgba(255,255,255,.10) 5%,transparent 9%),linear-gradient(115deg,rgba(255,255,255,.14),transparent 38%);pointer-events:none}',
    '.b3d-back{inset:0;border-radius:9px 3px 3px 9px;color:#E6DBC2;display:flex;flex-direction:column;justify-content:space-between;box-sizing:border-box}',
    '.b3d-back .k{letter-spacing:.14em;text-transform:uppercase;opacity:.7}',
    '.b3d-back .t{font-family:"Playfair Display",Georgia,serif;font-weight:700;letter-spacing:.06em}',
    '.b3d-back .p{line-height:1.5;opacity:.92}',
    '.b3d-back .a{font-family:"Playfair Display",Georgia,serif;opacity:.85}',
    '.b3d-spine{display:flex;align-items:center;justify-content:center;color:#E6DBC2;font-family:"Playfair Display",Georgia,serif;font-weight:700;letter-spacing:.18em;writing-mode:vertical-rl;text-align:center;white-space:nowrap}',
    '.b3d-pages-side{background:repeating-linear-gradient(90deg,#f2e9d6 0 2px,#d8ccb2 2px 3px)}',
    '.b3d-pages-edge{background:repeating-linear-gradient(0deg,#f2e9d6 0 2px,#d8ccb2 2px 3px)}',
    '.b3d-shadow{position:absolute;left:8%;right:2%;bottom:-16px;height:22px;background:radial-gradient(ellipse at center,rgba(20,35,25,.38),transparent 70%);filter:blur(6px);pointer-events:none}',
    '.b3d-hint{margin-top:26px;text-align:center;line-height:1.6;font-size:13px;color:#595959;letter-spacing:.02em}',
    'html[data-theme="dark"] .b3d-hint{color:#a9b5ab}'
  ].join('\n');
  document.head.appendChild(st);

  function avg(img,cb){
    try{
      var c=document.createElement('canvas');c.width=12;c.height=18;
      var x=c.getContext('2d');x.drawImage(img,0,0,12,18);
      var d=x.getImageData(0,0,12,18).data,r=0,g=0,b=0,n=d.length/4;
      for(var i=0;i<d.length;i+=4){r+=d[i];g+=d[i+1];b+=d[i+2];}
      cb([r/n,g/n,b/n]);
    }catch(e){cb(null);}
  }
  function mk(cls,html){var d=document.createElement('div');d.className=cls;if(html)d.innerHTML=html;return d;}
  function esc(s){return String(s).replace(/[&<>]/g,function(m){return {'&':'&amp;','<':'&lt;','>':'&gt;'}[m];});}
  function clip(t,max){t=t.replace(/\s+/g,' ').trim();if(t.length<=max)return t;var s=t.slice(0,max);var k=Math.max(s.lastIndexOf('. '),s.lastIndexOf(' - '));if(k>max*.5)return s.slice(0,k+1);return s.replace(/\s+\S*$/,'')+'…';}

  function build(art){
    var wrap=art.firstElementChild; if(!wrap||wrap.getAttribute('data-b3d')) return;
    var img=wrap.querySelector('img'); if(!img) return;
    var h2=art.querySelector('h2'), p=art.querySelector('h2 ~ p'), kicker=art.querySelector('span');
    var title=h2?h2.textContent.trim():'', blurb=p?clip(p.textContent,250):'', kind=kicker?kicker.textContent.trim():'';
    wrap.setAttribute('data-b3d','1');
    wrap.style.cssText='max-width:260px;width:100%;align-self:start';
    var src=img.currentSrc||img.src;
    wrap.innerHTML='';
    var scene=mk('b3d-scene'); scene.tabIndex=0; scene.setAttribute('role','img'); scene.setAttribute('aria-label',(EN?'3D book: ':'3D-книга: ')+title+(EN?'. Drag to rotate.':'. Потяни, чтобы покрутить.'));
    var book=mk('b3d-book');
    var front=mk('b3d-f b3d-front'); var fi=new Image(); fi.alt=img.alt||title; fi.decoding='async'; if(art.id!=='vesper') fi.loading='lazy'; fi.src=src; front.appendChild(fi);
    var back=mk('b3d-f b3d-back','<div><div class="k"></div><div class="t" style="margin-top:.7em">'+esc(title)+'</div></div><div class="p">'+esc(blurb)+'</div><div class="a">'+(EN?'Lina Krivenko':'Лина Кривенко')+'</div>');
    back.firstChild.firstChild.textContent=kind;
    var spine=mk('b3d-f b3d-spine',esc(title));
    var pr=mk('b3d-f b3d-pages-side'), pt=mk('b3d-f b3d-pages-edge'), pb=mk('b3d-f b3d-pages-edge');
    [front,back,spine,pr,pt,pb].forEach(function(f){book.appendChild(f);});
    scene.appendChild(book); scene.appendChild(mk('b3d-shadow'));
    wrap.appendChild(scene);
    wrap.appendChild(mk('b3d-hint',EN?'↔ drag to rotate<br>tap to open':'↔ потяни, чтобы покрутить<br>нажми, чтобы открыть'));

    var W=0,H=0,D=0;
    function layout(){
      W=scene.clientWidth; H=scene.clientHeight; if(!W) return; var pg=PAGES[art.id]||400; D=Math.round(W*(pg*.05+3)/148);
      front.style.transform='translateZ('+D/2+'px)';
      back.style.transform='rotateY(180deg) translateZ('+D/2+'px)';
      back.style.padding=Math.round(W*.09)+'px';
      back.style.fontSize=Math.round(W*.052)+'px';
      back.querySelector('.k').style.fontSize=Math.round(W*.04)+'px';
      back.querySelector('.t').style.fontSize=Math.round(W*.09)+'px';
      back.querySelector('.a').style.fontSize=Math.round(W*.055)+'px';
      spine.style.width=D+'px'; spine.style.height=H+'px'; spine.style.left=(W/2-D/2)+'px'; spine.style.top='0';
      spine.style.fontSize=Math.round(Math.min(D*.4,H*.82/(title.length*1.18)))+'px';
      spine.style.transform='rotateY(-90deg) translateZ('+W/2+'px)';
      pr.style.width=D+'px'; pr.style.height=(H-8)+'px'; pr.style.left=(W/2-D/2)+'px'; pr.style.top='4px';
      pr.style.transform='rotateY(90deg) translateZ('+(W/2-3)+'px)';
      [pt,pb].forEach(function(f){f.style.width=(W-6)+'px';f.style.height=D+'px';f.style.left='3px';f.style.top=(H/2-D/2)+'px';});
      pt.style.transform='rotateX(90deg) translateZ('+(H/2-3)+'px)';
      pb.style.transform='rotateX(-90deg) translateZ('+(H/2-3)+'px)';
    }
    layout(); if(window.ResizeObserver) new ResizeObserver(layout).observe(scene); else window.addEventListener('resize',layout);

    function tone(rgb){
      var r=rgb?rgb[0]:30,g=rgb?rgb[1]:28,b=rgb?rgb[2]:26;
      var f=.55, c1='rgb('+Math.round(r*f)+','+Math.round(g*f)+','+Math.round(b*f)+')', c2='rgb('+Math.round(r*f*.6)+','+Math.round(g*f*.6)+','+Math.round(b*f*.6)+')';
      spine.style.background='linear-gradient(90deg,'+c2+','+c1+' 45%,'+c2+')';
      back.style.background='linear-gradient(150deg,'+c1+','+c2+')';
    }
    tone(null); fi.onload=function(){avg(fi,tone);}; if(fi.complete&&fi.naturalWidth) avg(fi,tone);

    var REST_X=-5, ry=-26, rx=REST_X, vy=0, drag=false, lx=0, ly=0, interacted=false, t0=performance.now(), visible=true, raf=0;
    function apply(){book.style.transform='rotateX('+rx+'deg) rotateY('+ry+'deg)';}
    function tick(now){
      raf=0;
      if(!drag){
        if(Math.abs(vy)>.02){ry+=vy;vy*=.95;}
        else vy=0;
        rx+=(REST_X-rx)*.05;
        if(!interacted&&!reduce){ry=-26+14*Math.sin((now-t0)/1500);}
      }
      apply();
      if(visible&&(drag||Math.abs(vy)>.02||Math.abs(REST_X-rx)>.1||(!interacted&&!reduce))) raf=requestAnimationFrame(tick);
    }
    function kick(){ if(!raf) raf=requestAnimationFrame(tick); }
    if('IntersectionObserver' in window) new IntersectionObserver(function(es){visible=es[0].isIntersecting;if(visible)kick();}).observe(scene);
    var dn=null;
    scene.addEventListener('pointerdown',function(e){
      dn={x:e.clientX,y:e.clientY,t:performance.now()};
      drag=true;interacted=true;vy=0;lx=e.clientX;ly=e.clientY;
      try{scene.setPointerCapture(e.pointerId);}catch(_){}
      kick();
    });
    scene.addEventListener('pointermove',function(e){
      if(!drag) return;
      var dx=e.clientX-lx,dy=e.clientY-ly;lx=e.clientX;ly=e.clientY;
      ry+=dx*.7; vy=dx*.7;
      if(e.pointerType==='mouse') rx=Math.max(-40,Math.min(40,rx-dy*.4));
      kick();
    });
    function up(e){drag=false;kick();if(e&&e.type==='pointerup'&&dn&&Math.abs(e.clientX-dn.x)<6&&Math.abs(e.clientY-dn.y)<6&&performance.now()-dn.t<500&&window.Flipbook)window.Flipbook.open(art.id);dn=null;}
    scene.addEventListener('pointerup',up);scene.addEventListener('pointercancel',up);
    scene.addEventListener('dblclick',function(){interacted=true;var tgt=Math.round(ry/360)*360;var s=ry,t=performance.now();(function go(n){var k=Math.min(1,(n-t)/500);k=1-Math.pow(1-k,3);ry=s+(tgt-s)*k;rx=REST_X*k+rx*(1-k);apply();if(k<1)requestAnimationFrame(go);})(t);});
    scene.addEventListener('keydown',function(e){
      if(e.key==='ArrowLeft'){interacted=true;vy=-8;kick();e.preventDefault();}
      if(e.key==='ArrowRight'){interacted=true;vy=8;kick();e.preventDefault();}
    });
    apply(); kick();
  }
  function init(){[].forEach.call(document.querySelectorAll('article[id]'),build);}
  window.Book3D={build:build,init:init};
  if(document.readyState!=='loading') init(); else document.addEventListener('DOMContentLoaded',init);
})();
