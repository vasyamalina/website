/* "Кто есть кто": family trees of Vesper and Venezia Nera (data from the author's own character charts).
   Cards with a book quote (public chapters) open a quote panel. Classes/attributes only, never el.style colours. */
(function () {
  'use strict';
  var roots = document.querySelectorAll('.vb[data-book]');
  if (!roots.length) return;
  var EN = location.pathname.indexOf('/en/') === 0;

  var TREES = {
    vesper: {
      ru: {
        legend: 'любовный треугольник', others: 'Не родственники',
        cols: [
          { title: 'Семья Винченцо', cards: [['adrpar', 'Родители Адриана', 'погибли в пожаре', 'tl'], ['adrian', 'Адриан Винченцо', 'сын, подобран доном', 'hot']] },
          { title: 'Семья Романо', cards: [['vittorio', 'Витторио Романо', 'дед, дон, и жена', 'cu'], ['isapar', 'Родители Изабеллы', 'погибли в аварии', 'cu'], ['isabella', 'Изабелла Романо', 'внучка, наследница', 'hot']] },
          { title: 'Семья Вентури', cards: [['artur', 'Артур Вентури', 'дядя, предатель', 'in'], ['caspar', 'Отец Кассиана', 'и леди Элеонора', 'in'], ['cassian', 'Кассиан Вентури', 'сын, банкир', 'hot']] }
        ],
        other: [['Максимилиан', 'граф фон Берн'], ['Жан-Лоран Дюпон', 'главный враг'], ['vargas', 'Марко Варгас', 'капо Синдиката'], ['kowalski', 'Лео Ковальски', 'капо, финансист'],
          ['Донато Рицци', 'советник-предатель'], ['Юзеф Ковальски', 'польский клан'], ['Дон Чиччо', 'клан Палермо'], ['Дон Сальваторе', 'калабрийский клан']],
        qhint: 'Нажми на героя со значком «, чтобы увидеть цитату из книги.', read: 'Читать отрывок →', qmark: 'Есть цитата из книги'
      },
      en: {
        legend: 'love triangle', others: 'Not relatives',
        cols: [
          { title: 'House of Vincenzo', cards: [['adrpar', "Adrian's parents", 'died in a fire', 'tl'], ['adrian', 'Adrian Vincenzo', 'son, taken in by the don', 'hot']] },
          { title: 'House of Romano', cards: [['vittorio', 'Vittorio Romano', 'grandfather, don, and wife', 'cu'], ['isapar', "Isabella's parents", 'died in a car crash', 'cu'], ['isabella', 'Isabella Romano', 'granddaughter, heiress', 'hot']] },
          { title: 'House of Venturi', cards: [['artur', 'Artur Venturi', 'uncle, traitor', 'in'], ['caspar', "Cassian's father", 'and Lady Eleonora', 'in'], ['cassian', 'Cassian Venturi', 'son, banker', 'hot']] }
        ],
        other: [['Maximilian', 'Count von Bern'], ['Jean-Laurent Dupont', 'main enemy'], ['vargas', 'Marco Vargas', 'Syndicate capo'], ['kowalski', 'Leo Kowalski', 'capo, financier'],
          ['Donato Ricci', 'advisor, traitor'], ['Józef Kowalski', 'Polish clan'], ['Don Ciccio', 'Palermo clan'], ['Don Salvatore', 'Calabrian clan']],
        qhint: 'Tap a character marked with « to see a line from the book.', read: 'Read the excerpt →', qmark: 'Has a quote from the book'
      }
    },
    vinculum: {
      ru: {
        legend: 'их связь на всю историю', others: 'Не родственники', c2: 1,
        cols: [
          { title: 'Семья Винченцо', cards: [['adrpar', 'Родители Адриана', 'рыбак и его жена, погибли в пожаре', 'tl'], ['adrian', 'Адриан Винченцо', 'сирота из Сиракуз', 'hot']] },
          { title: 'Семья Романо', cards: [['vittorio', 'Витторио Романо', 'дед, глава теневой Лигурии', 'cu'], ['isabella', 'Изабелла Романо', 'внучка Витторио', 'hot']] }
        ],
        other: [['mario', 'Марио', 'торговец тунцом'], ['Чезаре', 'семнадцатилетний воришка'], ['Телохранители', 'трое в серых костюмах'], ['Банда из Сиракуз', 'вымогатели, убийцы родителей']],
        qhint: '', read: 'Читать отрывок →', qmark: 'Есть цитата из книги'
      },
      en: {
        legend: 'their bond through the whole story', others: 'Not relatives', c2: 1,
        cols: [
          { title: 'House of Vincenzo', cards: [['adrpar', "Adrian's parents", 'a fisherman and his wife, died in a fire', 'tl'], ['adrian', 'Adrian Vincenzo', 'orphan from Syracuse', 'hot']] },
          { title: 'House of Romano', cards: [['vittorio', 'Vittorio Romano', 'grandfather, head of shadow Liguria', 'cu'], ['isabella', 'Isabella Romano', 'Vittorio’s granddaughter', 'hot']] }
        ],
        other: [['mario', 'Mario', 'tuna trader'], ['Cesare', 'seventeen-year-old thief'], ['Bodyguards', 'three men in grey suits'], ['Syracuse gang', 'racketeers, killed his parents']],
        qhint: '', read: 'Read the excerpt →', qmark: 'Has a quote from the book'
      }
    },
    venezia: {
      ru: {
        legend: 'любовный треугольник', others: 'Не родственники',
        cols: [
          { title: 'Семья Уолтер', cards: [['Джорджо Уолтер', 'отец', 'in'], ['damiano', 'Дамиано Уолтер', 'сын', 'hot']] },
          { title: 'Семья Ланди-Вейн', cards: [['Лючия Ланди', 'и муж, мистер Вейн', 'in'], ['nessa', 'Несса Ланди-Вейн', 'дочь', 'hot']] },
          { title: 'Семья Брандолин', cards: [['Оттавио Брандолин', 'дед, Нотариус', 'in'], ['Беатриче', 'дочь, 1973–1994', 'in'], ['kristian', 'Кристиан Ноэль', 'сын, внук Брандолина', 'hot']] }
        ],
        other: [['marco', 'Марко', 'пекарь в Милане'], ['Бепи', 'лодочник палаццо'], ['Отец Ансельмо', 'монах Сан-Джорджо'], ['Луиджи Беллини', 'водитель грузовика']],
        read: 'Читать отрывок →', qmark: 'Есть цитата из книги'
      },
      en: {
        legend: 'love triangle', others: 'Not relatives',
        cols: [
          { title: 'House of Walter', cards: [['Giorgio Walter', 'father', 'in'], ['damiano', 'Damiano Walter', 'son', 'hot']] },
          { title: 'House of Landi-Vane', cards: [['Lucia Landi', 'and husband, Mr. Vane', 'in'], ['nessa', 'Nessa Landi-Vane', 'daughter', 'hot']] },
          { title: 'House of Brandolin', cards: [['Ottavio Brandolin', 'grandfather, notary', 'in'], ['Beatrice', 'daughter, 1973–1994', 'in'], ['kristian', 'Christian Noel', 'son, Brandolin’s grandson', 'hot']] }
        ],
        other: [['marco', 'Marco', 'baker in Milan'], ['Beppi', 'palazzo boatman'], ['Father Anselmo', 'monk of San Giorgio'], ['Luigi Bellini', 'truck driver']],
        read: 'Read the excerpt →', qmark: 'Has a quote from the book'
      }
    }
  };

  // quotes: only lines visible in the public prologue / first chapter
  var QUOTES = {
    ru: {
      isabella: ['Я приехала похоронить своего дедушку. Я имею право здесь находиться.', 'Vesper · глава 1', '/book/vesper'],
      cassian: ['Моя маленькая, в Сити нас с первого дня учат одной простой, циничной истине: выигрывает только тот, кто готов поставить на кон абсолютно всё.', 'Vesper · глава 13', '/book/vesper'],
      adrian: ['Правила созданы для того, чтобы гости чувствовали себя в безопасности, принцесса. Но настоящая власть начинается там, где правила заканчиваются.', 'Vesper · пролог', '/book/vesper'],
      vittorio: ['Стены «Vesper» действительно всё видят и всё помнят.', 'Vesper · пролог', '/book/vesper'],
      vargas: ['Эту рыжую девчонку будет легко сломать. Мы заберём у неё всё ещё до заката.', 'Vesper · глава 1', '/book/vesper'],
      kowalski: ['Девчонка не продержится и недели.', 'Vesper · глава 1', '/book/vesper'],
      adrpar: ['Узел должен быть крепче человеческого слова, Адриан. Слово можно забрать назад. Хороший узел — никогда.', 'Vinculum · глава 1, слова отца', '/book/vinculum']
    },
    en: {
      isabella: ['I came to bury my grandfather. I have every right to be here.', 'Vesper · chapter 1', '/en/book/vesper'],
      cassian: ['Little one, in the City they teach us one simple, cynical truth from day one: the only one who wins is the one ready to stake absolutely everything.', 'Vesper \u00b7 chapter 13', '/en/book/vesper'],
      adrian: ['Rules exist so that guests feel safe, princess. But real power begins where the rules end.', 'Vesper · prologue', '/en/book/vesper'],
      vittorio: ['The walls of Vesper really do see everything and remember everything.', 'Vesper · prologue', '/en/book/vesper'],
      vargas: ["That red-haired girl will be easy to break. We'll take everything from her before sunset.", 'Vesper · chapter 1', '/en/book/vesper'],
      kowalski: ["The girl won't last a week.", 'Vesper · chapter 1', '/en/book/vesper'],
      adrpar: ['A knot must be stronger than a person’s word, Adrian. A word can be taken back. A good knot never.', "Vinculum · chapter 1, his father's words", '/en/book/vinculum']
    }
  };
  var QVIN = {
    ru: {
      adrpar: ['Узел должен быть крепче человеческого слова, Адриан. Слово можно забрать назад. Хороший узел — никогда.', 'Vinculum · глава 1', '/book/vinculum'],
      adrian: ['Мне всё равно, кто вы. Но если ваш человек сделает ещё один шаг в мою сторону, я всажу ему это в артерию до того, как он успеет спустить курок.', 'Vinculum · глава 1', '/book/vinculum'],
      vittorio: ['Ни суеты. Ни страха. Ни детских соплей. Только холодный расчёт, ненависть и звериный инстинкт выжить.', 'Vinculum · глава 1', '/book/vinculum'],
      isabella: ['Дедушка говорит, что вы контролируете правила.', 'Vinculum · пролог', '/book/vinculum'],
      mario: ['Эй, сирота! Пошёл вон от лавки!', 'Vinculum · глава 1', '/book/vinculum']
    },
    en: {
      adrpar: ['A knot must be stronger than a man\u2019s word, Adrian. A word can be taken back. A good knot \u2014 never.', 'Vinculum \u00b7 chapter 1', '/en/book/vinculum'],
      adrian: ["I don't care who you are. But if your man takes one more step towards me, I'll put this in his artery before he can pull the trigger.", 'Vinculum \u00b7 chapter 1', '/en/book/vinculum'],
      vittorio: ['No panic. No fear. No childish blubbering. Just cold calculation, hatred and an animal instinct to survive.', 'Vinculum \u00b7 chapter 1', '/en/book/vinculum'],
      isabella: ['Grandfather says you control the rules.', 'Vinculum \u00b7 prologue', '/en/book/vinculum'],
      mario: ['Hey, orphan! Get away from the stall!', 'Vinculum \u00b7 chapter 1', '/en/book/vinculum']
    }
  };
  var QV = {
    ru: {
      nessa: ['Это не гниль. Это патина. След времени.', 'Venezia Nera · глава 1', '/book/venezia-nera'],
      damiano: ['Нашу цену, Несса. Ты остаёшься с нами. Не как пленница. А как наша главная грешница.', 'Venezia Nera · пролог', '/book/venezia-nera'],
      kristian: ['Ты снова пытаешься просчитать нас, Несса.', 'Venezia Nera · пролог', '/book/venezia-nera'],
      marco: ['Ты погубишь свои глаза, девочка. И спину.', 'Venezia Nera · глава 1', '/book/venezia-nera']
    },
    en: {
      nessa: ["It isn't rot. It's patina. The trace of time.", 'Venezia Nera · chapter 1', '/en/book/venezia-nera'],
      damiano: ['Our price, Nessa. You stay with us. Not as a prisoner. But as our chief sinner.', 'Venezia Nera · prologue', '/en/book/venezia-nera'],
      kristian: ["You're trying to calculate us again, Nessa.", 'Venezia Nera · prologue', '/en/book/venezia-nera'],
      marco: ["You'll ruin your eyes, girl. And your back.", 'Venezia Nera · chapter 1', '/en/book/venezia-nera']
    }
  };

  function mk(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  roots.forEach(function (root) {
    var book = root.getAttribute('data-book');
    var T = TREES[book] && (EN ? TREES[book].en : TREES[book].ru);
    if (!T) return;
    var hasQuotes = true;
    var Q = book === 'venezia' ? (EN ? QV.en : QV.ru) : book === 'vinculum' ? (EN ? QVIN.en : QVIN.ru) : (EN ? QUOTES.en : QUOTES.ru);
    var TT = T;
    var PH = book === 'venezia' ? { nessa: 1, damiano: 1, kristian: 1 } : book === 'vesper' ? { cassian: 1, adrian: 1, isabella: 1 } : book === 'vinculum' ? { adrian: 1, isabella: 1 } : {};
    root.innerHTML = '';
    root.classList.add('vt');

    function card(parts, tone, inCols) {
      var hasId = parts.length === (inCols ? 4 : 3);
      var off = hasId ? 1 : 0;
      var id = hasId ? parts[0] : null, name = parts[off], sub = parts[off + 1];
      var quoted = hasQuotes && id && Q[id];
      var c = mk(quoted ? 'button' : 'div', 'vt-card t-' + tone + (quoted ? ' has-q' : ''));
      if (quoted) { c.type = 'button'; c.setAttribute('data-q', id); c.setAttribute('aria-label', name + '. ' + T.qmark); }
      c.appendChild(mk('span', 'vt-n', name));
      c.appendChild(mk('span', 'vt-s', sub));
      if (quoted) c.appendChild(mk('span', 'vt-qm', '«'));
      return c;
    }

    function phSrc(id) { return '/assets/img/heroes/' + id + '.webp?v=2'; }
    var warmed = false;
    function warm() {
      if (warmed) return; warmed = true;
      Object.keys(PH).forEach(function (id) { var i = new Image(); i.decoding = 'async'; i.src = phSrc(id); });
    }
    var dt = root.closest('details');
    if (dt) { dt.addEventListener('toggle', function () { if (dt.open) warm(); }); if (dt.open) warm(); }
    root.addEventListener('pointerover', warm, { once: true });
    root.addEventListener('touchstart', warm, { once: true, passive: true });
    var cols = mk('div', 'vt-cols');
    T.cols.forEach(function (c) {
      var col = mk('div', 'vt-col');
      col.appendChild(mk('div', 'vt-title', c.title));
      var grp = mk('div', 'vt-grp');
      c.cards.forEach(function (cd, i) {
        var tone = cd[cd.length - 1];
        if (i) grp.appendChild(mk('div', 'vt-ar', '↓'));
        grp.appendChild(card(cd.slice(0, -1).length === 3 ? cd : cd, tone, true));
      });
      col.appendChild(grp);
      cols.appendChild(col);
    });
    if (T.c2) cols.classList.add('c2');
    if (T.legend) cols.appendChild(mk('div', 'vt-tri'));
    root.appendChild(cols);

    if (T.legend) {
      var lg = mk('div', 'vt-legend');
      lg.appendChild(mk('span', 'vt-lgl'));
      lg.appendChild(mk('span', null, T.legend));
      root.appendChild(lg);
    }

    root.appendChild(mk('div', 'vt-oh', T.others));
    var og = mk('div', 'vt-others');
    T.other.forEach(function (o) { og.appendChild(card(o, 'n', false)); });
    root.appendChild(og);

    if (hasQuotes) {
      var dlg = mk('dialog', 'vt-pop');
      dlg.setAttribute('aria-label', 'Quote');
      var inner = mk('div', 'vt-popin');
      var x = mk('button', 'vt-popx', '\u00d7'); x.type = 'button'; x.setAttribute('aria-label', EN ? 'Close' : '\u0417\u0430\u043a\u0440\u044b\u0442\u044c');
      dlg.appendChild(x); dlg.appendChild(inner);
      root.appendChild(dlg);
      var last = null;
      function close() { if (dlg.open) dlg.close(); }
      x.addEventListener('click', close);
      dlg.addEventListener('click', function (e) { if (e.target === dlg) close(); });
      dlg.addEventListener('close', function () { if (last) last.focus(); });
      root.addEventListener('click', function (e) {
        var b = e.target.closest && e.target.closest('[data-q]');
        if (!b || !root.contains(b)) return;
        var q = Q[b.getAttribute('data-q')];
        last = b;
        inner.innerHTML = '';
        var qid = b.getAttribute('data-q');
        if (PH[qid]) { var im = mk('img', 'vt-pimg'); im.src = phSrc(qid); im.alt = b.querySelector('.vt-n').textContent; im.width = 600; im.height = 750; im.decoding = 'async'; inner.appendChild(im); }
        inner.appendChild(mk('div', 'vt-pn', b.querySelector('.vt-n').textContent));
        inner.appendChild(mk('div', 'vt-ps', b.querySelector('.vt-s').textContent));
        var bq = mk('blockquote', 'vt-pq');
        bq.appendChild(mk('p', null, '\u00ab' + q[0] + '\u00bb'));
        bq.appendChild(mk('cite', null, q[1]));
        inner.appendChild(bq);
        var a = mk('a', 'vt-pr', TT.read); a.href = q[2];
        inner.appendChild(a);
        if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', '');
      });
    }
    var det = root.closest('details');
    if (det && location.hash === '#' + det.id) det.open = true;
  });
})();
