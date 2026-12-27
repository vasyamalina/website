/* Bookshelf (home): spines on a board; hover pulls a book out; click opens it in 3D (uses Book3D from book3d.js). */
(function () {
  'use strict';
  var root = document.getElementById('shelf-root');
  if (!root) return;
  var EN = location.pathname.indexOf('/en/') === 0;
  var DATA = {"cfg": {"vesper": {"pages": 700, "cover": "/assets/img/vesper.webp?v=3", "lit": "https://litnet.com/ru/book/vesper-b616988", "fallback": "#2b2f3a"}, "vinculum": {"pages": 500, "cover": "/assets/img/vinculum.webp?v=2", "lit": "https://litnet.com/ru/book/vinculum-b630681", "fallback": "#33302b"}, "venezia-nera": {"pages": 500, "cover": "/assets/img/venezianera.webp", "lit": "https://litnet.com/ru/book/venezia-nera-b631092", "fallback": "#2a2a2a"}, "voce": {"pages": 350, "cover": "/assets/img/voce.webp?v=1", "lit": "https://litnet.com/ru/book/voce-b651925", "fallback": "#2b2a2a"}}, "titles": {"vesper": "VESPER", "vinculum": "VINCULUM", "venezia-nera": "VENEZIA NERA", "voce": "VOCE"}, "ru": {"vesper": {"kind": "Остросюжетный любовный роман · книга 1", "blurb": "Наследовав империю деда, Изабелла становится целью №1 для пяти могущественных кланов. Защитить ее должен Адриан Винченцо - холодный управляющий, который скрывает собственную игру."}, "vinculum": {"kind": "Остросюжетный любовный роман · книга 2", "blurb": "Предыстория: книга о прошлом Адриана. Мальчик с раскалённых улиц Сицилии становится идеальным щитом семьи Романо - и клянётся беречь её наследницу ещё до того, как взошла «Vesper»."}, "venezia-nera": {"kind": "Остросюжетный любовный роман · любовный треугольник", "blurb": "Реставратора Нессу Вейн продают на аукционе за пять миллионов евро и запирают в палаццо Дамиано Уолтера, чьи знания ей нужны, чтобы вскрыть древний «Шифр Мануция». Среди мрамора и старых тайн появляется второй игрок - Кристиан Ноэл, соратник Дамиано. Зажатая между двумя могущественными мужчинами, Несса отказывается быть их безгласным лотом."}, "voce": {"kind": "Лёгкий романтический роман · мини-роман", "blurb": "Переводчица Алиса сопровождает переговоры итальянского бизнесмена Лоренцо и тихо правит в переводе его слова. Подруге она записывает голосовые о нём по-русски, уверенная, что он ни слова не поймёт. Но Лоренцо понимает всё."}}, "en": {"vesper": {"kind": "Dark romance · book 1", "blurb": "Having inherited her grandfather's empire, Isabella becomes target number one for five powerful clans. Protecting her falls to Adrian Vincenzo - a cold-blooded manager hiding a game of his own."}, "vinculum": {"kind": "Dark romance · book 2", "blurb": "A prequel: the story of Adrian's past. A boy from the scorching streets of Sicily becomes the Romano family's perfect shield - and swears to protect its heiress long before \"Vesper\" ever rose."}, "venezia-nera": {"kind": "Dark romance · love triangle", "blurb": "Restorer Nessa Vane is sold at auction for five million euros and locked away in the palazzo of Damiano Walter, whose knowledge she needs to crack the ancient \"Manutius Cipher.\" Among the marble and old secrets, a second player appears - Christian Noel, Damiano's associate. Caught between two powerful men, Nessa refuses to be their silent prize."}, "voce": {"kind": "Light romance · mini novel", "blurb": "Alisa, a translator, interprets for an Italian businessman, Lorenzo, and quietly tweaks his words. She records voice messages about him to her friend in Russian, sure he will never understand a word. But Lorenzo understands everything."}}};
  var ORDER = ['vesper', 'vinculum', 'venezia-nera', 'voce'];
  var UI = EN
    ? { note: 'Four spines on a wooden board. Spine thickness follows page count: Vesper 700, Vinculum 500, Venezia Nera 500, Voce 350. Colour comes from each cover.', hint: 'Hover a book to pull it out, click to open it in 3D.', hintTouch: 'Tap a book to open it in 3D.', close: 'Close', lit: 'Read on Litnet', read: 'Read prologue and first chapter', author: 'LK', readHref: '/en/book/', label: 'Open book: ' }
    : { note: 'Четыре книги стоят корешками на деревянной доске. Толщина корешка зависит от числа страниц: Vesper 700, Vinculum 500, Venezia Nera 500, Voce 350. Цвет берётся с обложки.', hint: 'Наведи на книгу, чтобы достать её с полки, и нажми, чтобы открыть в 3D.', hintTouch: 'Нажми на книгу, чтобы открыть её в 3D.', close: 'Закрыть', lit: 'Читать на Литнет', read: 'Читать пролог и первую главу', author: 'ЛК', readHref: '/book/', label: 'Открыть книгу: ' };
  var L = EN ? DATA.en : DATA.ru;
  var hoverOK = !!(window.matchMedia && window.matchMedia('(hover: hover)').matches);

  function mk(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; }
  function avg(img, cb) { // pick the most vivid colour of the cover for the spine
    try {
      var c = document.createElement('canvas'); c.width = 16; c.height = 24;
      var x = c.getContext('2d'); x.drawImage(img, 0, 0, 16, 24);
      var d = x.getImageData(0, 0, 16, 24).data, best = null, bs = -1;
      for (var i = 0; i < d.length; i += 4) {
        var mx = Math.max(d[i], d[i + 1], d[i + 2]), mn = Math.min(d[i], d[i + 1], d[i + 2]);
        var sc = (mx - mn) * 1.4 + mx * 0.35;
        if (sc > bs) { bs = sc; best = [d[i], d[i + 1], d[i + 2]]; }
      }
      cb(best);
    } catch (e) { cb(null); }
  }

  var wrap = mk('div', 'shelf');
  var wall = mk('div', 'shelf-wall');
  var row = mk('div', 'shelf-row');
  row.appendChild(mk('div', 'shelf-end l'));
  ORDER.forEach(function (id) {
    var cfg = DATA.cfg[id], title = DATA.titles[id];
    var b = mk('button', 'sbk');
    b.type = 'button';
    b.setAttribute('data-id', id);
    b.setAttribute('aria-label', UI.label + title);
    b.style.setProperty('--mm', (cfg.pages * 0.05 + 3).toFixed(1));
    var sp = mk('span', 'sbk-sp');
    sp.style.background = 'linear-gradient(90deg,#15110f,' + cfg.fallback + ' 45%,#15110f)';
    var t = mk('span', 'sbk-t', title);
    t.style.fontSize = Math.max(11, Math.min(17, Math.round(200 / (title.length * 1.3)))) + 'px';
    sp.appendChild(t);
    sp.appendChild(mk('span', 'sbk-a', UI.author));
    var cv = mk('span', 'sbk-cv');
    var im = new Image(); im.alt = ''; im.decoding = 'async'; im.loading = 'lazy'; im.src = cfg.cover;
    cv.appendChild(im);
    b.appendChild(sp); b.appendChild(cv);
    row.appendChild(b);
    // spine colour from the cover
    var probe = new Image(); probe.onload = function () {
      avg(probe, function (rgb) {
        if (!rgb) return;
        var f = .72, c1 = 'rgb(' + Math.round(rgb[0] * f) + ',' + Math.round(rgb[1] * f) + ',' + Math.round(rgb[2] * f) + ')';
        var c2 = 'rgb(' + Math.round(rgb[0] * f * .5) + ',' + Math.round(rgb[1] * f * .5) + ',' + Math.round(rgb[2] * f * .5) + ')';
        sp.style.background = 'linear-gradient(90deg,' + c2 + ',' + c1 + ' 45%,' + c2 + ')';
      });
    };
    probe.src = cfg.cover;
    b.addEventListener('click', function () { openBook(id); });
  });
  row.appendChild(mk('div', 'shelf-end r'));
  wall.appendChild(row);
  wall.appendChild(mk('div', 'shelf-board'));
  wrap.appendChild(wall);
  root.appendChild(wrap);

  var dlg = null;
  function ensureDialog() {
    if (dlg) return dlg;
    dlg = document.createElement('dialog');
    dlg.className = 'shelf-dialog';
    dlg.setAttribute('aria-label', 'Book');
    var x = mk('button', 'shelf-x', '\u00d7'); x.type = 'button'; x.setAttribute('aria-label', UI.close);
    x.addEventListener('click', function () { dlg.close(); });
    dlg.appendChild(x);
    dlg.appendChild(mk('div', 'shelf-body'));
    dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
    document.body.appendChild(dlg);
    return dlg;
  }
  function openBook(id) {
    var d = ensureDialog(), body = d.querySelector('.shelf-body'), info = L[id], cfg = DATA.cfg[id];
    body.innerHTML = '';
    var art = document.createElement('article'); art.id = id; art.className = 'shelf-art';
    var cw = mk('div'); var im = new Image(); im.alt = DATA.titles[id]; im.src = cfg.cover; cw.appendChild(im);
    var meta = mk('div', 'shelf-meta');
    meta.appendChild(mk('span', 'k', info.kind));
    meta.appendChild(mk('h2', null, DATA.titles[id]));
    meta.appendChild(mk('p', null, info.blurb));
    var bt = mk('div', 'shelf-btns');
    var a1 = mk('a', 'shelf-btn', UI.lit); a1.href = cfg.lit; a1.target = '_blank'; a1.rel = 'noopener';
    var a2 = mk('a', 'shelf-btn alt', id === 'voce' ? (EN ? 'Read first two chapters' : 'Читать первые две главы') : UI.read); a2.href = UI.readHref + id;
    bt.appendChild(a1); bt.appendChild(a2); meta.appendChild(bt);
    art.appendChild(cw); art.appendChild(meta);
    body.appendChild(art);
    if (window.Book3D && window.Book3D.build) window.Book3D.build(art);
    if (d.showModal) d.showModal(); else d.setAttribute('open', '');
  }
})();
