/* Flipbook: a real-looking book you can open and page through (prologue + chapter 1 from the public reader pages).
   window.Flipbook.open('vesper' | 'vinculum' | 'venezia-nera'). Classes only, no inline colours. */
(function () {
  'use strict';
  var EN = location.pathname.indexOf('/en/') === 0;
  var BOOKS = {
    'vesper': { title: 'VESPER', kind: EN ? 'Vesper Bond · book 1' : 'Vesper Bond · книга 1', cover: '/assets/img/vesper.webp?v=3', lit: 'https://litnet.com/ru/book/vesper-b616988' },
    'vinculum': { title: 'VINCULUM', kind: EN ? 'Vesper Bond · book 2' : 'Vesper Bond · книга 2', cover: '/assets/img/vinculum.webp?v=2', lit: 'https://litnet.com/ru/book/vinculum-b630681' },
    'venezia-nera': { title: 'VENEZIA NERA', kind: EN ? 'Noir novel' : 'Нуар', cover: '/assets/img/venezianera.webp', lit: 'https://litnet.com/ru/book/venezia-nera-b631092' },
    'voce': { title: 'VOCE', kind: EN ? 'Light romance' : 'Лёгкий романтический роман', cover: '/assets/img/voce.webp?v=1', lit: 'https://litnet.com/ru/book/voce-b651925' }
  };
  var T = EN
    ? { close: 'Close', prev: 'Previous page', next: 'Next page', cover: 'Cover', title: 'Title page', endl: 'The end', of: 'of', pages: 'pp.', open: 'Tap to open', author: 'Lina Krivenko', end: 'End of the free excerpt', endp: 'The story continues on Litnet.', lit: 'Read on Litnet', loading: 'Opening the book…', fail: 'Could not load the text.', base: '/en/book/' }
    : { close: 'Закрыть', prev: 'Предыдущая страница', next: 'Следующая страница', cover: 'Обложка', title: 'Титул', endl: 'Конец отрывка', of: 'из', pages: 'стр.', open: 'Нажми, чтобы открыть', author: 'Лина Кривенко', end: 'Конец открытого отрывка', endp: 'Продолжение истории — на Литнет.', lit: 'Читать на Литнет', loading: 'Открываю книгу…', fail: 'Не удалось загрузить текст.', base: '/book/' };

  var css = [
    '.fb{border:0;padding:0;margin:0;max-width:none;max-height:none;width:100vw;height:100vh;height:100dvh;background:transparent;color:#F3EEDF;overflow:hidden;font-family:Inter,system-ui,sans-serif}',
    '.fb::backdrop{background:rgba(12,18,14,.9);}',
    '.fb-x{position:absolute;right:14px;top:12px;z-index:5;width:40px;height:40px;border-radius:50%;border:1px solid rgba(243,238,223,.35);background:rgba(20,28,22,.6);color:#F3EEDF;font-size:22px;line-height:1;padding:0;cursor:pointer}',
    '.fb-wrap{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:12px}',
    '.fb-stage{perspective:2200px;display:flex;justify-content:center}',
    '.fb-view{position:relative;overflow:visible}',
    '.fb-view.m{overflow:hidden}',
    '.fb-book{position:absolute;left:0;top:0;transform-style:preserve-3d;transition:transform .9s cubic-bezier(.45,.05,.2,1)}',
    '.fb-board{position:absolute;top:-6px;height:calc(100% + 12px);width:calc(50% + 6px);background:linear-gradient(90deg,#3a2a22,#2a1e18);box-shadow:0 18px 40px rgba(0,0,0,.55);border-radius:4px}',
    '.fb-board.l{left:-6px;border-radius:8px 2px 2px 8px;transition:opacity .5s}.fb-board.r{left:50%;border-radius:2px 8px 8px 2px;transition:opacity .5s}',
    '.fb-book.c0 .fb-board.l,.fb-book.cL .fb-board.r{opacity:0}',
    '.fb,.fb *{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}',
    '.fb ::selection{background:transparent}',
    '.fb-leaf.far{visibility:hidden}',
    '.fb-leaf.mv{will-change:transform}',
    '.fb-leaf{position:absolute;left:50%;top:0;transform-origin:left center;transform-style:preserve-3d;transition:transform .9s cubic-bezier(.45,.05,.2,1)}',
    '.fb-leaf.f{transform:rotateY(-180deg)}',
    '.fb-face{position:absolute;inset:0;backface-visibility:hidden;-webkit-backface-visibility:hidden;overflow:hidden;box-sizing:border-box;background:#F4ECD8;color:#2A2622}',
    '.fb-face.b{transform:rotateY(180deg)}',
    '.fb-leaf{--sh:0}.fb-face .sh{position:absolute;inset:0;background:#000;opacity:var(--sh);pointer-events:none;z-index:2}',
    '.fb-face:after{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(90deg,rgba(0,0,0,.22),rgba(0,0,0,.05) 7%,transparent 18%)}',
    '.fb-face.b:after{background:linear-gradient(270deg,rgba(0,0,0,.22),rgba(0,0,0,.05) 7%,transparent 18%)}',
    '.fb-face.cv{background:#222;border-radius:3px 9px 9px 3px}',
    '.fb-face.cv img{width:100%;height:100%;object-fit:cover;display:block;pointer-events:none;-webkit-user-drag:none}',
    '.fb-face.cv:after{background:linear-gradient(90deg,rgba(0,0,0,.4),rgba(255,255,255,.1) 4%,transparent 9%),linear-gradient(115deg,rgba(255,255,255,.12),transparent 40%)}',
    '.fb-face.cv-hint{}',
    '.fb-pc{position:absolute;left:9%;right:9%;top:7%;bottom:10%;overflow:hidden;font-family:Georgia,"Playfair Display",serif;line-height:1.5;text-align:justify;hyphens:auto;-webkit-hyphens:auto}',
    '.fb-pc p{margin:0;text-indent:1.3em}',
    '.fb-pc p.c{text-indent:0}',
    '.fb-pc p.s{text-align:center;text-indent:0;opacity:.7}',
    '.fb-pc .k{font-family:Inter,system-ui,sans-serif;font-size:.62em;letter-spacing:.14em;text-transform:uppercase;color:#4F7A52;text-align:left;margin:.4em 0 .5em}',
    '.fb-pc .h{font-family:"Playfair Display",Georgia,serif;font-weight:700;font-size:1.55em;line-height:1.2;text-align:left;margin:0 0 1em}',
    '.fb-no{position:absolute;bottom:4.5%;left:0;right:0;text-align:center;font-family:Georgia,serif;font-size:.8em;opacity:.55}',
    '.fb-title{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:.6em;padding:12%}',
    '.fb-title .t{font-family:"Playfair Display",Georgia,serif;font-weight:700;font-size:2em;letter-spacing:.06em;line-height:1.15}',
    '.fb-title .k{font-size:.7em;letter-spacing:.14em;text-transform:uppercase;opacity:.65}',
    '.fb-title .a{font-family:"Playfair Display",Georgia,serif;font-style:italic;opacity:.8}',
    '.fb-title hr{width:34%;border:0;border-top:1px solid rgba(42,38,34,.35);margin:.8em 0}',
    '.fb-lit{display:inline-block;margin-top:1em;padding:.7em 1.2em;border-radius:8px;background:#4F7A52;color:#fff!important;text-decoration:none;font-family:Inter,system-ui,sans-serif;font-size:.85em;font-weight:500}',
    '.fb-bar{display:flex;align-items:center;gap:14px;font-size:14px;color:rgba(243,238,223,.85)}',
    '.fb-bar button{width:42px;height:42px;border-radius:50%;border:1px solid rgba(243,238,223,.4);background:rgba(20,28,22,.6);color:#F3EEDF;font-size:20px;line-height:1;padding:0;cursor:pointer;transition:background .2s}',
    '.fb-bar button:hover:not(:disabled){background:#4F7A52}.fb-bar button:disabled{opacity:.3;cursor:default}',
    '.fb-bar span{min-width:120px;text-align:center}',
    '.fb-msg{color:#F3EEDF;font-size:16px}',
    '.fb-measure{position:absolute;left:-9999px;top:0;visibility:hidden;pointer-events:none}',
    '@media (prefers-reduced-motion:reduce){.fb-book,.fb-leaf{transition-duration:.01s}}'
  ].join('\n');
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  function mk(tag, cls, html) { var n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; }
  function esc(s) { return String(s).replace(/[&<>]/g, function (m) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;' }[m]; }); }

  var cache = {};
  function load(id) {
    if (cache[id]) return Promise.resolve(cache[id]);
    return fetch(T.base + id + '/').then(function (r) { if (!r.ok) throw 0; return r.text(); }).then(function (html) {
      var doc = new DOMParser().parseFromString(html, 'text/html');
      var items = [];
      [].forEach.call(doc.querySelectorAll('[id^="page-"]'), function (sec, si) {
        var kk = sec.querySelector('div'), hh = sec.querySelector('h2'), body = sec.querySelector('.reader-body');
        if (!body) return;
        items.push({ t: 'head', k: kk ? kk.textContent.trim() : '', h: hh ? hh.textContent.trim() : '', first: si === 0 });
        [].forEach.call(body.children, function (el) {
          var txt = el.textContent.trim(); if (!txt) return;
          if (el.tagName === 'P') items.push({ t: 'p', html: el.innerHTML.trim() });
          else items.push({ t: 's', html: esc(txt) });
        });
      });
      cache[id] = items; return items;
    });
  }

  /* split items into pages that fit pw x ph at font size fs */
  function paginate(items, pw, ph, fs) {
    var m = mk('div', 'fb-face fb-measure'); m.style.width = pw + 'px'; m.style.height = ph + 'px'; m.style.fontSize = fs + 'px';
    var pc = mk('div', 'fb-pc'); m.appendChild(pc); document.body.appendChild(m);
    var pages = [], cur = null;
    function fresh() { cur = []; pc.innerHTML = ''; }
    function flush() { if (cur && cur.length) pages.push(pc.innerHTML); cur = null; }
    function over() { return pc.scrollHeight > pc.clientHeight + 1; }
    function put(html) { pc.insertAdjacentHTML('beforeend', html); cur.push(1); }
    function fitText(words, cont) { // returns number of words fitting (>=0) in current page
      var lo = 0, hi = words.length, base = pc.innerHTML;
      while (lo < hi) {
        var mid = Math.ceil((lo + hi) / 2);
        pc.innerHTML = base + '<p' + (cont ? ' class="c"' : '') + '>' + words.slice(0, mid).join(' ') + '</p>';
        if (over()) hi = mid - 1; else lo = mid;
      }
      pc.innerHTML = base; return lo;
    }
    fresh();
    items.forEach(function (it) {
      if (it.t === 'head') {
        if (cur && cur.length) { flush(); fresh(); }
        put('<div class="k">' + esc(it.k) + '</div><h2 class="h">' + esc(it.h) + '</h2>');
        return;
      }
      if (it.t === 's') {
        put('<p class="s">' + it.html + '</p>'); if (over()) { pc.lastChild.remove(); cur.pop(); flush(); fresh(); put('<p class="s">' + it.html + '</p>'); }
        return;
      }
      var words = it.html.split(' '), cont = false;
      while (words.length) {
        var n = fitText(words, cont);
        if (n === 0) { if (!cur.length) n = words.length; else { flush(); fresh(); continue; } }
        put('<p' + (cont ? ' class="c"' : '') + '>' + words.slice(0, n).join(' ') + '</p>');
        words = words.slice(n); cont = true;
        if (words.length) { flush(); fresh(); }
      }
    });
    flush(); m.remove();
    return pages;
  }

  var dlg = null, S = null;
  function ensure() {
    if (dlg) return;
    dlg = mk('dialog', 'fb'); dlg.setAttribute('aria-label', 'Book');
    var x = mk('button', 'fb-x', '×'); x.type = 'button'; x.setAttribute('aria-label', T.close);
    x.addEventListener('click', function () { dlg.close(); });
    dlg.appendChild(x);
    dlg.appendChild(mk('div', 'fb-wrap'));
    dlg.addEventListener('click', function (e) { if (e.target === dlg || e.target.classList.contains('fb-wrap')) dlg.close(); });
    dlg.addEventListener('close', function () { S = null; window.removeEventListener('resize', onResize); });
    dlg.addEventListener('keydown', function (e) {
      if (!S) return;
      if (e.key === 'ArrowRight') { go(1); e.preventDefault(); }
      if (e.key === 'ArrowLeft') { go(-1); e.preventDefault(); }
    });
    document.body.appendChild(dlg);
  }

  var rt = 0;
  function onResize() { clearTimeout(rt); rt = setTimeout(function () { if (S) render(S.id); }, 250); }

  function open(id) {
    if (!BOOKS[id] || (EN && id === 'voce')) return;
    ensure();
    var wrap = dlg.querySelector('.fb-wrap'); wrap.innerHTML = '<div class="fb-msg">' + T.loading + '</div>';
    if (!dlg.open) { if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', ''); }
    S = { id: id, pos: 0 };
    window.addEventListener('resize', onResize);
    render(id);
  }

  function render(id) {
    var B = BOOKS[id], wrap = dlg.querySelector('.fb-wrap');
    load(id).then(function (items) {
      if (!S || S.id !== id) return;
      var vw = window.innerWidth, vh = window.innerHeight, mob = vw < 720;
      var availH = vh - 120, pw, ph;
      pw = mob ? Math.min(vw - 28, availH / 1.45, 440) : Math.min((vw - 90) / 2, availH / 1.45, 430);
      pw = Math.floor(pw); ph = Math.floor(pw * 1.45);
      var fs = Math.round(pw * .046 * 10) / 10;
      var texts = paginate(items, pw, ph, fs);

      var faces = [];
      faces.push({ cover: true });
      faces.push({ html: '<div class="fb-title"><div class="k">' + esc(B.kind) + '</div><hr><div class="t">' + esc(B.title) + '</div><hr><div class="a">' + esc(T.author) + '</div></div>' });
      texts.forEach(function (h, i) { faces.push({ html: '<div class="fb-pc">' + h + '</div><div class="fb-no">' + (i + 1) + '</div>' }); });
      faces.push({ html: '<div class="fb-title"><div class="k">' + esc(T.end) + '</div><hr><div class="a">' + esc(T.endp) + '</div><a class="fb-lit" href="' + B.lit + '" target="_blank" rel="noopener">' + esc(T.lit) + ' ↗</a></div>' });
      if (faces.length % 2) faces.push({ html: '' });
      var L = faces.length / 2;

      var view = mk('div', 'fb-view' + (mob ? ' m' : ''));
      view.style.width = (mob ? pw : pw * 2) + 'px'; view.style.height = ph + 'px';
      var book = mk('div', 'fb-book'); book.style.width = pw * 2 + 'px'; book.style.height = ph + 'px';
            var leaves = [];
      for (var i = 0; i < L; i++) {
        var leaf = mk('div', 'fb-leaf'); leaf.style.width = pw + 'px'; leaf.style.height = ph + 'px';
        [faces[2 * i], faces[2 * i + 1]].forEach(function (f, k) {
          var face = mk('div', 'fb-face' + (k ? ' b' : '') + (f.cover ? ' cv' : ''));
          face.style.fontSize = fs + 'px';
          if (f.cover) { var im = new Image(); im.alt = B.title; im.src = B.cover; face.appendChild(im); }
          else face.innerHTML = f.html;
          face.appendChild(mk('div', 'sh'));
          leaf.appendChild(face);
        });
        book.appendChild(leaf); leaves.push(leaf);
      }
      view.appendChild(book);
      var stage = mk('div', 'fb-stage'); stage.appendChild(view);

      var bar = mk('div', 'fb-bar');
      var prev = mk('button', null, '‹'); prev.type = 'button'; prev.setAttribute('aria-label', T.prev);
      var next = mk('button', null, '›'); next.type = 'button'; next.setAttribute('aria-label', T.next);
      var lab = mk('span'); lab.setAttribute('aria-live', 'polite');
      bar.appendChild(prev); bar.appendChild(lab); bar.appendChild(next);
      wrap.innerHTML = ''; wrap.appendChild(stage); wrap.appendChild(bar);

      var maxPos = mob ? 2 * L - 1 : L;
      S.leaves = leaves; S.L = L; S.mob = mob; S.maxPos = maxPos; S.book = book; S.prev = prev; S.next = next; S.lab = lab; S.pw = pw; S.faces = faces.length; S.n = texts.length; S.shown = -1;
      S.pos = Math.min(S.pos, maxPos);
      prev.addEventListener('click', function () { go(-1); });
      next.addEventListener('click', function () { go(1); });
      stage.style.touchAction = 'none';
      var D = null;
      function txFor(pos) {
        var ss = S.mob ? Math.ceil(pos / 2) : pos;
        if (S.mob) return (pos % 2 === 0) ? -S.pw : 0;
        return ss === 0 ? -S.pw / 2 : (ss === S.L ? S.pw / 2 : 0);
      }
      stage.addEventListener('pointerdown', function (e) {
        if (e.target.closest('a') || !S || !S.leaves) return;
        var bk = S.book.getBoundingClientRect(), sp = bk.left + S.pw, s0 = S.mob ? Math.ceil(S.pos / 2) : S.pos;
        var side = e.clientX >= sp ? 1 : -1;
        if (S.mob) { var vr = view.getBoundingClientRect(); side = (S.pos % 2 === 0) ? 1 : -1; if (e.clientX < vr.left || e.clientX > vr.right) return; }
        var canFlip = S.mob ? (side === 1 ? (S.pos % 2 === 0 && S.pos < S.maxPos) : (S.pos % 2 === 1)) : (side === 1 ? s0 < S.L : s0 > 0);
        D = { x: e.clientX, y: e.clientY, side: side, canFlip: canFlip, moved: false, sp: sp, leaf: side === 1 ? S.leaves[s0] : S.leaves[s0 - 1], tx0: txFor(S.pos), p: 0, t: performance.now(), lastX: e.clientX, v: 0 };
        try { stage.setPointerCapture(e.pointerId); } catch (_) {}
      });
      stage.addEventListener('pointermove', function (e) {
        if (!D) return;
        var dx = e.clientX - D.x;
        if (!D.moved) {
          if (Math.abs(dx) < 6) return;
          if (!D.canFlip || (D.side === 1 && dx > 0) || (D.side === -1 && dx < 0)) { D.moved = 'swipe'; return; }
          D.moved = 'drag'; D.leaf.style.transition = 'none'; S.book.style.transition = 'none'; D.leaf.style.zIndex = S.L + 2;
        }
        if (D.moved !== 'drag') return;
        var c = Math.max(-1, Math.min(1, (e.clientX - D.sp) / S.pw)), th = Math.acos(c) * 180 / Math.PI; // 0..180
        if (S.mob) { var vr2 = view.getBoundingClientRect(), spm = D.side === 1 ? vr2.left : vr2.left + S.pw; c = Math.max(-1, Math.min(1, (e.clientX - spm) / S.pw)); th = Math.acos(c) * 180 / Math.PI; }
        D.th = th; D.p = D.side === 1 ? th / 180 : 1 - th / 180;
        D.v = (e.clientX - D.lastX) / Math.max(1, performance.now() - D.t); D.lastX = e.clientX; D.t = performance.now();
        D.leaf.style.transform = 'rotateY(' + (-th) + 'deg)';
        D.leaf.style.setProperty('--sh', (Math.sin(th * Math.PI / 180) * .4).toFixed(3));
        var tgt = txFor(S.pos + D.side);
        S.book.style.transform = 'translateX(' + (D.tx0 + (tgt - D.tx0) * D.p) + 'px)';
      });
      function endDrag(e) {
        if (!D) return; var d = D; D = null;
        if (d.moved === 'drag') {
          var commit = d.p > .35 || (d.side === 1 ? d.v < -.5 : d.v > .5);
          if (d.side === 1 ? d.v > .5 : d.v < -.5) commit = false;
          var leaf = d.leaf;
          leaf.style.transition = ''; S.book.style.transition = '';
          void leaf.offsetWidth;
          var dir = commit ? d.side : 0;
          leaf.style.transform = 'rotateY(' + ((d.side === 1) === commit ? -180 : 0) + 'deg)';
          leaf.style.setProperty('--sh', 0);
          S.pos = Math.max(0, Math.min(S.maxPos, S.pos + dir)); apply(false);
          setTimeout(function () { leaf.style.transform = ''; }, 950);
        } else if (d.moved === 'swipe') {
          var dx2 = e.clientX - d.x; go(dx2 < 0 ? 1 : -1);
        } else {
          if (e.target.closest && e.target.closest('a')) return;
          var r = view.getBoundingClientRect(); go(e.clientX < r.left + r.width / 2 ? -1 : 1);
        }
      }
      stage.addEventListener('pointerup', endDrag);
      stage.addEventListener('pointercancel', function () { if (D) { D = null; apply(true); } });
      apply(true);
      next.focus({ preventScroll: true });
    }).catch(function () {
      if (S) dlg.querySelector('.fb-wrap').innerHTML = '<div class="fb-msg">' + T.fail + '</div>';
    });
  }

  function go(d) {
    if (!S || !S.leaves) return;
    var p = Math.max(0, Math.min(S.maxPos, S.pos + d));
    if (p === S.pos) return;
    S.pos = p; apply(false);
  }

  function apply(instant) {
    var s = S.mob ? Math.ceil(S.pos / 2) : S.pos, L = S.L, pw = S.pw;
    S.leaves.forEach(function (leaf, i) {
      leaf.classList.toggle('far', i < s - 3 || i > s + 2);
      var flipped = i < s, was = leaf.classList.contains('f');
      if (flipped !== was) {
        leaf.style.zIndex = L + 2; // moving leaf on top while it turns
        setTimeout(function () { leaf.style.zIndex = flipped ? i : L - i; }, instant ? 0 : 480);
        leaf.classList.add('mv'); setTimeout(function () { leaf.classList.remove('mv'); }, 1000);
        leaf.classList.toggle('f', flipped);
      } else if (leaf.style.zIndex === '') leaf.style.zIndex = flipped ? i : L - i;
    });
    var tx;
    if (S.mob) tx = (S.pos % 2 === 0) ? -pw : 0;
    else tx = s === 0 ? -pw / 2 : (s === L ? pw / 2 : 0);
    if (instant) { S.book.style.transition = 'none'; }
    S.book.style.transform = 'translateX(' + tx + 'px)';
    if (instant) { void S.book.offsetWidth; S.book.style.transition = ''; }
    S.prev.disabled = S.pos === 0; S.next.disabled = S.pos === S.maxPos;
    var n = S.n, lab, e = S.mob ? S.pos : 2 * s;
    S.book.classList.toggle('c0', s === 0); S.book.classList.toggle('cL', s === L);
    if (S.pos === 0) lab = T.open;
    else if (S.mob) lab = e <= 1 ? T.title : (e - 1 > n ? T.endl : T.pages + ' ' + (e - 1) + ' ' + T.of + ' ' + n);
    else if (s === 1) lab = T.pages + ' 1 ' + T.of + ' ' + n;
    else if (s === L) lab = T.endl;
    else lab = T.pages + ' ' + (2 * s - 2) + '\u2013' + (2 * s - 1) + ' ' + T.of + ' ' + n;
    S.lab.textContent = lab;
  }

  window.Flipbook = { open: open };
})();
