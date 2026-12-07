/* Travel map: world map with visited countries, drawn inside the "Страны, где была" <details>.
   Loads country borders (Natural Earth 110m TopoJSON) on first open; if that fails the map is removed
   and the flag chips stay as they are. Never sets el.style on elements with inline colours. */
(function () {
  'use strict';
  var SRC = 'https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json';
  // chip code -> ISO numeric id of the country polygon (ab = Abkhazia, drawn as part of Georgia)
  var IDS = { it: 380, fr: 250, sk: 703, cy: 196, ru: 643, rs: 688, me: 499, ba: 70, tr: 792, am: 51, kz: 398, ge: 268, by: 112, il: 376, ps: 275, cu: 192, ab: 268 };
  var DOTS = { mc: [7.42, 43.74], va: [12.45, 41.9] }; // too small for 110m data: drawn as pins
  var root = document.querySelector('.tmap');
  if (!root) return;
  var det = root.closest('details');
  if (!det) return;
  var NS = 'http://www.w3.org/2000/svg';
  var started = false;
  var reduced = false;
  try { reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}

  function kick() { if (started || !det.open) return; started = true; load(); }
  det.addEventListener('toggle', kick);
  kick();

  function fail() { if (root.parentNode) root.parentNode.removeChild(root); }
  function load() {
    try {
      fetch(SRC).then(function (r) { if (!r.ok) throw new Error('http'); return r.json(); })
        .then(function (t) { try { build(t); } catch (e) { fail(); } })
        .catch(fail);
    } catch (e) { fail(); }
  }

  function el(name, attrs) {
    var n = document.createElementNS(NS, name);
    for (var k in attrs) n.setAttribute(k, attrs[k]);
    return n;
  }

  // Natural Earth projection, scaled; y is flipped for SVG
  var S = 100;
  function P(lon, lat) {
    var l = lon * Math.PI / 180, p = lat * Math.PI / 180, p2 = p * p, p4 = p2 * p2;
    var x = l * (0.8707 - 0.131979 * p2 + p4 * (-0.013791 + p4 * (0.003971 * p2 - 0.001529 * p4)));
    var y = p * (1.007226 + p2 * (0.015085 + p4 * (-0.044475 + 0.028874 * p2 - 0.005916 * p4)));
    return [x * S, -y * S];
  }
  function r1(v) { return Math.round(v * 10) / 10; }

  function build(topo) {
    var t = topo.transform;
    var arcs = topo.arcs.map(function (a) {
      var x = 0, y = 0;
      return a.map(function (p) { x += p[0]; y += p[1]; return [x * t.scale[0] + t.translate[0], y * t.scale[1] + t.translate[1]]; });
    });
    function ring(idx) {
      var pts = [];
      idx.forEach(function (i) {
        var a = i < 0 ? arcs[~i].slice().reverse() : arcs[i];
        for (var k = pts.length ? 1 : 0; k < a.length; k++) pts.push(a[k]);
      });
      return pts;
    }
    // keep rings continuous across the antimeridian and draw a copy on the other side if needed
    function ringPath(pts) {
      if (pts.length < 3) return '';
      var prev = pts[0][0], off = 0, minL = 1e9, maxL = -1e9, L = [];
      for (var i = 0; i < pts.length; i++) {
        var l = pts[i][0] + off;
        while (l - prev > 180) { off -= 360; l = pts[i][0] + off; }
        while (prev - l > 180) { off += 360; l = pts[i][0] + off; }
        prev = l;
        if (l < minL) minL = l;
        if (l > maxL) maxL = l;
        L.push([l, pts[i][1]]);
      }
      var shifts = [0];
      if (maxL > 180) shifts.push(-360);
      if (minL < -180) shifts.push(360);
      var d = '';
      shifts.forEach(function (s) {
        for (var j = 0; j < L.length; j++) {
          var q = P(L[j][0] + s, L[j][1]);
          d += (j ? 'L' : 'M') + r1(q[0]) + ' ' + r1(q[1]);
        }
        d += 'Z';
      });
      return d;
    }

    var ccById = {};
    Object.keys(IDS).forEach(function (cc) { if (cc !== 'ab') ccById[IDS[cc]] = cc; });

    var chips = {};
    var chipNodes = det.querySelectorAll('[data-cc]');
    for (var i = 0; i < chipNodes.length; i++) {
      if (chipNodes[i].closest('.tmap')) continue;
      chips[chipNodes[i].getAttribute('data-cc')] = chipNodes[i];
    }

    var stage = root.querySelector('.tmap-stage');
    var svg = el('svg', { 'class': 'tmap-svg', role: 'img', 'aria-label': root.getAttribute('data-label') || '' });
    var gLand = el('g', {}), gVis = el('g', {});
    var order = 0;
    topo.objects.countries.geometries.forEach(function (g) {
      var id = +g.id;
      if (id === 10) return; // Antarctica
      var polys = g.type === 'Polygon' ? [g.arcs] : g.type === 'MultiPolygon' ? g.arcs : [];
      var d = '';
      var cc = ccById[id];
      if (id === 250) { // France: highlight only the European part (not French Guiana etc.)
        var keep = [], extra = '';
        polys.forEach(function (rings) {
          var first = ring(rings[0])[0];
          if (first[0] < -20) { rings.forEach(function (r) { extra += ringPath(ring(r)); }); } else keep.push(rings);
        });
        if (extra) gLand.appendChild(el('path', { d: extra, 'class': 'c' }));
        polys = keep;
      }
      polys.forEach(function (rings) { rings.forEach(function (r) { d += ringPath(ring(r)); }); });
      if (!d) return;
      var path = el('path', { d: d, 'class': cc ? (cc === 'ru' ? 'c v home' : 'c v') : 'c' });
      if (cc) {
        path.setAttribute('data-cc', cc);
        path.style.setProperty('--i', order++);
        gVis.appendChild(path);
      } else {
        gLand.appendChild(path);
      }
    });
    svg.appendChild(gLand);
    svg.appendChild(gVis);

    var dots = [];
    Object.keys(DOTS).forEach(function (cc) {
      var q = P(DOTS[cc][0], DOTS[cc][1]);
      var g = el('g', { 'class': 'dot v', 'data-cc': cc });
      var ringC = el('circle', { 'class': 'ring', cx: r1(q[0]), cy: r1(q[1]) });
      var core = el('circle', { 'class': 'core', cx: r1(q[0]), cy: r1(q[1]) });
      g.style.setProperty('--i', order++);
      g.appendChild(ringC); g.appendChild(core);
      svg.appendChild(g);
      dots.push([ringC, core]);
    });

    // views
    var pad = 4;
    var wTop = P(0, 84)[1], wBot = P(0, -57)[1], wL = P(-180, 0)[0], wR = P(180, 0)[0];
    var world = [wL - pad, wTop - pad, wR - wL + 2 * pad, wBot - wTop + 2 * pad];
    var AR = world[2] / world[3];
    function fit(lon0, lat0, lon1, lat1) {
      var a = P(lon0, lat1), b = P(lon1, lat0), c = P(lon0, lat0), d = P(lon1, lat1);
      var x0 = Math.min(a[0], b[0], c[0], d[0]), x1 = Math.max(a[0], b[0], c[0], d[0]);
      var y0 = Math.min(a[1], b[1], c[1], d[1]), y1 = Math.max(a[1], b[1], c[1], d[1]);
      var w = x1 - x0, h = y1 - y0, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
      if (w / h < AR) w = h * AR; else h = w / AR;
      return [cx - w / 2, cy - h / 2, w, h];
    }
    var europe = fit(-12, 31, 62, 60);
    var vb = world.slice(), view = 'w', raf = 0;

    function apply() {
      svg.setAttribute('viewBox', vb.map(r1).join(' '));
      var px = stage.clientWidth || 320;
      var k = vb[2] / px;
      root.classList.toggle('zoomed', vb[2] < world[2] * 0.98);
      dots.forEach(function (d) { d[0].setAttribute('r', r1(8 * k)); d[1].setAttribute('r', r1(3.6 * k)); });
    }
    function setView(name) {
      view = name;
      var to = name === 'e' ? europe : world, from = vb.slice(), t0 = null;
      cancelAnimationFrame(raf);
      var btns = root.querySelectorAll('.tmap-b');
      for (var b = 0; b < btns.length; b++) btns[b].classList.toggle('on', btns[b].getAttribute('data-v') === name);
      if (reduced) { vb = to.slice(); apply(); return; }
      (function step(now) {
        if (t0 === null) t0 = now;
        var k = Math.min(1, (now - t0) / 650);
        k = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
        for (var j = 0; j < 4; j++) vb[j] = from[j] + (to[j] - from[j]) * k;
        apply();
        if (k < 1) raf = requestAnimationFrame(step);
      })(performance.now());
    }

    var tip = document.createElement('div');
    tip.className = 'tmap-tip';
    tip.setAttribute('aria-hidden', 'true');
    stage.innerHTML = '';
    stage.appendChild(svg);
    stage.appendChild(tip);
    apply();

    // highlight + tooltip
    function pathCC(cc) { return cc === 'ab' ? 'ge' : cc; }
    function clearOn() {
      var on = root.parentNode.querySelectorAll('.on');
      for (var n = 0; n < on.length; n++) if (!on[n].classList.contains('tmap-b')) on[n].classList.remove('on');
    }
    function highlight(cc) {
      clearOn();
      var nodes = svg.querySelectorAll('[data-cc="' + pathCC(cc) + '"]');
      for (var n = 0; n < nodes.length; n++) nodes[n].classList.add('on');
      if (chips[cc]) chips[cc].classList.add('on');
    }
    function showTip(cc, e) {
      var chip = chips[cc];
      if (!chip) return;
      tip.textContent = chip.textContent.replace(/\s+/g, ' ').trim();
      var r = stage.getBoundingClientRect();
      tip.classList.add('show');
      var tw = tip.offsetWidth, th = tip.offsetHeight;
      var x = e.clientX - r.left, y = e.clientY - r.top;
      var left = Math.max(4, Math.min(r.width - tw - 4, x - tw / 2));
      var top = y - th - 14;
      if (top < 4) top = y + 20;
      top = Math.max(4, Math.min(r.height - th - 4, top));
      tip.style.left = left + 'px';
      tip.style.top = top + 'px';
    }
    function hideTip() { tip.classList.remove('show'); }
    function ccOf(e) { var n = e.target.closest && e.target.closest('[data-cc]'); return n ? n.getAttribute('data-cc') : null; }

    // zoom / pan
    var ptrs = {}, nptr = 0, drag = null, pinch = null, moved = false;
    function clampVB() {
      var w = Math.min(world[2], Math.max(world[2] / 10, vb[2]));
      vb[2] = w; vb[3] = w / AR;
      vb[0] = Math.min(Math.max(vb[0], world[0]), world[0] + world[2] - vb[2]);
      vb[1] = Math.min(Math.max(vb[1], world[1]), world[1] + world[3] - vb[3]);
    }
    function manual() {
      view = null;
      var bs = root.querySelectorAll('.tmap-b');
      for (var q = 0; q < bs.length; q++) bs[q].classList.remove('on');
    }
    function zoomAt(f, fx, fy) {
      cancelAnimationFrame(raf);
      var px = vb[0] + fx * vb[2], py = vb[1] + fy * vb[3];
      vb[2] = vb[2] / f; vb[3] = vb[2] / AR;
      vb[0] = px - fx * vb[2]; vb[1] = py - fy * vb[3];
      clampVB(); manual(); apply();
    }
    function frac(e) {
      var r = stage.getBoundingClientRect();
      return [Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)), Math.min(1, Math.max(0, (e.clientY - r.top) / r.height))];
    }
    var zb = document.createElement('div');
    zb.className = 'tmap-z';
    [['+', 1.7, root.getAttribute('data-zin') || 'Zoom in'], ['\u2212', 1 / 1.7, root.getAttribute('data-zout') || 'Zoom out']].forEach(function (z) {
      var bt = document.createElement('button');
      bt.type = 'button'; bt.textContent = z[0]; bt.setAttribute('aria-label', z[2]);
      bt.addEventListener('click', function (e) { e.stopPropagation(); zoomAt(z[1], .5, .5); });
      zb.appendChild(bt);
    });
    stage.appendChild(zb);
    var hint = root.getAttribute('data-hint');
    if (hint) { var hp = document.createElement('p'); hp.className = 'tmap-h'; hp.textContent = hint; root.appendChild(hp); }

    svg.addEventListener('pointerdown', function (e) {
      ptrs[e.pointerId] = { x: e.clientX, y: e.clientY }; nptr++;
      try { svg.setPointerCapture(e.pointerId); } catch (x) {}
      if (nptr === 2) {
        var k2 = Object.keys(ptrs), a1 = ptrs[k2[0]], a2 = ptrs[k2[1]];
        pinch = { d: Math.hypot(a1.x - a2.x, a1.y - a2.y) || 1, cx: (a1.x + a2.x) / 2, cy: (a1.y + a2.y) / 2 };
        drag = null; moved = true; hideTip();
      } else if (nptr === 1) {
        drag = { x: e.clientX, y: e.clientY, vx: vb[0], vy: vb[1] }; moved = false;
      }
    });
    svg.addEventListener('pointermove', function (e) {
      if (ptrs[e.pointerId]) { ptrs[e.pointerId].x = e.clientX; ptrs[e.pointerId].y = e.clientY; }
      if (pinch && nptr === 2) {
        var k2 = Object.keys(ptrs), a1 = ptrs[k2[0]], a2 = ptrs[k2[1]];
        var d = Math.hypot(a1.x - a2.x, a1.y - a2.y) || 1, cx = (a1.x + a2.x) / 2, cy = (a1.y + a2.y) / 2;
        var r = stage.getBoundingClientRect(), kk = vb[2] / r.width;
        vb[0] -= (cx - pinch.cx) * kk; vb[1] -= (cy - pinch.cy) * kk;
        zoomAt(d / pinch.d, Math.min(1, Math.max(0, (cx - r.left) / r.width)), Math.min(1, Math.max(0, (cy - r.top) / r.height)));
        pinch.d = d; pinch.cx = cx; pinch.cy = cy;
        return;
      }
      if (drag && nptr === 1 && vb[2] < world[2] * 0.98) {
        var dx = e.clientX - drag.x, dy = e.clientY - drag.y;
        if (Math.abs(dx) + Math.abs(dy) > 4) { moved = true; hideTip(); cancelAnimationFrame(raf); manual(); }
        if (moved) {
          var kk2 = vb[2] / (stage.clientWidth || 320);
          vb[0] = drag.vx - dx * kk2; vb[1] = drag.vy - dy * kk2;
          clampVB(); apply();
          return;
        }
      }
      if (nptr === 0 || e.pointerType === 'mouse') { var cc = ccOf(e); if (cc) showTip(cc, e); else hideTip(); }
    });
    function up(e) {
      if (ptrs[e.pointerId]) { delete ptrs[e.pointerId]; nptr = Math.max(0, nptr - 1); }
      pinch = null;
      if (nptr === 1) { var k1 = Object.keys(ptrs)[0]; drag = { x: ptrs[k1].x, y: ptrs[k1].y, vx: vb[0], vy: vb[1] }; }
      else drag = null;
    }
    svg.addEventListener('pointerup', up);
    svg.addEventListener('pointercancel', up);
    svg.addEventListener('pointerleave', hideTip);
    svg.addEventListener('click', function (e) {
      if (moved) { moved = false; return; }
      var cc = ccOf(e);
      if (cc) { highlight(cc); showTip(cc, e); } else { clearOn(); hideTip(); }
    });
    svg.addEventListener('dblclick', function (e) { var f = frac(e); zoomAt(2, f[0], f[1]); });
    svg.addEventListener('wheel', function (e) {
      if (!(e.ctrlKey || e.metaKey)) return;
      e.preventDefault();
      var f = frac(e); zoomAt(e.deltaY < 0 ? 1.3 : 1 / 1.3, f[0], f[1]);
    }, { passive: false });

    Object.keys(chips).forEach(function (cc) {
      var c = chips[cc];
      c.setAttribute('tabindex', '0');
      c.setAttribute('role', 'button');
      function act() {
        highlight(cc);
        setView(cc === 'cu' ? 'w' : 'e');
        hideTip();
        var r = stage.getBoundingClientRect();
        if (r.top < 0 || r.bottom > window.innerHeight) stage.scrollIntoView({ block: 'nearest', behavior: reduced ? 'auto' : 'smooth' });
      }
      c.addEventListener('click', act);
      c.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); act(); } });
    });

    var btns = root.querySelectorAll('.tmap-b');
    for (var b = 0; b < btns.length; b++) {
      (function (btn) { btn.addEventListener('click', function () { setView(btn.getAttribute('data-v')); }); })(btns[b]);
    }
    var count = Object.keys(chips).filter(function (k) { return !chips[k].hasAttribute('data-home'); }).length;
    var n = root.querySelector('.tmap-n');
    if (n) n.textContent = (root.getAttribute('data-count') || '{n}').replace('{n}', count);
    window.addEventListener('resize', apply);
    root.classList.add('ready');
  }
})();

/* Hobby cards: equal height while closed; an opened list only grows its own card */
(function () {
  var grid = document.querySelector('.hobby-grid');
  if (!grid) return;
  function measure() {
    var cards = [].slice.call(grid.children), cols = 1;
    try { cols = getComputedStyle(grid).gridTemplateColumns.split(' ').length; } catch (e) {}
    if (cols < 2) { grid.style.setProperty('--hmin', '0px'); return; }
    var prev = grid.style.getPropertyValue('--hmin');
    grid.style.setProperty('--hmin', '0px');
    var max = 0;
    cards.forEach(function (c) { if (!c.querySelector('details[open]')) max = Math.max(max, c.offsetHeight); });
    if (!max && prev) { grid.style.setProperty('--hmin', prev); return; }
    grid.style.setProperty('--hmin', max + 'px');
  }
  var t;
  function later() { clearTimeout(t); t = setTimeout(measure, 30); }
  grid.addEventListener('toggle', later, true);
  window.addEventListener('resize', later);
  window.addEventListener('load', later);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(later);
  measure();
})();
