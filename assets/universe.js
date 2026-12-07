/* Vesper Bond universe: interactive character graph. Facts and quotes come only from the
   public excerpts (prologue + chapter 1) of Vesper and Vinculum. Uses classes/data only, never el.style colours. */
(function () {
  'use strict';
  var root = document.querySelector('.vb');
  if (!root) return;
  var EN = location.pathname.indexOf('/en/') === 0;
  var NS = 'http://www.w3.org/2000/svg';

  // d = desktop position (% of stage), m = mobile position
  var POS = {
    parents: { d: [13, 15], m: [16, 12] },
    vittorio: { d: [50, 14], m: [50, 12] },
    bianchi: { d: [86, 15], m: [84, 12] },
    adrian: { d: [24, 50], m: [22, 41] },
    isabella: { d: [76, 50], m: [78, 41] },
    vargas: { d: [50, 84], m: [34, 71] },
    kowalski: { d: [89, 83], m: [80, 85] }
  };
  var ORDER = ['parents', 'vittorio', 'bianchi', 'adrian', 'isabella', 'vargas', 'kowalski'];
  var LINKS = [
    ['vittorio', 'isabella'], ['vittorio', 'adrian'], ['adrian', 'isabella'], ['adrian', 'parents'],
    ['bianchi', 'vittorio'], ['adrian', 'vargas'], ['vargas', 'isabella'], ['kowalski', 'isabella'], ['kowalski', 'vargas']
  ];

  var TXT = {
    ru: {
      aria: 'Схема связей героев цикла Vesper Bond',
      rel: 'Связи', read: 'Читать отрывок →',
      names: { isabella: 'Изабелла Романо', adrian: 'Адриан Винченцо', vittorio: 'Витторио Романо', vargas: 'Марко Варгас', kowalski: 'Лео Ковальски', bianchi: 'Мистер Бьянки', parents: 'Родители Адриана' },
      short: { isabella: 'Изабелла', adrian: 'Адриан', vittorio: 'Витторио', vargas: 'Варгас', kowalski: 'Ковальски', bianchi: 'Бьянки', parents: 'Родители' },
      ini: { isabella: 'И', adrian: 'А', vittorio: 'В', vargas: 'М', kowalski: 'Л', bianchi: 'Б', parents: 'Р' },
      role: {
        isabella: 'Внучка Витторио, лингвист. Наследница казино «Vesper».',
        adrian: 'Управляющий казино и правая рука Витторио. Вырос сиротой на улицах Сиракуз.',
        vittorio: 'Глава Синдиката и владелец казино «Vesper». Вытащил Адриана из нищеты.',
        vargas: 'Один из глав синдикатов. Рассчитывал, что казино достанется ему.',
        kowalski: 'Финансист с холодными глазами банкира.',
        bianchi: 'Нотариус, который огласил завещание Витторио.',
        parents: 'Рыбак и его жена из Сиракуз. Погибли в пожаре, когда Адриану было восемь.'
      },
      quote: {
        isabella: ['Я приехала похоронить своего дедушку. Я имею право здесь находиться.', 'Vesper · глава 1'],
        adrian: ['Правила созданы для того, чтобы гости чувствовали себя в безопасности, принцесса. Но настоящая власть начинается там, где правила заканчиваются.', 'Vesper · пролог'],
        vittorio: ['Стены «Vesper» действительно всё видят и всё помнят.', 'Vesper · пролог'],
        vargas: ['Эту рыжую девчонку будет легко сломать. Мы заберём у неё всё ещё до заката.', 'Vesper · глава 1'],
        kowalski: ['Девчонка не продержится и недели.', 'Vesper · глава 1'],
        bianchi: ['Абсолютное и неделимое право владения переходит к ней с момента моей смерти.', 'Vesper · глава 1, из завещания'],
        parents: ['Узел должен быть крепче человеческого слова, Адриан. Слово можно забрать назад. Хороший узел — никогда.', 'Vinculum · глава 1, слова отца']
      },
      tags: { isabella: ['Vesper', 'Vinculum'], adrian: ['Vesper', 'Vinculum'], vittorio: ['Vesper', 'Vinculum'], vargas: ['Vesper'], kowalski: ['Vesper'], bianchi: ['Vesper'], parents: ['Vinculum'] },
      links: [
        'дед и внучка', 'наставник и «лучший ученик»', 'знакомы восемь лет, он её защищает', 'потерял их в восемь лет',
        'зачитал его завещание', 'враги', 'хочет отобрать наследство', 'считает её помехой', 'оба против завещания'
      ],
      href: { vesper: '/book/vesper/', vinculum: '/book/vinculum/' }
    },
    en: {
      aria: 'Character map of the Vesper Bond series',
      rel: 'Connections', read: 'Read the excerpt →',
      names: { isabella: 'Isabella Romano', adrian: 'Adrian Vincenzo', vittorio: 'Vittorio Romano', vargas: 'Marco Vargas', kowalski: 'Leo Kowalski', bianchi: 'Mr. Bianchi', parents: "Adrian's parents" },
      short: { isabella: 'Isabella', adrian: 'Adrian', vittorio: 'Vittorio', vargas: 'Vargas', kowalski: 'Kowalski', bianchi: 'Bianchi', parents: 'Parents' },
      ini: { isabella: 'I', adrian: 'A', vittorio: 'V', vargas: 'M', kowalski: 'L', bianchi: 'B', parents: 'P' },
      role: {
        isabella: "Vittorio's granddaughter, a linguist. Heir to the Vesper casino.",
        adrian: "The casino's manager and Vittorio's right hand. Grew up an orphan on the streets of Syracuse.",
        vittorio: 'Head of the Syndicate and owner of the Vesper casino. Pulled Adrian out of poverty.',
        vargas: 'One of the syndicate heads. Expected the casino to go to him.',
        kowalski: 'A financier with a banker’s cold eyes.',
        bianchi: "The notary who read Vittorio's will.",
        parents: 'A fisherman and his wife from Syracuse. They died in a fire when Adrian was eight.'
      },
      quote: {
        isabella: ['I came to bury my grandfather. I have every right to be here.', 'Vesper · chapter 1'],
        adrian: ['Rules exist so that guests feel safe, princess. But real power begins where the rules end.', 'Vesper · prologue'],
        vittorio: ['The walls of Vesper really do see everything and remember everything.', 'Vesper · prologue'],
        vargas: ["That red-haired girl will be easy to break. We'll take everything from her before sunset.", 'Vesper · chapter 1'],
        kowalski: ["The girl won't last a week.", 'Vesper · chapter 1'],
        bianchi: ['Absolute and indivisible ownership passes to her from the moment of my death.', 'Vesper · chapter 1, from the will'],
        parents: ['A knot must be stronger than a person’s word, Adrian. A word can be taken back. A good knot never.', "Vinculum · chapter 1, his father's words"]
      },
      tags: { isabella: ['Vesper', 'Vinculum'], adrian: ['Vesper', 'Vinculum'], vittorio: ['Vesper', 'Vinculum'], vargas: ['Vesper'], kowalski: ['Vesper'], bianchi: ['Vesper'], parents: ['Vinculum'] },
      links: [
        'grandfather and granddaughter', 'mentor and “best student”', 'known each other eight years; he protects her', 'lost them at eight',
        'read his will', 'enemies', 'wants to take her inheritance', 'sees her as an obstacle', 'allies against the will'
      ],
      href: { vesper: '/en/book/vesper/', vinculum: '/en/book/vinculum/' }
    }
  };
  var T = EN ? TXT.en : TXT.ru;

  function mk(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  root.setAttribute('role', 'group');
  root.setAttribute('aria-label', T.aria);
  root.innerHTML = '';
  var stage = mk('div', 'vb-stage');
  var svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('class', 'vb-svg');
  svg.setAttribute('aria-hidden', 'true');
  stage.appendChild(svg);

  var lines = [], labels = [], nodes = {}, avs = {};
  LINKS.forEach(function (l, i) {
    var ln = document.createElementNS(NS, 'line');
    svg.appendChild(ln);
    lines.push(ln);
    var lb = mk('span', 'vb-el', T.links[i]);
    stage.appendChild(lb);
    labels.push(lb);
  });
  ORDER.forEach(function (id) {
    var b = mk('button', 'vb-node vb-c-' + id);
    b.type = 'button';
    b.setAttribute('data-id', id);
    b.setAttribute('aria-label', T.names[id]);
    b.style.setProperty('--dx', POS[id].d[0]);
    b.style.setProperty('--dy', POS[id].d[1]);
    b.style.setProperty('--mx', POS[id].m[0]);
    b.style.setProperty('--my', POS[id].m[1]);
    var av = mk('span', 'vb-av', T.ini[id]);
    b.appendChild(av);
    b.appendChild(mk('span', 'vb-nm', T.short[id]));
    stage.appendChild(b);
    nodes[id] = b; avs[id] = av;
    b.addEventListener('click', function () { select(id); });
    b.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') select(id); });
  });
  root.appendChild(stage);

  var card = mk('div', 'vb-card');
  card.setAttribute('aria-live', 'polite');
  root.appendChild(card);

  function layout() {
    var sr = stage.getBoundingClientRect();
    if (!sr.width) return;
    svg.setAttribute('viewBox', '0 0 ' + Math.round(sr.width) + ' ' + Math.round(sr.height));
    function c(id) {
      var r = avs[id].getBoundingClientRect();
      return [r.left + r.width / 2 - sr.left, r.top + r.height / 2 - sr.top];
    }
    LINKS.forEach(function (l, i) {
      var a = c(l[0]), b = c(l[1]);
      lines[i].setAttribute('x1', a[0].toFixed(1)); lines[i].setAttribute('y1', a[1].toFixed(1));
      lines[i].setAttribute('x2', b[0].toFixed(1)); lines[i].setAttribute('y2', b[1].toFixed(1));
      labels[i].style.setProperty('left', ((a[0] + b[0]) / 2).toFixed(1) + 'px');
      labels[i].style.setProperty('top', ((a[1] + b[1]) / 2).toFixed(1) + 'px');
    });
  }

  var current = null;
  function select(id) {
    if (id === current) return;
    current = id;
    stage.classList.add('has-sel');
    var rel = {};
    LINKS.forEach(function (l, i) {
      var on = l[0] === id || l[1] === id;
      lines[i].classList.toggle('on', on);
      labels[i].classList.toggle('on', on);
      if (on) rel[l[0] === id ? l[1] : l[0]] = T.links[i];
    });
    ORDER.forEach(function (k) {
      nodes[k].classList.toggle('on', k === id);
      nodes[k].classList.toggle('rel', !!rel[k]);
      nodes[k].setAttribute('aria-pressed', k === id ? 'true' : 'false');
    });
    fill(id, rel);
  }

  function fill(id, rel) {
    card.innerHTML = '';
    var head = mk('div', 'vb-ch');
    var av = mk('span', 'vb-av vb-c-' + id, T.ini[id]);
    head.appendChild(av);
    var hw = mk('div');
    hw.appendChild(mk('h3', 'vb-name', T.names[id]));
    var tg = mk('div', 'vb-tags');
    T.tags[id].forEach(function (t) { tg.appendChild(mk('span', null, t)); });
    hw.appendChild(tg);
    head.appendChild(hw);
    card.appendChild(head);
    card.appendChild(mk('p', 'vb-role', T.role[id]));
    var q = mk('blockquote', 'vb-q vb-c-' + id);
    q.appendChild(mk('p', null, '«' + T.quote[id][0] + '»'));
    q.appendChild(mk('cite', null, T.quote[id][1]));
    card.appendChild(q);
    var rw = mk('div', 'vb-rel');
    rw.appendChild(mk('span', 'vb-rt', T.rel + ':'));
    Object.keys(rel).forEach(function (k) {
      var ch = mk('button', 'vb-chip');
      ch.type = 'button';
      ch.appendChild(document.createTextNode(T.short[k] + ' '));
      ch.appendChild(mk('em', null, '· ' + rel[k]));
      ch.addEventListener('click', function () { select(k); });
      rw.appendChild(ch);
    });
    card.appendChild(rw);
    var book = T.tags[id][0] === 'Vinculum' ? 'vinculum' : 'vesper';
    var a = mk('a', 'vb-read', T.read);
    a.href = T.href[book];
    card.appendChild(a);
    card.classList.remove('swap');
    void card.offsetWidth;
    card.classList.add('swap');
  }

  select('isabella');
  layout();
  window.addEventListener('resize', layout);
  window.addEventListener('load', layout);
  if (window.ResizeObserver) new ResizeObserver(layout).observe(stage);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(layout);
})();
