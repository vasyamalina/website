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
          { title: 'Семья Вентури', cards: [['artur', 'Артур Вентури', 'дядя, предатель', 'in'], ['caspar', 'Леди Элеонора', 'мать Кассиана, и её муж', 'in'], ['cassian', 'Кассиан Вентури', 'сын, банкир', 'hot']] }
        ],
        other: [['maximilian', 'Максимилиан', 'граф фон Берн'], ['dupont', 'Жан-Лоран Дюпон', 'главный враг'], ['vargas', 'Марко Варгас', 'капо Синдиката'], ['kowalski', 'Лео Ковальски', 'капо, финансист'],
          ['donato', 'Донато Рицци', 'советник-предатель'], ['jozef', 'Юзеф Ковальски', 'польский клан'], ['ciccio', 'Дон Чиччо', 'клан Палермо'], ['salvatore', 'Дон Сальваторе', 'калабрийский клан']],
        qhint: 'Нажми на героя со значком «, чтобы увидеть цитату из книги.', read: 'Читать отрывок →', qmark: 'Есть цитата из книги'
      },
      en: {
        legend: 'love triangle', others: 'Not relatives',
        cols: [
          { title: 'House of Vincenzo', cards: [['adrpar', "Adrian's parents", 'died in a fire', 'tl'], ['adrian', 'Adrian Vincenzo', 'son, taken in by the don', 'hot']] },
          { title: 'House of Romano', cards: [['vittorio', 'Vittorio Romano', 'grandfather, don, and wife', 'cu'], ['isapar', "Isabella's parents", 'died in a car crash', 'cu'], ['isabella', 'Isabella Romano', 'granddaughter, heiress', 'hot']] },
          { title: 'House of Venturi', cards: [['artur', 'Artur Venturi', 'uncle, traitor', 'in'], ['caspar', 'Lady Eleonora', "Cassian's mother, and her husband", 'in'], ['cassian', 'Cassian Venturi', 'son, banker', 'hot']] }
        ],
        other: [['maximilian', 'Maximilian', 'Count von Bern'], ['dupont', 'Jean-Laurent Dupont', 'main enemy'], ['vargas', 'Marco Vargas', 'Syndicate capo'], ['kowalski', 'Leo Kowalski', 'capo, financier'],
          ['donato', 'Donato Ricci', 'advisor, traitor'], ['jozef', 'Józef Kowalski', 'Polish clan'], ['ciccio', 'Don Ciccio', 'Palermo clan'], ['salvatore', 'Don Salvatore', 'Calabrian clan']],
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
    voce: {
      ru: {
        legend: 'история, которая началась с голоса', others: 'Остальные герои', t12: 1,
        cols: [
          { title: 'Семья Марчелли', cards: [['vera', 'Вера', 'их бабушка, из Ленинграда', 'tl'], ['otec', 'Отец Лоренцо', 'умер четыре года назад', 'in'], ['mother', 'Мама Лоренцо', 'живёт во Флоренции', '~in'], ['giulia', 'Джулия', 'сестра Лоренцо', 'in'], ['lorenzo', 'Лоренцо Марчелли', 'винодел из Фраскати', '~hot']] },
          { title: 'Семья Воронцовых', cards: [['mama', 'Мама Алисы', 'болеет, нужны лекарства', 'in'], ['vanya', 'Ваня', 'брат Алисы, 19 лет, студент', 'in'], ['alisa', 'Алиса Воронцова', 'переводчица из Самары, 25 лет', '~hot']] },
          { title: 'Люди Сомова', cards: [['somov', 'Виктор Сомов', 'московский ресторатор', 'cu'], ['pavel', 'Павел', 'юрист Сомова', '~in'], ['arkady', 'Аркадий', 'молодой переводчик Сомова', '~in']] }
        ],
        other: [['dasha', 'Даша', 'подруга Алисы'], ['pina', 'Синьора Пина', 'хозяйка квартиры Алисы'], ['francesca', 'Франческа', 'даёт Алисе заказы'], ['matteo', 'Маттео', 'ассистент Лоренцо'], ['igor', 'Игорь', 'финансовый директор Сомова'], ['beppe', 'Беппе', 'работник виноградника'], ['federico', 'Федерико', 'гость на празднике']],
        qhint: '', read: 'Читать отрывок →', qmark: 'Есть цитата из книги'
      },
      en: {
        legend: 'a story that began with a voice', others: 'Everyone else', t12: 1,
        cols: [
          { title: 'House of Marchelli', cards: [['vera', 'Vera', 'their grandmother, from Leningrad', 'tl'], ['otec', 'Lorenzo’s father', 'died four years ago', 'in'], ['mother', 'Lorenzo’s mother', 'lives in Florence', '~in'], ['giulia', 'Giulia', 'Lorenzo’s sister', 'in'], ['lorenzo', 'Lorenzo Marchelli', 'winemaker from Frascati', '~hot']] },
          { title: 'House of Vorontsov', cards: [['mama', 'Alisa’s mother', 'ill, needs medication', 'in'], ['vanya', 'Vanya', 'Alisa’s brother, 19, a student', 'in'], ['alisa', 'Alisa Vorontsova', 'translator from Samara, 25', '~hot']] },
          { title: 'Somov’s people', cards: [['somov', 'Viktor Somov', 'Moscow restaurateur', 'cu'], ['pavel', 'Pavel', 'Somov’s lawyer', '~in'], ['arkady', 'Arkady', 'Somov’s young translator', '~in']] }
        ],
        other: [['dasha', 'Dasha', 'Alisa’s friend'], ['pina', 'Signora Pina', 'Alisa’s landlady'], ['francesca', 'Francesca', 'gives Alisa her jobs'], ['matteo', 'Matteo', 'Lorenzo’s assistant'], ['igor', 'Igor', 'Somov’s finance director'], ['beppe', 'Beppe', 'vineyard worker'], ['federico', 'Federico', 'party guest']],
        qhint: '', read: 'Read the excerpt →', qmark: 'Has a quote from the book'
      }
    },
    venezia: {
      ru: {
        legend: 'любовный треугольник', others: 'Не родственники',
        cols: [
          { title: 'Семья Уолтер', cards: [['giorgio', 'Джорджо Уолтер', 'отец', 'in'], ['damiano', 'Дамиано Уолтер', 'сын', 'hot']] },
          { title: 'Семья Ланди-Вейн', cards: [['lucia', 'Лючия Ланди', 'и муж, мистер Вейн', 'in'], ['nessa', 'Несса Ланди-Вейн', 'дочь', 'hot']] },
          { title: 'Семья Брандолин', cards: [['ottavio', 'Оттавио Брандолин', 'дед, Нотариус', 'in'], ['beatrice', 'Беатриче', 'дочь, 1973–1994', 'in'], ['kristian', 'Кристиан Ноэл', 'сын, внук Брандолина', 'hot']] }
        ],
        other: [['marco', 'Марко', 'пекарь в Милане'], ['bepi', 'Бепи', 'лодочник палаццо'], ['anselmo', 'Отец Ансельмо', 'монах Сан-Джорджо'], ['bellini', 'Луиджи Беллини', 'водитель грузовика']],
        read: 'Читать отрывок →', qmark: 'Есть цитата из книги'
      },
      en: {
        legend: 'love triangle', others: 'Not relatives',
        cols: [
          { title: 'House of Walter', cards: [['giorgio', 'Giorgio Walter', 'father', 'in'], ['damiano', 'Damiano Walter', 'son', 'hot']] },
          { title: 'House of Landi-Vane', cards: [['lucia', 'Lucia Landi', 'and husband, Mr. Vane', 'in'], ['nessa', 'Nessa Landi-Vane', 'daughter', 'hot']] },
          { title: 'House of Brandolin', cards: [['ottavio', 'Ottavio Brandolin', 'grandfather, notary', 'in'], ['beatrice', 'Beatrice', 'daughter, 1973–1994', 'in'], ['kristian', 'Christian Noel', 'son, Brandolin’s grandson', 'hot']] }
        ],
        other: [['marco', 'Marco', 'baker in Milan'], ['bepi', 'Beppi', 'palazzo boatman'], ['anselmo', 'Father Anselmo', 'monk of San Giorgio'], ['bellini', 'Luigi Bellini', 'truck driver']],
        read: 'Read the excerpt →', qmark: 'Has a quote from the book'
      }
    }
  };

  // quotes: only lines visible in the public prologue / first chapter
  var QUOTES = {
    ru: {
      isapar: ['Она никогда не видела их лиц, не помнила их тепла — лишь холодные, молчаливые портреты в закрытой галерее.', 'Vesper · глава 41', '/book/vesper'],
      artur: ["Кассиан — предатель своей семьи! Он сговорился с этой девчонкой из Генуи! Он хочет разрушить наш семейный бизнес!", "Vesper · глава 31", "/book/vesper"],
      caspar: ["Бывают либо активы, либо пассивы. И мисс Романо — самый токсичный пассив, который ты мог притянуть в свой баланс.", "Vesper · глава 19, леди Элеонора", "/book/vesper"],
      maximilian: ['Вы выглядите невероятно. Лигурийская ночь проиграла вам еще до того, как вы ступили на эту палубу.', 'Vesper · глава 37', '/book/vesper'],
      dupont: ['В этом бизнесе главное — стабильность. А стабильность обеспечивают те, у кого в руках реальные рычаги, а не просто громкое имя на бумаге.', 'Vesper · глава 7', '/book/vesper'],
      donato: ['Изабелла… ты хуже своего деда… Витторио хотя бы убивал честно!', 'Vesper · глава 30', '/book/vesper'],
      jozef: ['Твой покойный дед Витторио всегда умел дьявольски красиво убеждать людей, Изабель. Но в тебе сейчас говорит что-то гораздо более опасное и холодное, чем в нем.', 'Vesper · глава 13', '/book/vesper'],
      ciccio: ['Посмотрим, Адриан, сохранишь ли ты эту гордость, когда мы сядем за стол переговоров.', 'Vesper · глава 41', '/book/vesper'],
      salvatore: ['Забавный карнавал вы привезли из Лондона!', 'Vesper · глава 36', '/book/vesper'],
      isabella: ['Я приехала похоронить своего дедушку. Я имею право здесь находиться.', 'Vesper · глава 1', '/book/vesper'],
      cassian: ['Моя маленькая, в Сити нас с первого дня учат одной простой, циничной истине: выигрывает только тот, кто готов поставить на кон абсолютно всё.', 'Vesper · глава 13', '/book/vesper'],
      adrian: ['Правила созданы для того, чтобы гости чувствовали себя в безопасности, принцесса. Но настоящая власть начинается там, где правила заканчиваются.', 'Vesper · пролог', '/book/vesper'],
      vittorio: ['Стены «Vesper» действительно всё видят и всё помнят.', 'Vesper · пролог', '/book/vesper'],
      vargas: ['Эту рыжую девчонку будет легко сломать. Мы заберём у неё всё ещё до заката.', 'Vesper · глава 1', '/book/vesper'],
      kowalski: ['Девчонка не продержится и недели.', 'Vesper · глава 1', '/book/vesper'],
      adrpar: ['Узел должен быть крепче человеческого слова, Адриан. Слово можно забрать назад. Хороший узел — никогда.', 'Vinculum · глава 1, слова отца', '/book/vinculum']
    },
    en: {
      isapar: ['She had never seen their faces, never remembered their warmth — only cold, silent portraits in a locked gallery.', 'Vesper \u00b7 chapter 41', '/en/book/vesper'],
      artur: ["Cassian is a traitor to his family! He has conspired with that girl from Genoa! He wants to destroy our family business!", "Vesper · chapter 31", "/en/book/vesper"],
      caspar: ["There are either assets or liabilities. And Miss Romano is the most toxic liability you could have dragged onto your balance sheet.", "Vesper · chapter 19, Lady Eleonora", "/en/book/vesper"],
      maximilian: ['You look incredible. The Ligurian night lost to you before you even stepped onto this deck.', 'Vesper \u00b7 chapter 37', '/en/book/vesper'],
      dupont: ['In this business what matters is stability. And stability is ensured by those who hold the real levers, not just a loud name on paper.', 'Vesper \u00b7 chapter 7', '/en/book/vesper'],
      donato: ["Isabella… you're worse than your grandfather… At least Vittorio killed honestly!", 'Vesper \u00b7 chapter 30', '/en/book/vesper'],
      jozef: ['Your late grandfather Vittorio always knew how to persuade people with devilish elegance, Isabel. But something far more dangerous and cold is speaking in you now.', 'Vesper \u00b7 chapter 13', '/en/book/vesper'],
      ciccio: ["We'll see, Adrian, whether you keep that pride when we sit down at the negotiating table.", 'Vesper \u00b7 chapter 41', '/en/book/vesper'],
      salvatore: ['Quite a carnival you brought from London!', 'Vesper \u00b7 chapter 36', '/en/book/vesper'],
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
      giorgio: ["Вопрос с семьёй Вейн будет решён до Рождества. Печать — моя.", "Venezia Nera · глава 26, письмо Джорджо", "/book/venezia-nera"],
      lucia: ["Пусть остаётся как есть, солнышко. Некоторые раны нельзя заклеивать.", "Venezia Nera · глава 23", "/book/venezia-nera"],
      ottavio: ['Я знал её с рождения. Лючия Ланди. Самая талантливая хранительница за последние три века.', 'Venezia Nera · глава 24', '/book/venezia-nera'],
      beatrice: ["Беатриче. У неё было имя. Всю жизнь я называл её просто «она».", "Venezia Nera · глава 26, слова Кристиана", "/book/venezia-nera"],
      bepi: ['Строгай. Пока не захочешь что-нибудь сказать.', 'Venezia Nera · глава 27', '/book/venezia-nera'],
      anselmo: ['Я крестил её. И провожал в ту ночь. Я последний, кто видел её в Венеции.', 'Venezia Nera · глава 31', '/book/venezia-nera'],
      bellini: ["Беллини много лет приходил ко мне за бумагами, у него были долги, тёмные дела в Местре.", "Venezia Nera · глава 33, слова Оттавио", "/book/venezia-nera"],
      nessa: ['Это не гниль. Это патина. След времени.', 'Venezia Nera · глава 1', '/book/venezia-nera'],
      damiano: ['Нашу цену, Несса. Ты остаёшься с нами. Не как пленница. А как наша главная грешница.', 'Venezia Nera · пролог', '/book/venezia-nera'],
      kristian: ['Ты снова пытаешься просчитать нас, Несса.', 'Venezia Nera · пролог', '/book/venezia-nera'],
      marco: ['Ты погубишь свои глаза, девочка. И спину.', 'Venezia Nera · глава 1', '/book/venezia-nera']
    },
    en: {
      giorgio: ["The matter of the Vane family will be settled before Christmas. The seal is mine.", "Venezia Nera · chapter 26, Giorgio's letter", "/en/book/venezia-nera"],
      lucia: ["Let it stay as it is, sunshine. Some wounds can't be sealed shut.", "Venezia Nera · chapter 23", "/en/book/venezia-nera"],
      ottavio: ['I knew her from birth. Lucia Landi. The most gifted keeper of the last three centuries.', 'Venezia Nera \u00b7 chapter 24', '/en/book/venezia-nera'],
      beatrice: ["Beatrice. She had a name. All my life I had called her simply \"her\".", "Venezia Nera · chapter 26, Christian's words", "/en/book/venezia-nera"],
      bepi: ["Keep planing the wood. Until you want to say something.", 'Venezia Nera \u00b7 chapter 27', '/en/book/venezia-nera'],
      anselmo: ['I baptised her. And saw her off that night. I was the last one to see her in Venice.', 'Venezia Nera \u00b7 chapter 31', '/en/book/venezia-nera'],
      bellini: ["Bellini came to me for papers for many years. He had debts, dark business in Mestre.", "Venezia Nera · chapter 33, Ottavio's words", "/en/book/venezia-nera"],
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
    var Q = book === 'voce' ? {} : book === 'venezia' ? (EN ? QV.en : QV.ru) : book === 'vinculum' ? (EN ? QVIN.en : QVIN.ru) : (EN ? QUOTES.en : QUOTES.ru);
    var TT = T;
    var PH = book === 'venezia' ? { nessa: 1, damiano: 1, kristian: 1, bepi: 1, anselmo: 1, ottavio: 1, lucia: 1, giorgio: 1, marco: 1, beatrice: 1, bellini: 1 } : book === 'vesper' ? { cassian: 1, adrian: 1, isabella: 1, dupont: 1, vargas: 1, caspar: 1, jozef: 1, kowalski: 1, vittorio: 1, artur: 1, donato: 1, salvatore: 1, ciccio: 1, maximilian: 1 } : book === 'vinculum' ? { adrian: 1, isabella: 1, vittorio: 1 } : {};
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

    function phSrc(id) { return '/assets/img/heroes/' + id + '.webp?v=11'; }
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
        var tone = cd[cd.length - 1], noAr = tone.charAt(0) === '~';
        if (noAr) tone = tone.slice(1);
        if (i && !noAr) grp.appendChild(mk('div', 'vt-ar', '↓'));
        if (i && noAr) grp.appendChild(mk('div', 'vt-gap'));
        grp.appendChild(card(cd.slice(0, -1).length === 3 ? cd : cd, tone, true));
      });
      col.appendChild(grp);
      cols.appendChild(col);
    });
    if (T.c2) cols.classList.add('c2');
    if (T.t12) cols.classList.add('t12');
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
