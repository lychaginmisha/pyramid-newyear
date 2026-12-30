(() => {
  'use strict';

  /* ========================================================================
     Константы и данные
     ======================================================================== */

  const STORAGE_KEY = 'pyramid-newyear-v1';
  const TOTAL_WORDS = 10;
  const MAX_LIVES = 3;
  const MAX_SCORE = 55;
  const HELP_DEFAULT = 'Верное слово принесёт очки, равные его месту в пирамиде.';
  const ATTEMPTS_EMPTY = 'Здесь появятся слова, которых нет в топ-10. Смело пробуйте новые варианты!';

  const TOPICS = [
    {
      id: 'table',
      title: 'Новогодний стол',
      kicker: 'Топ-10 блюд и угощений',
      description: 'Салаты, горячее и сладкое — что чаще всего появляется на праздничном столе в России.',
      icon: 'feast',
      accent: '#f4bd6c',
      accentRgb: '244, 189, 108',
      entries: [
        { word: 'Оливье', clue: 'Главный праздничный салат с колбасой, горошком, яйцами и майонезом.', aliases: ['салат оливье', 'оливье с колбасой', 'оливье с курицей', 'оливье с горошком', 'салат оливье с колбасой'] },
        { word: 'Мандарины', clue: 'Сочные оранжевые цитрусы, которые очищают в новогоднюю ночь.', aliases: ['мандарин', 'мандаринка', 'мандаринки', 'мандаринов', 'мандаринок'] },
        { word: 'Сельдь под шубой', clue: 'Слоёный салат с солёной рыбой, свёклой и майонезом.', aliases: ['салат сельдь под шубой', 'селедка под шубой', 'селедочка под шубой', 'сельдь под шубою', 'шуба', 'салат шуба'] },
        { word: 'Красная икра', clue: 'Солёный деликатес из лосося, который чаще всего намазывают на бутерброд.', aliases: ['икра', 'икра красная', 'красная икорка', 'бутерброды с икрой', 'бутерброд с икрой', 'бутерброды с красной икрой', 'бутерброд с красной икрой', 'лососевая икра', 'икра лососевая'] },
        { word: 'Холодец', clue: 'Мясное блюдо, которое застывает на холоде и режется кусками.', aliases: ['студень', 'мясной холодец', 'холодец из мяса', 'домашний холодец', 'холодец говяжий', 'холодец куриный'] },
        { word: 'Шампанское', clue: 'Игристое вино, которое открывают под бой курантов.', aliases: ['советское шампанское', 'шампанское советское', 'шампанское брют', 'брют', 'полусладкое шампанское', 'полусухое шампанское'] },
        { word: 'Мимоза', clue: 'Салат с консервированной рыбой и яйцами, названный в честь весеннего цветка.', aliases: ['салат мимоза', 'мимоза салат'] },
        { word: 'Гусь с яблоками', clue: 'Праздничная птица, запечённая целиком с кисло-сладкими плодами.', aliases: ['гусь', 'запеченный гусь', 'гусь запеченный', 'новогодний гусь', 'утка с яблоками', 'запеченная утка с яблоками'] },
        { word: 'Пельмени', clue: 'Отварные изделия из теста с мясной начинкой, которые любят со сметаной.', aliases: ['пельмень', 'пельмешки', 'домашние пельмени', 'пельмени со сметаной', 'пельмени с маслом'] },
        { word: 'Наполеон', clue: 'Слоёный торт с заварным кремом, названный в честь французского полководца.', aliases: ['торт наполеон', 'наполеон торт', 'наполеон с заварным кремом', 'торт наполеон с заварным кремом'] }
      ]
    },
    {
      id: 'traditions',
      title: 'Новогодние традиции',
      kicker: 'Топ-10 традиций и символов',
      description: 'Приметы и ритуалы, без которых сложно представить себе главную ночь года.',
      icon: 'tree',
      accent: '#82dec4',
      accentRgb: '130, 222, 196',
      entries: [
        { word: 'Ёлка', clue: 'Главное зелёное дерево праздника, которое украшают шарами и звездой.', aliases: ['новогодняя елка', 'елочка', 'новогодняя елочка', 'елка в доме', 'рождественская елка'] },
        { word: 'Дед Мороз', clue: 'Бородатый волшебник с посохом и мешком сладостей.', aliases: ['дедушка мороз', 'дед мороз', 'наш дед мороз', 'российский дед мороз'] },
        { word: 'Снегурочка', clue: 'Внучка главного зимнего волшебника в голубой шубе.', aliases: ['внучка деда мороза', 'снегурка', 'внучка мороза', 'снегурочка деда мороза'] },
        { word: 'Куранты', clue: 'Главные башенные часы страны, чей бой возвещает полночь.', aliases: ['кремлевские куранты', 'часы куранты', 'куранты на спасской башне', 'часы на спасской башне', 'новогодние куранты'] },
        { word: 'Подарки', clue: 'Коробки с бантами, которые находят под деревом утром.', aliases: ['подарок', 'новогодние подарки', 'новогодний подарок', 'подарки под елкой', 'подарок под елкой', 'презент', 'презенты'] },
        { word: 'Салют', clue: 'Разноцветные залпы в ночном небе сразу после полуночи.', aliases: ['салюты', 'фейерверк', 'фейерверки', 'новогодний салют', 'праздничный салют', 'запускать салют', 'запуск салюта'] },
        { word: 'Гирлянда', clue: 'Разноцветные лампочки на проводе, которыми украшают дом и дерево.', aliases: ['гирлянды', 'новогодняя гирлянда', 'электрическая гирлянда', 'гирлянда на елке', 'огни на елке', 'лампочки на елке'] },
        { word: 'Снежинки', clue: 'Узорные ледяные звёздочки, которые вырезают из бумаги и ловят на ладонь.', aliases: ['снежинка', 'снежинки на окне', 'снежинки на окнах', 'вырезать снежинки', 'вырезание снежинок', 'бумажные снежинки'] },
        { word: 'Мандарины', clue: 'Оранжевые цитрусы, без которых не обходится праздничный стол.', aliases: ['мандарин', 'мандаринка', 'мандаринки', 'мандаринов', 'мандаринок'] },
        { word: 'Хоровод', clue: 'Круговой танец вокруг праздничного дерева.', aliases: ['новогодний хоровод', 'хоровод у елки', 'хоровод вокруг елки', 'водить хоровод', 'детский хоровод'] }
      ]
    },
    {
      id: 'travel',
      title: 'Зимние путешествия',
      kicker: 'Топ-10 мест для путешествий по России',
      description: 'От больших городов до заповедных уголков — куда поехать за новогодним настроением.',
      icon: 'compass',
      accent: '#8bcbff',
      accentRgb: '139, 203, 255',
      entries: [
        { word: 'Москва', clue: 'Главный город страны, где на Спасской башне бьют часы.', aliases: ['столица россии', 'красная площадь', 'москва кремль'] },
        { word: 'Санкт-Петербург', clue: 'Город на Неве с разводными мостами и белыми ночами.', aliases: ['санкт петербург', 'петербург', 'питер', 'спб', 'северная столица', 'культурная столица'] },
        { word: 'Великий Устюг', clue: 'Город в Вологодской области, известный как резиденция главного зимнего волшебника.', aliases: ['великий устюг', 'устюг', 'вотчина деда мороза', 'резиденция деда мороза', 'дом деда мороза', 'город деда мороза'] },
        { word: 'Сочи', clue: 'Курорт на Черноморском побережье, где пальмы соседствуют с горнолыжными склонами.', aliases: ['сочи', 'красная поляна', 'адлер', 'большой сочи'] },
        { word: 'Казань', clue: 'Город на Волге с белокаменным кремлём и мечетью Кул-Шариф.', aliases: ['казань', 'столица татарстана', 'казанский кремль'] },
        { word: 'Мурманск', clue: 'Крупнейший город за Полярным кругом, откуда едут смотреть северное сияние.', aliases: ['мурманск', 'мурманская область', 'териберка', 'заполярье', 'кольский полуостров'] },
        { word: 'Байкал', clue: 'Самое глубокое озеро мира, расположенное в Сибири.', aliases: ['озеро байкал', 'байкальское озеро', 'ольхон', 'остров ольхон', 'листвянка', 'поселок листвянка'] },
        { word: 'Алтай', clue: 'Горный край Сибири с высочайшей вершиной и бирюзовыми озёрами.', aliases: ['горный алтай', 'республика алтай', 'алтайские горы', 'белуха', 'гора белуха'] },
        { word: 'Карелия', clue: 'Северный край озёр и лесов, знаменитый мраморным каньоном и деревянными церквями.', aliases: ['республика карелия', 'карелия', 'рускеала', 'горный парк рускеала', 'кижи', 'остров кижи', 'сортавала'] },
        { word: 'Камчатка', clue: 'Полуостров на Дальнем Востоке, знаменитый вулканами и гейзерами.', aliases: ['полуостров камчатка', 'камчатка', 'петропавловск камчатский', 'долина гейзеров', 'вулканы камчатки'] }
      ]
    },
    {
      id: 'cinema',
      title: 'Новогоднее кино',
      kicker: 'Топ-10 фильмов и мультфильмов',
      description: 'Что пересматривают всей семьёй в праздничные каникулы — от классики до современности.',
      icon: 'cinema',
      accent: '#c6a6ff',
      accentRgb: '198, 166, 255',
      entries: [
        { word: 'Ирония судьбы', clue: 'Комедия, где герой из-за друзей оказывается в чужом городе в квартире чужой невесты.', aliases: ['ирония судьбы или с легким паром', 'ирония судьбы или с легким паром или добро пожаловать', 'с легким паром', 'ирония судьбы с легким паром'] },
        { word: 'Один дома', clue: 'Комедия о мальчике, которого родители забыли дома на Рождество.', aliases: ['один дома 1', 'один дома 2', 'один дома 3', 'один дома один', 'один дома два', 'один дома три'] },
        { word: 'Карнавальная ночь', clue: 'Первый фильм Эльдара Рязанова — музыкальная комедия о подготовке праздничного концерта.', aliases: ['карнавальная ночь фильм', 'новогодняя карнавальная ночь'] },
        { word: 'Ёлки', clue: 'Серия новогодних комедий о том, как судьбы людей переплетаются в разных городах.', aliases: ['елки 1', 'елки 2', 'елки 3', 'елки 4', 'елки 5', 'елки 6', 'елки 7', 'елки 8', 'елки 1914', 'елки последние', 'новогодние елки'] },
        { word: 'Чародеи', clue: 'Советский фильм по мотивам братьев Стругацких о школе волшебников.', aliases: ['чародеи фильм', 'новогодние чародеи'] },
        { word: 'Полярный экспресс', clue: 'Анимационный фильм о мальчике, который в канун Рождества едет на поезде к Северному полюсу.', aliases: ['полярный экспресс фильм', 'the polar express'] },
        { word: 'Реальная любовь', clue: 'Британская романтическая комедия из нескольких новелл, действие которых происходит перед Рождеством.', aliases: ['love actually', 'лав фактически', 'реальная любовь фильм'] },
        { word: 'Гринч', clue: 'Зелёный ворчун, который решил украсть Рождество у жителей Ктотограда.', aliases: ['гринч похититель рождества', 'как гринч украл рождество', 'гринч похититель нового года', 'как гринч украл новый год', 'гринч фильм'] },
        { word: 'Двенадцать месяцев', clue: 'Сказка о девочке, которую мачеха отправила зимой в лес за подснежниками.', aliases: ['12 месяцев', 'двенадцать месяцев сказка', 'сказка двенадцать месяцев', 'двенадцать месяцев фильм', '12 месяцев сказка'] },
        { word: 'Зима в Простоквашино', clue: 'Мультфильм, где кот и пёс встречают праздник в деревне, пока родители в городе.', aliases: ['зима в простоквашино', 'простоквашино', 'зима в простоквашино мультфильм', 'новогодний выпуск простоквашино'] }
      ]
    },
    {
      id: 'activities',
      title: 'Зимние развлечения',
      kicker: 'Топ-10 занятий для снежных дней',
      description: 'Чем заняться на каникулах, чтобы точно не просидеть все праздники дома.',
      icon: 'snowman',
      accent: '#ffa38f',
      accentRgb: '255, 163, 143',
      entries: [
        { word: 'Санки', clue: 'Зимний транспорт с полозьями, на котором съезжают с горы.', aliases: ['сани', 'кататься на санках', 'катание на санках', 'санки с горки', 'кататься на санях', 'катание на санях', 'детские санки'] },
        { word: 'Снежки', clue: 'Зимняя забава, в которой лепят снаряды и бросаются ими друг в друга.', aliases: ['снежок', 'игра в снежки', 'играть в снежки', 'кидаться снежками', 'бросаться снежками', 'снежки играть'] },
        { word: 'Лыжи', clue: 'Длинные полозья, которые крепят к ботинкам для прогулок по снегу.', aliases: ['кататься на лыжах', 'катание на лыжах', 'беговые лыжи', 'горные лыжи', 'лыжная прогулка', 'лыжня', 'встать на лыжи'] },
        { word: 'Коньки', clue: 'Обувь с лезвиями для катания по льду.', aliases: ['кататься на коньках', 'катание на коньках', 'беговые коньки', 'фигурные коньки', 'хоккейные коньки', 'ледовые коньки'] },
        { word: 'Снеговик', clue: 'Фигура из трёх снежных шаров с морковкой вместо носа.', aliases: ['лепить снеговика', 'слепить снеговика', 'снежная баба', 'снеговики', 'слепить снежную бабу', 'лепить снежную бабу'] },
        { word: 'Сноуборд', clue: 'Одна широкая доска для спуска с заснеженного склона.', aliases: ['кататься на сноуборде', 'катание на сноуборде', 'сноубординг', 'борд', 'доска для сноуборда'] },
        { word: 'Горка', clue: 'Ледяное или снежное сооружение, с которого катаются вниз.', aliases: ['ледяная горка', 'снежная горка', 'катание с горки', 'кататься с горки', 'с горки', 'катание на горке', 'горки'] },
        { word: 'Снежная крепость', clue: 'Построенное из снега укрытие для зимних боёв.', aliases: ['крепость из снега', 'строить снежную крепость', 'построить снежную крепость', 'строить крепость из снега', 'снежный замок'] },
        { word: 'Хоккей', clue: 'Командная игра на льду с шайбой и клюшками.', aliases: ['играть в хоккей', 'хоккей на льду', 'дворовый хоккей', 'хоккей с шайбой', 'хоккей с мячом', 'ледовый хоккей'] },
        { word: 'Прорубь', clue: 'Отверстие во льду, в которое окунаются на Крещение.', aliases: ['купание в проруби', 'купаться в проруби', 'окунуться в прорубь', 'окунание в прорубь', 'моржевание', 'крещенские купания', 'зимнее купание', 'иордань', 'прорубь во льду'] }
      ]
    },
    {
      id: 'music',
      title: 'Новогодние песни',
      kicker: 'Топ-10 хитов праздничного плейлиста',
      description: 'Песни, которые звучат из каждого окна и из каждого плейлиста в новогоднюю ночь.',
      icon: 'music',
      accent: '#ff9cc4',
      accentRgb: '255, 156, 196',
      entries: [
        { word: 'В лесу родилась ёлочка', clue: 'Песня о дереве, которое «зимой и летом стройное, зелёное».', aliases: ['в лесу родилась елочка', 'елочка', 'в лесу родилась елочка в лесу она росла', 'песня в лесу родилась елочка', 'елочка в лесу родилась'] },
        { word: 'Jingle Bells', clue: 'Англоязычная песенка о колокольчиках и санях, без которой не обходится Рождество.', aliases: ['джингл беллс', 'джингл бенс', 'джингл белс', 'джингл белз', 'джингл бэллс', 'джингл бэлс', 'колокольчики звенят'] },
        { word: 'Маленькой ёлочке холодно зимой', clue: 'Детская песенка о деревце, которому морозно в лесу.', aliases: ['маленькой елочке холодно зимой', 'маленькой елочке', 'елочке холодно зимой', 'холодно зимой', 'маленькой елочке холодно', 'маленькой елочке зимой холодно', 'песня маленькой елочке'] },
        { word: 'Happy New Year', clue: 'Хит шведской группы с пожеланиями счастья в новом году.', aliases: ['хаппи нью йир', 'хаппи нью ер', 'хаппи нью йеар', 'хаппи нью еар', 'хаппи нью ир', 'абба', 'abba', 'happy new year abba'] },
        { word: 'Пять минут', clue: 'Песня из «Карнавальной ночи» о коротком времени до боя часов.', aliases: ['5 минут', 'песня пять минут', 'пять минут песня', 'пять минут карнавальная ночь', 'пять минут из карнавальной ночи'] },
        { word: 'Три белых коня', clue: 'Песня из «Чародеев» о тройке лошадей, которую сравнивают с декабрьскими ночами.', aliases: ['3 белых коня', 'три коня', '3 коня', 'три белых коня из чародеев'] },
        { word: 'Расскажи, Снегурочка', clue: 'Песенка из «Ну, погоди!» с вопросами к внучке Деда Мороза о её пути.', aliases: ['расскажи снегурочка', 'расскажи снегурочка где была', 'расскажи снегурочка где была ну ка милая', 'расскажи снегурочка песня', 'песня расскажи снегурочка'] },
        { word: 'Новогодние игрушки', clue: 'Песня о праздничных украшениях, свечах и хлопушках, которые достают раз в год.', aliases: ['новогодние игрушки свечи и хлопушки', 'песня новогодние игрушки', 'новогодние игрушки песня'] },
        { word: 'Last Christmas', clue: 'Праздничный хит 1980-х о том, что в прошлом году сердце подарили не тому человеку.', aliases: ['ласт кристмас', 'ласт кристмасс', 'ласт крисмас', 'ласт рождество', 'последнее рождество', 'wham', 'уэм'] },
        { word: 'Снег кружится', clue: 'Зимняя песня о белых хлопьях, которые летают и тают, а герой вспоминает прошлое.', aliases: ['снег кружится летает летает', 'снег кружится летает', 'снег кружится летает летает песня', 'песня снег кружится'] }
      ]
    }
  ];

  const RATING_BY_STARS = {
    3: 'Безупречная игра',
    2: 'Уверенная победа',
    1: 'Победный финиш'
  };

  /* ========================================================================
     Утилиты
     ======================================================================== */

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

  const reduceMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const prefersReducedMotion = () => reduceMotionQuery.matches;

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (char) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[char]));
  }

  function plural(number, forms) {
    const n = Math.abs(Number(number)) % 100;
    const n1 = n % 10;
    if (n > 10 && n < 20) return forms[2];
    if (n1 > 1 && n1 < 5) return forms[1];
    if (n1 === 1) return forms[0];
    return forms[2];
  }

  function pointsLabel(points) {
    return `${points} ${plural(points, ['очко', 'очка', 'очков'])}`;
  }

  function normalize(value) {
    return String(value)
      .toLowerCase()
      .replace(/ё/g, 'е')
      .replace(/[^a-zа-я0-9]+/g, '');
  }

  function editDistance(a, b, limit) {
    const m = a.length;
    const n = b.length;
    if (Math.abs(m - n) > limit) return limit + 1;
    let previous = new Array(n + 1);
    for (let j = 0; j <= n; j += 1) previous[j] = j;
    for (let i = 1; i <= m; i += 1) {
      const current = new Array(n + 1);
      current[0] = i;
      for (let j = 1; j <= n; j += 1) {
        const cost = a[i - 1] === b[j - 1] ? 0 : 1;
        current[j] = Math.min(
          previous[j] + 1,
          current[j - 1] + 1,
          previous[j - 1] + cost
        );
      }
      previous = current;
    }
    return previous[n] <= limit ? previous[n] : limit + 1;
  }

  function formatTime(ms) {
    const totalSeconds = Math.max(0, Math.floor(ms / 1000));
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  }

  function formatTimeFromSeconds(seconds) {
    const ms = Math.max(0, Number(seconds) || 0) * 1000;
    return formatTime(ms);
  }

  function letterCount(word) {
    return word.replace(/[^A-Za-zА-Яа-яЁё0-9]/g, '').length;
  }

  function wordSizeClass(word) {
    const tokens = word.split(/[\s\-–—]+/).filter(Boolean);
    const longestToken = tokens.reduce((max, token) => Math.max(max, letterCount(token)), 0);
    const count = letterCount(word);
    if (longestToken >= 9 || count > 15) return 'cell__word--xlong';
    if (longestToken >= 7 || count > 10) return 'cell__word--long';
    return '';
  }

  // Мягкие переносы для самых длинных слов: на узких экранах они помогают
  // перенести слово по слогам, а на широких просто не используются.
  const SOFT_HYPHENS = {
    'Простоквашино': 'Простоква\u00ADшино',
    'Новогодние': 'Новогод\u00ADние',
    'Карнавальная': 'Карнаваль\u00ADная',
    'Снегурочка': 'Снегуроч\u00ADка',
    'Мандарины': 'Мандари\u00ADны',
    'Christmas': 'Christ\u00ADmas'
  };

  function wordForDisplay(word) {
    return word
      .split(' ')
      .map((token) => SOFT_HYPHENS[token] || token)
      .join(' ');
  }

  function scrollToInstant(top) {
    const root = document.documentElement;
    const previous = root.style.scrollBehavior;
    root.style.scrollBehavior = 'auto';
    window.scrollTo(0, Math.max(0, top));
    root.style.scrollBehavior = previous;
  }

  function getTopic(topicId) {
    return TOPICS.find((topic) => topic.id === topicId) || null;
  }

  function haptic(kind = 'light') {
    try {
      if (window.PyramidNative && typeof window.PyramidNative.haptic === 'function') {
        window.PyramidNative.haptic(kind);
      }
    } catch (error) {
      // На веб-версии и при отсутствии плагина вибрация просто не срабатывает.
    }
  }

  function getFirstLetter(word) {
    return Array.from(word)[0] || '';
  }

  /* ========================================================================
     Подготовка тем: нормализованные формы и поиск совпадений
     ======================================================================== */

  TOPICS.forEach((topic) => {
    topic.formMap = new Map();
    topic.formList = [];
    topic.entries.forEach((entry, index) => {
      const forms = [entry.word, ...(entry.aliases || [])];
      forms.forEach((form) => {
        const normalized = normalize(form);
        if (!normalized) return;
        if (!topic.formMap.has(normalized)) topic.formMap.set(normalized, index);
        topic.formList.push({ form: normalized, index });
      });
    });
  });

  function findMatch(rawValue) {
    const topic = getTopic(state && state.topicId);
    if (!topic) return null;
    const input = normalize(rawValue);
    if (!input) return null;

    const exactIndex = topic.formMap.get(input);
    if (exactIndex !== undefined) {
      return { index: exactIndex, distance: 0 };
    }

    // Небольшие опечатки прощаем только для достаточно длинных слов,
    // чтобы «салат» не превращался в «салют».
    if (input.length < 6) return null;

    let best = null;
    topic.formList.forEach((item) => {
      const form = item.form;
      const shortest = Math.min(form.length, input.length);
      if (shortest < 6) return;
      const maxDistance = shortest >= 20 ? 2 : 1;
      if (Math.abs(form.length - input.length) > maxDistance) return;
      if (form.charAt(0) !== input.charAt(0)) return;
      const distance = editDistance(input, form, maxDistance);
      if (distance > maxDistance) return;
      const lengthGap = Math.abs(form.length - input.length);
      if (
        !best ||
        distance < best.distance ||
        (distance === best.distance && lengthGap < best.lengthGap)
      ) {
        best = { index: item.index, distance, lengthGap };
      }
    });

    return best ? { index: best.index, distance: best.distance } : null;
  }

  /* ========================================================================
     Хранилище (звук и рекорды)
     ======================================================================== */

  const storage = {
    sound: true,
    records: {}
  };

  function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
  }

  function sanitizeRecord(record) {
    if (!record || typeof record !== 'object') return null;
    const bestTime = record.bestTime === null || record.bestTime === undefined
      ? null
      : Number(record.bestTime);
    return {
      completed: Boolean(record.completed),
      bestScore: clamp(Number(record.bestScore) || 0, 0, MAX_SCORE),
      bestStars: clamp(Math.round(Number(record.bestStars) || 0), 0, 3),
      bestTime: Number.isFinite(bestTime) && bestTime >= 0 ? bestTime : null,
      plays: Math.max(0, Math.round(Number(record.plays) || 0))
    };
  }

  function readStore() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object') return;
      storage.sound = parsed.sound !== false;
      if (parsed.records && typeof parsed.records === 'object') {
        Object.keys(parsed.records).forEach((key) => {
          const record = sanitizeRecord(parsed.records[key]);
          if (record) storage.records[key] = record;
        });
      }
    } catch (error) {
      // localStorage может быть недоступен — играем без сохранения рекордов.
    }
  }

  function writeStore() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify({
        sound: storage.sound,
        records: storage.records
      }));
    } catch (error) {
      // Игнорируем ошибки приватного режима и переполнения хранилища.
    }
  }

  function getRecord(topicId) {
    const existing = storage.records[topicId];
    if (existing) return existing;
    return { completed: false, bestScore: 0, bestStars: 0, bestTime: null, plays: 0 };
  }

  /* ========================================================================
     Ссылки на DOM
     ======================================================================== */

  const els = {};

  function cacheElements() {
    [
      'brandBtn', 'soundBtn', 'rulesBtn', 'randomBtn', 'screenMenu', 'screenGame',
      'menuProgress', 'topicsGrid', 'menuBtn', 'gameIcon', 'gameKicker', 'gameTitle',
      'timer', 'openedCount', 'progressBar', 'progressPercent', 'hintBanner',
      'hintBannerIcon', 'hintBannerTitle', 'hintBannerText', 'pyramid', 'clueCard',
      'clueRank', 'cluePoints', 'clueText', 'scoreValue', 'scoreBar', 'hearts',
      'livesNote', 'guessForm', 'guessInput', 'answerBtn', 'guessHelp',
      'hintLetterBtn', 'hintLetterTitle', 'hintLetterSub', 'hintLetterBadge',
      'hintAssocBtn', 'hintAssocTitle', 'hintAssocSub', 'hintAssocBadge',
      'wrongCount', 'attempts', 'modal', 'modalBackdrop', 'modalDialog', 'modalClose',
      'modalContent', 'toasts', 'liveRegion', 'themes'
    ].forEach((id) => {
      els[id] = document.getElementById(id);
    });
    els.attemptsCard = $('.attempts-card');
    els.gameIconUse = $('#gameIcon use');
  }

  /* ========================================================================
     Звук (Web Audio API, без внешних файлов)
     ======================================================================== */

  let audioCtx = null;

  function getAudioContext() {
    if (!storage.sound) return null;
    try {
      const Ctor = window.AudioContext || window.webkitAudioContext;
      if (!Ctor) return null;
      if (!audioCtx) audioCtx = new Ctor();
      if (audioCtx.state === 'suspended') {
        audioCtx.resume().catch(() => {});
      }
      return audioCtx;
    } catch (error) {
      return null;
    }
  }

  function playSound(name, argument) {
    const ctx = getAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime + 0.02;

    const note = (frequency, at, duration, options = {}) => {
      try {
        const oscillator = ctx.createOscillator();
        const gain = ctx.createGain();
        oscillator.type = options.type || 'sine';
        oscillator.frequency.setValueAtTime(frequency, now + at);
        if (options.to) {
          oscillator.frequency.exponentialRampToValueAtTime(options.to, now + at + duration);
        }
        const peak = options.gain == null ? 0.055 : options.gain;
        gain.gain.setValueAtTime(0.0001, now + at);
        gain.gain.linearRampToValueAtTime(peak, now + at + Math.min(0.03, duration * 0.25));
        gain.gain.exponentialRampToValueAtTime(0.0001, now + at + duration);
        oscillator.connect(gain);
        gain.connect(ctx.destination);
        oscillator.start(now + at);
        oscillator.stop(now + at + duration + 0.05);
      } catch (error) {
        // Если звук не удалось воспроизвести, игра продолжает работать без него.
      }
    };

    if (name === 'tap') {
      note(660, 0, 0.12, { gain: 0.022 });
    } else if (name === 'start') {
      note(523.25, 0, 0.28, { gain: 0.042 });
      note(783.99, 0.09, 0.4, { gain: 0.042 });
    } else if (name === 'correct') {
      const sequence = [523.25, 659.25, 783.99, 1046.5, 1318.51];
      const rank = Number(argument) || 1;
      const count = Math.min(sequence.length, 3 + Math.floor(rank / 4));
      for (let i = 0; i < count; i += 1) {
        note(sequence[i], i * 0.07, 0.42, { gain: 0.062 });
        note(sequence[i] * 2, i * 0.07, 0.24, { type: 'triangle', gain: 0.013 });
      }
    } else if (name === 'wrong') {
      note(233.08, 0, 0.24, { type: 'triangle', gain: 0.058, to: 196 });
      note(164.81, 0.16, 0.42, { gain: 0.052, to: 130.81 });
    } else if (name === 'hint') {
      note(880, 0, 0.32, { gain: 0.038 });
      note(1174.66, 0.08, 0.34, { gain: 0.038 });
      note(1567.98, 0.16, 0.5, { gain: 0.032 });
    } else if (name === 'win') {
      const sequence = [523.25, 659.25, 783.99, 1046.5, 1318.51, 1567.98, 2093];
      sequence.forEach((frequency, index) => {
        note(frequency, index * 0.09, 0.56, { gain: 0.05 });
        note(frequency / 2, index * 0.09, 0.5, { type: 'triangle', gain: 0.016 });
      });
      [523.25, 659.25, 783.99, 1046.5].forEach((frequency) => {
        note(frequency, 0.74, 1.15, { gain: 0.032 });
      });
    } else if (name === 'lose') {
      [392, 349.23, 293.66, 220].forEach((frequency, index) => {
        note(frequency, index * 0.2, 0.56, { type: 'triangle', gain: 0.038 });
      });
    }
  }

  function updateSoundUI() {
    const enabled = Boolean(storage.sound);
    els.soundBtn.setAttribute('aria-pressed', String(enabled));
    els.soundBtn.title = enabled ? 'Звук включён' : 'Звук выключен';
    els.soundBtn.classList.toggle('is-muted', !enabled);
    const use = els.soundBtn.querySelector('use');
    if (use) use.setAttribute('href', enabled ? '#i-volume' : '#i-volume-off');
  }

  /* ========================================================================
     Снег на фоне (canvas)
     ======================================================================== */

  function initSnow() {
    const canvas = document.getElementById('snowCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let flakes = [];
    let rafId = 0;
    let lastTime = 0;
    let resizeTimer = 0;

    const random = (min, max) => min + Math.random() * (max - min);

    function createFlake(randomY) {
      const big = Math.random() < 0.16;
      return {
        x: Math.random() * width,
        y: randomY ? Math.random() * height : -12,
        r: big ? random(2.1, 3.1) : random(0.8, 2),
        big,
        vy: random(0.28, 0.82),
        vx: random(-0.16, 0.24),
        sway: random(0.18, 0.58),
        swaySpeed: random(0.00045, 0.00125),
        phase: Math.random() * Math.PI * 2,
        alpha: big ? random(0.32, 0.58) : random(0.24, 0.7),
        rot: Math.random() * Math.PI,
        rotSpeed: random(-0.00055, 0.00055),
        color: Math.random() < 0.22 ? '#d5f5ec' : '#eef7ff'
      };
    }

    function drawFlake(flake, time) {
      ctx.save();
      ctx.translate(flake.x, flake.y);
      if (flake.big) {
        ctx.rotate(flake.rot + time * flake.rotSpeed);
        ctx.strokeStyle = `rgba(238, 248, 255, ${flake.alpha})`;
        ctx.lineWidth = Math.max(0.7, flake.r * 0.42);
        ctx.lineCap = 'round';
        const arm = flake.r * 2.25;
        ctx.beginPath();
        for (let i = 0; i < 3; i += 1) {
          const angle = (i * Math.PI) / 3;
          ctx.moveTo(-Math.cos(angle) * arm, -Math.sin(angle) * arm);
          ctx.lineTo(Math.cos(angle) * arm, Math.sin(angle) * arm);
        }
        ctx.stroke();
      } else {
        ctx.globalAlpha = flake.alpha;
        ctx.fillStyle = flake.color;
        ctx.beginPath();
        ctx.arc(0, 0, flake.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    function drawStatic() {
      ctx.clearRect(0, 0, width, height);
      flakes.forEach((flake) => drawFlake(flake, 0));
    }

    function frame(now) {
      const delta = lastTime ? Math.min(40, now - lastTime) / 16.667 : 1;
      lastTime = now;
      ctx.clearRect(0, 0, width, height);
      flakes.forEach((flake) => {
        flake.y += flake.vy * delta;
        flake.x += (flake.vx + Math.sin(now * flake.swaySpeed + flake.phase) * flake.sway * 0.55) * delta;
        if (flake.y > height + 14) {
          flake.y = -14;
          flake.x = Math.random() * width;
        }
        if (flake.x < -18) flake.x = width + 14;
        else if (flake.x > width + 18) flake.x = -14;
        drawFlake(flake, now);
      });
      rafId = window.requestAnimationFrame(frame);
    }

    function start() {
      window.cancelAnimationFrame(rafId);
      rafId = 0;
      lastTime = 0;
      if (prefersReducedMotion()) {
        drawStatic();
        return;
      }
      rafId = window.requestAnimationFrame(frame);
    }

    function rebuild() {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = width < 600 ? 36 : Math.min(92, Math.round(width / 16));
      flakes = Array.from({ length: count }, () => createFlake(true));
      start();
    }

    window.addEventListener('resize', () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(rebuild, 160);
    });

    if (typeof reduceMotionQuery.addEventListener === 'function') {
      reduceMotionQuery.addEventListener('change', start);
    }

    rebuild();
  }

  /* ========================================================================
     Праздничные частицы (canvas поверх интерфейса)
     ======================================================================== */

  const FX = (() => {
    const COLORS = ['#ffe3a6', '#f3c878', '#fff7e6', '#ff9cae', '#7be0c3', '#9ed2ff', '#c6a6ff', '#f4bd6c'];
    let canvas = null;
    let ctx = null;
    let width = 0;
    let height = 0;
    let particles = [];
    let rafId = 0;
    let lastTime = 0;
    let initialized = false;

    function resize() {
      if (!ctx) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function init() {
      canvas = document.getElementById('fxCanvas');
      if (!canvas) return;
      ctx = canvas.getContext('2d');
      if (!ctx) return;
      initialized = true;
      resize();
      window.addEventListener('resize', resize);
    }

    function drawStar(context, x, y, outer, inner, points) {
      context.beginPath();
      for (let i = 0; i < points * 2; i += 1) {
        const radius = i % 2 === 0 ? outer : inner;
        const angle = (i * Math.PI) / points - Math.PI / 2;
        const px = x + Math.cos(angle) * radius;
        const py = y + Math.sin(angle) * radius;
        if (i === 0) context.moveTo(px, py);
        else context.lineTo(px, py);
      }
      context.closePath();
    }

    function schedule() {
      if (!rafId) {
        lastTime = 0;
        rafId = window.requestAnimationFrame(tick);
      }
    }

    function tick(now) {
      if (!ctx) {
        rafId = 0;
        return;
      }
      if (!particles.length) {
        ctx.clearRect(0, 0, width, height);
        rafId = 0;
        return;
      }
      const delta = lastTime ? Math.min(36, now - lastTime) / 16.667 : 1;
      lastTime = now;
      ctx.clearRect(0, 0, width, height);

      // Когда открыто модальное окно, не рисуем конфетти поверх его текста —
      // праздничные частицы продолжают падать вокруг окна.
      let mask = null;
      const modal = document.getElementById('modal');
      const dialog = document.getElementById('modalDialog');
      if (modal && modal.classList.contains('is-open') && dialog) {
        const rect = dialog.getBoundingClientRect();
        mask = {
          left: rect.left - 14,
          top: rect.top - 14,
          right: rect.right + 14,
          bottom: rect.bottom + 14
        };
      }

      particles.forEach((p) => {
        p.vy += p.gravity * delta;
        const drag = Math.pow(p.drag, delta);
        p.vx *= drag;
        p.vy *= p.dragY == null ? drag : Math.pow(p.dragY, delta);
        p.x += p.vx * delta;
        p.y += p.vy * delta;
        p.rot += p.vr * delta;
        p.life -= p.decay * delta;
      });

      particles = particles.filter((p) => p.life > 0 && p.y < height + 70 && p.x > -90 && p.x < width + 90);

      particles.forEach((p) => {
        if (mask && p.x > mask.left && p.x < mask.right && p.y > mask.top && p.y < mask.bottom) return;
        ctx.save();
        ctx.globalAlpha = clamp(p.life * 2.6, 0, 1);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        if (p.kind === 'dot') {
          ctx.beginPath();
          ctx.arc(0, 0, p.size, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.kind === 'star') {
          drawStar(ctx, 0, 0, p.size * 1.45, p.size * 0.62, 4);
          ctx.fill();
        } else {
          const squash = 0.45 + 0.55 * Math.abs(Math.cos(p.rot * 1.25 + p.seed));
          ctx.fillRect(-p.w / 2, (-p.h * squash) / 2, p.w, p.h * squash);
        }
        ctx.restore();
      });

      rafId = window.requestAnimationFrame(tick);
    }

    function burst(x, y, options = {}) {
      if (!initialized || prefersReducedMotion()) return;
      const count = options.count == null ? 24 : options.count;
      const power = options.power == null ? 1 : options.power;
      const colors = options.colors && options.colors.length ? options.colors : COLORS;
      for (let i = 0; i < count; i += 1) {
        const angle = Math.random() * Math.PI * 2;
        const speed = (1.6 + Math.random() * 4.8) * power;
        const kind = Math.random() < 0.22 ? 'star' : (Math.random() < 0.28 ? 'dot' : 'rect');
        particles.push({
          kind,
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 2.1 * power,
          gravity: 0.15 + Math.random() * 0.08,
          drag: 0.985,
          rot: Math.random() * Math.PI * 2,
          vr: (Math.random() - 0.5) * 0.28,
          w: 5 + Math.random() * 5,
          h: 8 + Math.random() * 8,
          size: 4 + Math.random() * 4.5,
          color: colors[Math.floor(Math.random() * colors.length)],
          life: 1,
          decay: 0.011 + Math.random() * 0.008,
          seed: Math.random() * Math.PI * 2
        });
      }
      schedule();
    }

    function celebrate() {
      if (!initialized || prefersReducedMotion()) return;
      // Золотой и разноцветный «снегопад» сверху.
      const topCount = width < 600 ? 80 : 140;
      for (let i = 0; i < topCount; i += 1) {
        const kind = Math.random() < 0.16 ? 'star' : (Math.random() < 0.14 ? 'dot' : 'rect');
        particles.push({
          kind,
          x: Math.random() * width,
          y: -20 - Math.random() * height * 0.55,
          vx: (Math.random() - 0.5) * 1.7,
          vy: 1.9 + Math.random() * 3.1,
          gravity: 0.014 + Math.random() * 0.012,
          drag: 0.996,
          dragY: 0.999,
          rot: Math.random() * Math.PI * 2,
          vr: (Math.random() - 0.5) * 0.22,
          w: 6 + Math.random() * 5,
          h: 9 + Math.random() * 9,
          size: 4 + Math.random() * 4.5,
          color: COLORS[Math.floor(Math.random() * COLORS.length)],
          life: 1,
          decay: 0.0034 + Math.random() * 0.0022,
          seed: Math.random() * Math.PI * 2
        });
      }
      // Боковые залпы.
      burst(width * 0.12, height * 0.72, { count: 30, power: 1.25 });
      burst(width * 0.88, height * 0.72, { count: 30, power: 1.25 });
      schedule();
    }

    function clear() {
      particles = [];
    }

    return { init, burst, celebrate, clear };
  })();

  /* ========================================================================
     Уведомления и доступность
     ======================================================================== */

  function announce(message) {
    if (!els.liveRegion) return;
    els.liveRegion.textContent = '';
    window.setTimeout(() => {
      els.liveRegion.textContent = message;
    }, 30);
  }

  function showToast(type, title, text, duration = 3600) {
    const icons = {
      success: 'i-check',
      error: 'i-close',
      hint: 'i-lightbulb',
      info: 'i-sparkles'
    };
    const toast = document.createElement('div');
    toast.className = `toast toast--${type}`;
    toast.innerHTML = `<span class="toast__icon" aria-hidden="true"><svg class="icon" focusable="false"><use href="#${icons[type] || icons.info}"></use></svg></span><span class="toast__body"><strong class="toast__title"></strong><span class="toast__text"></span></span>`;
    $('.toast__title', toast).textContent = title;
    $('.toast__text', toast).textContent = text;
    els.toasts.appendChild(toast);

    const maxVisible = window.innerWidth <= 700 ? 1 : 2;
    while (els.toasts.children.length > maxVisible) {
      els.toasts.firstElementChild.remove();
    }

    let removed = false;
    const remove = () => {
      if (removed || !toast.isConnected) return;
      removed = true;
      toast.classList.add('is-leaving');
      window.setTimeout(() => toast.remove(), 320);
    };
    window.setTimeout(remove, duration);
  }

  function clearToasts() {
    els.toasts.innerHTML = '';
  }

  /* ========================================================================
     Модальные окна
     ======================================================================== */

  const modalState = {
    dismissible: true,
    lastFocused: null
  };

  function getModalFocusable() {
    return $$('button:not([disabled]):not([hidden]), a[href], input:not([disabled]), [tabindex]:not([tabindex="-1"])', els.modalDialog)
      .filter((element) => element.getClientRects().length > 0);
  }

  function openModal({ html, wide = false, dismissible = true, trigger = null }) {
    modalState.dismissible = dismissible;
    const active = document.activeElement;
    modalState.lastFocused = trigger instanceof HTMLElement
      ? trigger
      : (active instanceof HTMLElement && active !== document.body ? active : null);
    els.modalContent.innerHTML = html;
    els.modalDialog.classList.toggle('modal__dialog--wide', Boolean(wide));
    els.modalClose.hidden = !dismissible;
    els.modal.classList.add('is-open');
    els.modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');

    const focusAutofocus = () => {
      if (!els.modal.classList.contains('is-open')) return;
      if (els.modalDialog.contains(document.activeElement)) return;
      const autofocus = $('[data-autofocus]', els.modalContent) || $('button:not([disabled]):not([hidden])', els.modalContent);
      const target = autofocus || els.modalDialog;
      if (target && typeof target.focus === 'function') target.focus({ preventScroll: true });
    };

    focusAutofocus();
    window.requestAnimationFrame(focusAutofocus);
    window.setTimeout(focusAutofocus, 80);
  }

  function closeModal({ restoreFocus = true } = {}) {
    if (!els.modal.classList.contains('is-open')) return;
    els.modal.classList.remove('is-open');
    els.modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    const previous = modalState.lastFocused;
    modalState.lastFocused = null;
    if (restoreFocus && previous && document.contains(previous) && typeof previous.focus === 'function') {
      window.setTimeout(() => {
        if (!els.modal.classList.contains('is-open')) previous.focus({ preventScroll: true });
      }, 40);
    }
  }

  function openRulesModal(trigger = null) {
    const html = `
      <div class="modal-copy">
        <p class="eyebrow">Правила игры</p>
        <h2 class="modal-title" id="modalTitle">Как играть в <em>«Пирамиду»</em></h2>
        <ol class="rules-list">
          <li>
            <span class="rules-list__num" aria-hidden="true">1</span>
            <div>
              <strong>Выберите тему</strong>
              <p>В каждой пирамиде спрятаны 10 слов: одно на вершине и ещё девять на ступенях ниже. Чем ниже ступень, тем больше очков она принесёт.</p>
            </div>
          </li>
          <li>
            <span class="rules-list__num" aria-hidden="true">2</span>
            <div>
              <strong>Называйте слова</strong>
              <p>Введите слово и нажмите «Ответить». Если оно есть в пирамиде, ступень откроется, а вы получите очки, равные её месту: за 1-е место — 1 очко, за 10-е — 10 очков. Максимум — 55 очков.</p>
            </div>
          </li>
          <li>
            <span class="rules-list__num" aria-hidden="true">3</span>
            <div>
              <strong>Берегите три жизни</strong>
              <p>Каждое слово, которого нет в пирамиде, отнимает одну жизнь. Три ошибки — и попытка окончена. Повторные и пустые ответы не штрафуются.</p>
            </div>
          </li>
          <li>
            <span class="rules-list__num" aria-hidden="true">4</span>
            <div>
              <strong>Используйте две подсказки</strong>
              <p>«Первая буква» открывает начало выбранного слова, «Ассоциация» показывает его описание. Нажмите нужную кнопку, затем выберите ступень на пирамиде. Каждая подсказка доступна один раз и не уменьшает очки, но влияет на число звёзд.</p>
            </div>
          </li>
        </ol>
        <p class="modal-note">Регистр не важен, «ё» приравнивается к «е», небольшие опечатки прощаются, а популярные синонимы засчитываются. Рейтинги слов — авторские.</p>
        <div class="modal-actions">
          <button class="btn btn--primary" type="button" data-action="close" data-autofocus>Понятно, играем</button>
        </div>
      </div>`;
    openModal({ html, wide: true, dismissible: true, trigger });
  }

  function openLeaveConfirm(trigger = null) {
    const html = `
      <div class="modal-copy modal-copy--center">
        <p class="eyebrow eyebrow--center">Выход из игры</p>
        <h2 class="modal-title" id="modalTitle">Прервать <em>пирамиду?</em></h2>
        <p class="modal-text">Текущая попытка не сохранится. Лучшие результаты и рекорды темы останутся в памяти.</p>
        <div class="modal-actions">
          <button class="btn btn--primary" type="button" data-action="resume" data-autofocus>Продолжить игру</button>
          <button class="btn btn--ghost" type="button" data-action="confirm-leave">Выйти к темам</button>
        </div>
      </div>`;
    openModal({ html, dismissible: true, trigger });
  }

  function openResultModal(win) {
    if (!state) return;
    const topic = getTopic(state.topicId);
    const elapsedMs = Math.max(0, state.endTime - state.startedAt);
    const elapsedLabel = formatTime(elapsedMs);
    const topicTitle = escapeHtml(topic.title);
    clearToasts();

    if (win) {
      const stars = state.stars;
      const rating = RATING_BY_STARS[stars] || RATING_BY_STARS[1];
      const starIcons = [0, 1, 2].map((index) => (
        `<svg class="icon ${index < stars ? 'is-earned' : ''}" aria-hidden="true" focusable="false"><use href="#i-star"></use></svg>`
      )).join('');
      const hintsUsed = Number(state.letterHintUsed) + Number(state.associationHintUsed);
      const html = `
        <div class="result result--win">
          <div class="result__emblem" aria-hidden="true">
            <svg class="icon" focusable="false"><use href="#i-trophy"></use></svg>
          </div>
          <p class="eyebrow eyebrow--center">Победа</p>
          <h2 class="result__title" id="modalTitle">Пирамида <em>разгадана!</em></h2>
          <p class="result__text">Все десять слов темы «${topicTitle}» найдены. Пирамида покорилась вам целиком — от вершины до самого основания!</p>
          <div class="result-stars" role="img" aria-label="Звёзд получено: ${stars} из 3">${starIcons}</div>
          <p class="result-rating">${rating}</p>
          <div class="result-total">
            <strong>${state.score}</strong>
            <span>${plural(state.score, ['очко', 'очка', 'очков'])} из ${MAX_SCORE}</span>
          </div>
          <div class="result-stats">
            <div class="result-stat"><span>Время</span><strong>${elapsedLabel}</strong></div>
            <div class="result-stat"><span>Ошибки</span><strong>${state.mistakes} из ${MAX_LIVES}</strong></div>
            <div class="result-stat"><span>Подсказки</span><strong>${hintsUsed} из 2</strong></div>
          </div>
          <div class="modal-actions">
            <button class="btn btn--primary" type="button" data-action="replay" data-autofocus>
              <svg class="icon" aria-hidden="true" focusable="false"><use href="#i-refresh"></use></svg>
              Ещё раз
            </button>
            <button class="btn btn--ghost" type="button" data-action="share">
              <svg class="icon" aria-hidden="true" focusable="false"><use href="#i-share"></use></svg>
              Поделиться
            </button>
            <button class="btn btn--ghost" type="button" data-action="topics">
              Другая тема
              <svg class="icon" aria-hidden="true" focusable="false"><use href="#i-arrow-right"></use></svg>
            </button>
          </div>
        </div>`;
      openModal({ html, wide: false, dismissible: false });
    } else {
      const missed = state.answers.filter((answer) => !answer.opened);
      const missedItems = missed.map((answer) => `
        <li>
          <span class="missed__rank">${String(answer.rank).padStart(2, '0')}</span>
          <span class="missed__word">${escapeHtml(answer.word)}</span>
          <span class="missed__pts">+${answer.rank}</span>
        </li>`).join('');
      const html = `
        <div class="result result--lose">
          <div class="result__emblem result__emblem--lose" aria-hidden="true">
            <svg class="icon" focusable="false"><use href="#i-snowflake"></use></svg>
          </div>
          <p class="eyebrow eyebrow--center">Попытки закончились</p>
          <h2 class="result__title" id="modalTitle">Пирамида осталась <em>загадкой</em></h2>
          <p class="result__text">Три жизни закончились, но это не беда: в следующий раз слова найдутся быстрее. Загляните в список — и попробуйте снова!</p>
          <div class="result-total">
            <strong>${state.score}</strong>
            <span>${plural(state.score, ['очко', 'очка', 'очков'])} из ${MAX_SCORE}</span>
          </div>
          <div class="result-stats">
            <div class="result-stat"><span>Открыто</span><strong>${state.openedCount} из ${TOTAL_WORDS}</strong></div>
            <div class="result-stat"><span>Время</span><strong>${elapsedLabel}</strong></div>
            <div class="result-stat"><span>Ошибки</span><strong>${state.mistakes} из ${MAX_LIVES}</strong></div>
          </div>
          <div class="missed">
            <p class="missed__title">Что было спрятано в пирамиде</p>
            <ul class="missed__list" tabindex="0" aria-label="Слова, которые не были открыты">${missedItems}</ul>
          </div>
          <div class="modal-actions">
            <button class="btn btn--primary" type="button" data-action="replay" data-autofocus>
              <svg class="icon" aria-hidden="true" focusable="false"><use href="#i-refresh"></use></svg>
              Попробовать снова
            </button>
            <button class="btn btn--ghost" type="button" data-action="topics">
              Другая тема
              <svg class="icon" aria-hidden="true" focusable="false"><use href="#i-arrow-right"></use></svg>
            </button>
          </div>
        </div>`;
      openModal({ html, wide: missed.length >= 5, dismissible: false });
    }
  }

  async function shareResult() {
    if (!state) return;
    const topic = getTopic(state.topicId);
    if (!topic) return;
    const title = 'Новогодняя пирамида';
    const text = `«Пирамида»: тема «${topic.title}» разгадана! 10 из 10 слов, ${state.score} из ${MAX_SCORE} очков. Попробуйте и вы!`;
    const hosted = (window.location.protocol === 'http:' || window.location.protocol === 'https:')
      && !['localhost', '127.0.0.1'].includes(window.location.hostname);
    const url = hosted ? window.location.href : '';

    let shared = false;
    const nativeBridge = window.PyramidNative;
    if (nativeBridge && typeof nativeBridge.share === 'function') {
      try {
        shared = await nativeBridge.share({ title, text, url });
      } catch (error) {
        shared = false;
      }
    } else if (typeof navigator.share === 'function') {
      try {
        await navigator.share({ title, text, ...(url ? { url } : {}) });
        shared = true;
      } catch (error) {
        if (error && error.name === 'AbortError') return;
      }
    }

    if (shared) return;

    const copyText = [text, url].filter(Boolean).join(' ');
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        await navigator.clipboard.writeText(copyText);
        showToast('success', 'Результат скопирован', 'Вставьте его в чат или социальную сеть.');
        announce('Результат скопирован в буфер обмена.');
        return;
      }
    } catch (error) {
      // Буфер обмена может быть недоступен — покажем текст для ручного копирования.
    }
    showToast('info', 'Поделитесь результатом', copyText, 6500);
  }

  /* ========================================================================
     Состояние игры
     ======================================================================== */

  let gameToken = 0;
  let state = null;
  let scoreAnimationId = 0;

  function stopActiveGame() {
    if (state) {
      if (state.timerId) window.clearInterval(state.timerId);
      state.timerId = null;
      state.finished = true;
      state.hintMode = null;
    }
    gameToken += 1;
  }

  function createGameState(topicId, token) {
    const topic = getTopic(topicId);
    return {
      token,
      topicId,
      answers: topic.entries.map((entry, index) => ({
        index,
        rank: index + 1,
        word: entry.word,
        clue: entry.clue || '',
        aliases: entry.aliases || [],
        opened: false,
        letterHinted: false,
        associationHinted: false
      })),
      lives: MAX_LIVES,
      mistakes: 0,
      score: 0,
      openedCount: 0,
      letterHintUsed: false,
      associationHintUsed: false,
      hintMode: null,
      associatedIndex: null,
      wrongSet: new Set(),
      wrongList: [],
      finished: false,
      win: false,
      stars: 0,
      startedAt: 0,
      endTime: 0,
      timerId: null
    };
  }

  /* ========================================================================
     Меню и карточки тем
     ======================================================================== */

  function renderTopics() {
    els.topicsGrid.innerHTML = TOPICS.map((topic) => {
      const record = storage.records[topic.id];
      let badgeClass = '';
      let badgeHtml = 'Топ-10';

      if (record && record.completed) {
        badgeClass = ' is-done';
        const stars = clamp(Math.round(record.bestStars || 0), 1, 3);
        const starsHtml = `<span class="badge-stars" aria-hidden="true">${'★'.repeat(stars)}${stars < 3 ? `<span class="is-off">${'★'.repeat(3 - stars)}</span>` : ''}</span>`;
        badgeHtml = `${starsHtml} Пройдено`;
      } else if (record && record.bestScore > 0) {
        badgeClass = ' is-record';
        badgeHtml = `Рекорд ${record.bestScore}/${MAX_SCORE}`;
      }

      return `
        <button
          class="topic-card"
          type="button"
          data-topic="${topic.id}"
          style="--accent:${topic.accent};--accent-rgb:${topic.accentRgb}"
          aria-label="${escapeHtml(topic.title)}. ${escapeHtml(topic.kicker)}. ${record && record.completed ? 'Тема пройдена' : (record && record.bestScore > 0 ? `Лучший результат ${record.bestScore} из ${MAX_SCORE}` : 'Новая тема')}. Начать игру."
        >
          <span class="topic-card__top">
            <span class="topic-card__icon" aria-hidden="true">
              <svg class="icon" focusable="false"><use href="#i-${topic.icon}"></use></svg>
            </span>
            <span class="topic-card__badge${badgeClass}">${badgeHtml}</span>
          </span>
          <span class="topic-card__body">
            <span class="topic-card__kicker">${escapeHtml(topic.kicker)}</span>
            <span class="topic-card__title">${escapeHtml(topic.title)}</span>
            <span class="topic-card__desc">${escapeHtml(topic.description)}</span>
          </span>
          <span class="topic-card__footer">
            <span class="topic-card__meta">10 слов · до 55 очков</span>
            <span class="topic-card__cta">
              Играть
              <span class="topic-card__cta-icon" aria-hidden="true">
                <svg class="icon" focusable="false"><use href="#i-arrow-right"></use></svg>
              </span>
            </span>
          </span>
        </button>`;
    }).join('');

    updateMenuProgress();
  }

  function updateMenuProgress() {
    const completed = TOPICS.filter((topic) => storage.records[topic.id] && storage.records[topic.id].completed).length;
    const total = TOPICS.length;
    if (completed === 0) {
      els.menuProgress.textContent = 'Рекорды сохраняются в вашем браузере';
    } else if (completed >= total) {
      els.menuProgress.innerHTML = `Все <b>${total}</b> пирамид разгаданы — вы великолепны!`;
    } else {
      els.menuProgress.innerHTML = `Пройдено <b>${completed}</b> из ${total} пирамид`;
    }
  }

  /* ========================================================================
     Переключение экранов
     ======================================================================== */

  function showScreen(name) {
    const isGame = name === 'game';
    els.screenMenu.hidden = isGame;
    els.screenGame.hidden = !isGame;
    document.body.classList.toggle('is-playing', isGame);
  }

  function goToMenu({ scrollToThemes = false } = {}) {
    stopActiveGame();
    state = null;
    window.cancelAnimationFrame(scoreAnimationId);
    closeModal({ restoreFocus: false });
    clearToasts();
    FX.clear();
    showScreen('menu');
    renderTopics();
    if (scrollToThemes) {
      window.requestAnimationFrame(() => {
        const target = els.themes.getBoundingClientRect().top + window.scrollY - 14;
        scrollToInstant(target);
      });
    } else {
      scrollToInstant(0);
    }
  }

  function isGameInProgress() {
    return Boolean(state && !state.finished && !els.screenGame.hidden);
  }

  function requestLeaveGame(trigger = null) {
    if (isGameInProgress()) {
      openLeaveConfirm(trigger || els.menuBtn);
    } else if (!els.screenGame.hidden) {
      goToMenu({ scrollToThemes: true });
    } else {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    }
  }

  /* ========================================================================
     Запуск игры и отрисовка поля
     ======================================================================== */

  function startGame(topicId) {
    const topic = getTopic(topicId);
    if (!topic) return;

    closeModal({ restoreFocus: false });
    stopActiveGame();
    FX.clear();
    clearToasts();
    window.cancelAnimationFrame(scoreAnimationId);

    const token = gameToken;
    state = createGameState(topicId, token);
    state.startedAt = Date.now();

    els.screenGame.style.setProperty('--accent', topic.accent);
    els.screenGame.style.setProperty('--accent-rgb', topic.accentRgb);
    els.gameIconUse.setAttribute('href', `#i-${topic.icon}`);
    els.gameKicker.textContent = topic.kicker;
    els.gameTitle.textContent = topic.title;
    els.timer.textContent = '00:00';
    els.timer.setAttribute('aria-label', 'Время игры');

    els.guessForm.reset();
    els.guessInput.value = '';
    els.guessInput.disabled = false;
    els.answerBtn.disabled = false;
    els.guessForm.classList.remove('has-error', 'has-success', 'is-shaking');
    setGuessMessage(HELP_DEFAULT, false);

    els.attempts.innerHTML = `<p class="attempts-empty">${ATTEMPTS_EMPTY}</p>`;
    els.attempts.scrollTop = 0;
    els.attemptsCard.classList.remove('has-items');
    els.wrongCount.textContent = '0';

    els.hintBanner.hidden = true;
    els.pyramid.classList.remove('is-hinting');
    els.pyramid.removeAttribute('data-hint-mode');
    els.clueCard.hidden = true;

    showScreen('game');
    scrollToInstant(0);

    renderBoard();
    renderClueCard();
    updateScoreDisplay(null, false);
    updateHeartsDisplay(-1, false);
    updateBoardProgress(false);
    updateHintUI();
    renderHeartsLabel();
    startTimer();
    playSound('start');

    if (window.matchMedia('(pointer: fine)').matches) {
      window.setTimeout(() => {
        if (state && state.token === token && !state.finished) {
          els.guessInput.focus({ preventScroll: true });
        }
      }, 280);
    }
  }

  const BOARD_ROWS = [[0], [1, 2], [3, 4, 5], [6, 7, 8, 9]];

  function renderBoard() {
    els.pyramid.innerHTML = BOARD_ROWS.map((indices, rowIndex) => (
      `<div class="pyr-row pyr-row--${rowIndex + 1}">${indices.map((index) => cellMarkup(state.answers[index])).join('')}</div>`
    )).join('');
    els.pyramid.classList.remove('is-hinting');
    els.pyramid.removeAttribute('data-hint-mode');
  }

  function maskWord(word) {
    const characters = Array.from(word);
    return characters.map((char, index) => {
      if (index === 0) return `<span class="mask__first">${escapeHtml(char)}</span>`;
      if (char === ' ') return ' ';
      if (char === '-' || char === '–' || char === '—') return '<span class="mask__sep">–</span>';
      return '<span class="mask__dot">•</span>';
    }).join('');
  }

  function cellAria(answer) {
    if (!answer) return '';
    if (answer.opened) {
      return `Место ${answer.rank}: ${answer.word}. Слово открыто.`;
    }
    const cost = pointsLabel(answer.rank);
    const parts = [`Место ${answer.rank}, слово не открыто.`];
    if (answer.letterHinted) {
      parts.push(`Первая буква: «${getFirstLetter(answer.word)}».`);
    }
    if (answer.associationHinted) {
      parts.push(`Подсказка-ассоциация: ${answer.clue}`);
    }
    parts.push(`Стоимость: ${cost}.`);
    return parts.join(' ');
  }

  function cellMarkup(answer) {
    const classes = ['pyr-cell'];
    if (answer.opened) {
      classes.push('is-open');
    } else {
      if (answer.letterHinted) classes.push('is-hinted');
      if (answer.associationHinted) classes.push('is-associated');
    }

    let content = '';
    if (answer.opened) {
      const sizeClass = wordSizeClass(answer.word);
      content = `<span class="cell__word${sizeClass ? ` ${sizeClass}` : ''}">${escapeHtml(wordForDisplay(answer.word))}</span>`;
    } else if (answer.letterHinted) {
      content = `<span class="cell__word cell__word--masked">${maskWord(answer.word)}</span>`;
    } else if (answer.associationHinted) {
      content = '<span class="cell__icon cell__assoc-icon" aria-hidden="true"><svg class="icon" focusable="false"><use href="#i-chat"></use></svg></span>';
    } else {
      content = `
        <span class="cell__icon cell__idle" aria-hidden="true"><svg class="icon" focusable="false"><use href="#i-snowflake"></use></svg></span>
        <span class="cell__icon cell__hint-ico cell__hint-ico--letter" aria-hidden="true"><svg class="icon" focusable="false"><use href="#i-lightbulb"></use></svg></span>
        <span class="cell__icon cell__hint-ico cell__hint-ico--assoc" aria-hidden="true"><svg class="icon" focusable="false"><use href="#i-chat"></use></svg></span>`;
    }

    return `
      <button
        type="button"
        class="${classes.join(' ')}"
        data-index="${answer.index}"
        style="--i:${answer.index}"
        disabled
        aria-label="${escapeHtml(cellAria(answer))}"
      >
        <span class="cell__rank" aria-hidden="true">${String(answer.rank).padStart(2, '0')}</span>
        <span class="cell__points" aria-hidden="true">+${answer.rank}</span>
        ${content}
      </button>`;
  }

  function syncCellInteractivity() {
    if (!state) return;
    const hinting = Boolean(state.hintMode && !state.finished);
    els.pyramid.classList.toggle('is-hinting', hinting);
    if (hinting) els.pyramid.dataset.hintMode = state.hintMode;
    else els.pyramid.removeAttribute('data-hint-mode');

    $$('.pyr-cell', els.pyramid).forEach((cell) => {
      const answer = state.answers[Number(cell.dataset.index)];
      if (!answer) return;
      const canHint = hinting && !answer.opened;
      cell.disabled = !canHint;
      let label = cellAria(answer);
      if (canHint) {
        label += state.hintMode === 'association'
          ? ' Нажмите, чтобы увидеть ассоциацию.'
          : ' Нажмите, чтобы открыть первую букву.';
      }
      cell.setAttribute('aria-label', label);
    });
  }

  function setBarWidth(element, percent, animate) {
    if (!animate) {
      element.style.transition = 'none';
      element.style.width = `${percent}%`;
      // Принудительно применяем ширину без анимации, затем возвращаем transition.
      void element.offsetWidth;
      element.style.transition = '';
    } else {
      element.style.width = `${percent}%`;
    }
  }

  function updateBoardProgress(animate = true) {
    if (!state) return;
    const percent = Math.round((state.openedCount / TOTAL_WORDS) * 100);
    els.openedCount.textContent = String(state.openedCount);
    els.progressPercent.textContent = `${percent}%`;
    setBarWidth(els.progressBar, percent, animate);
  }

  /* ========================================================================
     Очки, жизни и таймер
     ======================================================================== */

  function animateScore(from, to) {
    window.cancelAnimationFrame(scoreAnimationId);
    els.scoreValue.classList.remove('is-bumping');
    // Перезапуск CSS-анимации.
    void els.scoreValue.offsetWidth;
    els.scoreValue.classList.add('is-bumping');

    if (prefersReducedMotion()) {
      els.scoreValue.textContent = String(to);
      return;
    }

    const start = performance.now();
    const duration = 520;
    const step = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      els.scoreValue.textContent = String(Math.round(from + (to - from) * eased));
      if (progress < 1) {
        scoreAnimationId = window.requestAnimationFrame(step);
      } else {
        els.scoreValue.textContent = String(to);
      }
    };
    scoreAnimationId = window.requestAnimationFrame(step);
  }

  function updateScoreDisplay(previousScore = null, animate = true) {
    if (!state) return;
    const percent = (state.score / MAX_SCORE) * 100;
    setBarWidth(els.scoreBar, percent, animate && previousScore !== null);
    if (previousScore === null) {
      window.cancelAnimationFrame(scoreAnimationId);
      els.scoreValue.textContent = String(state.score);
      els.scoreValue.classList.remove('is-bumping');
    } else {
      animateScore(previousScore, state.score);
    }
  }

  function renderHeartsLabel() {
    if (!state) return;
    els.hearts.setAttribute('aria-label', `Осталось жизней: ${state.lives} из ${MAX_LIVES}`);
    els.livesNote.textContent = `Ошибок: ${state.mistakes} из ${MAX_LIVES}`;
  }

  function updateHeartsDisplay(brokenIndex = -1, animate = true) {
    if (!state) return;
    els.hearts.innerHTML = [0, 1, 2].map((index) => {
      const lost = index >= state.lives;
      const breaking = animate && index === brokenIndex;
      return `<span class="heart${lost ? ' is-lost' : ''}${breaking ? ' is-breaking' : ''}"><svg class="icon" aria-hidden="true" focusable="false"><use href="#i-heart"></use></svg></span>`;
    }).join('');
    renderHeartsLabel();
  }

  function updateTimerDisplay() {
    if (!state) return;
    const elapsed = state.finished ? state.endTime - state.startedAt : Date.now() - state.startedAt;
    els.timer.textContent = formatTime(elapsed);
  }

  function startTimer() {
    if (!state) return;
    if (state.timerId) window.clearInterval(state.timerId);
    updateTimerDisplay();
    state.timerId = window.setInterval(updateTimerDisplay, 250);
  }

  /* ========================================================================
     Поле ввода и обратная связь
     ======================================================================== */

  function setGuessMessage(text, isError) {
    els.guessHelp.textContent = text;
    els.guessHelp.classList.toggle('is-error', Boolean(isError));
  }

  function restartShake() {
    els.guessForm.classList.remove('is-shaking');
    void els.guessForm.offsetWidth;
    els.guessForm.classList.add('is-shaking');
    window.setTimeout(() => {
      if (els.guessForm.classList.contains('is-shaking')) {
        els.guessForm.classList.remove('is-shaking');
      }
    }, 480);
  }

  function showGuessError(message) {
    els.guessForm.classList.add('has-error');
    setGuessMessage(message, true);
    restartShake();
    els.guessInput.focus({ preventScroll: true });
    els.guessInput.select();
  }

  function clearGuessError() {
    els.guessForm.classList.remove('has-error', 'has-success');
    setGuessMessage(HELP_DEFAULT, false);
  }

  function addWrongChip(rawWord) {
    const empty = $('.attempts-empty', els.attempts);
    if (empty) empty.remove();

    const chip = document.createElement('span');
    chip.className = 'wrong-chip';
    chip.innerHTML = '<svg class="icon" aria-hidden="true" focusable="false"><use href="#i-close"></use></svg>';
    const text = document.createElement('span');
    text.textContent = rawWord;
    chip.appendChild(text);
    els.attempts.appendChild(chip);

    els.attemptsCard.classList.add('has-items');
    els.wrongCount.textContent = String(state.wrongList.length);
    els.attempts.scrollTop = els.attempts.scrollHeight;
  }

  function showScorePop(x, y, points) {
    const pop = document.createElement('span');
    pop.className = 'score-pop';
    pop.setAttribute('aria-hidden', 'true');
    pop.textContent = `+${points}`;
    pop.style.left = `${x}px`;
    pop.style.top = `${y}px`;
    document.body.appendChild(pop);
    const remove = () => pop.remove();
    pop.addEventListener('animationend', remove, { once: true });
    window.setTimeout(remove, 1500);
  }

  function burstFromCell(rect, rank) {
    if (!rect || !state) return;
    const topic = getTopic(state.topicId);
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const colors = ['#ffe3a6', '#f3c878', '#fff7e6', '#7be0c3', `rgb(${topic.accentRgb})`];
    FX.burst(x, y, { count: 22 + rank, colors, power: 1 });
    showScorePop(x, y, rank);
  }

  /* ========================================================================
     Ход игры: ответы, подсказка, завершение
     ======================================================================== */

  function openCell(index) {
    const answer = state.answers[index];
    if (!answer || answer.opened) return false;
    const previousScore = state.score;
    answer.opened = true;
    state.openedCount += 1;
    state.score += answer.rank;

    const oldCell = $(`.pyr-cell[data-index="${index}"]`, els.pyramid);
    const rect = oldCell ? oldCell.getBoundingClientRect() : null;
    if (oldCell) {
      oldCell.outerHTML = cellMarkup(answer);
    }

    syncCellInteractivity();
    updateScoreDisplay(previousScore, true);
    updateBoardProgress(true);
    renderClueCard();
    burstFromCell(rect, answer.rank);
    haptic('light');
    return true;
  }

  function handleGuess(rawValue) {
    if (!state || state.finished) return;

    const trimmed = String(rawValue || '').replace(/\s+/g, ' ').trim();
    if (!trimmed) {
      showGuessError('Введите слово — хотя бы одну букву.');
      return;
    }

    const normalized = normalize(trimmed);
    if (!normalized) {
      showGuessError('В слове должны быть буквы или цифры.');
      return;
    }

    clearGuessError();
    const match = findMatch(trimmed);

    if (match) {
      const answer = state.answers[match.index];
      if (answer.opened) {
        showToast('info', 'Слово уже открыто', `«${answer.word}» уже есть в пирамиде — попробуйте другое.`);
        announce(`«${answer.word}» уже открыто. Попробуйте другое слово.`);
        els.guessInput.select();
        return;
      }

      const hadLetterHint = answer.letterHinted;
      const hadAssociationHint = answer.associationHinted;
      openCell(match.index);
      els.guessInput.value = '';

      const title = `Верно! «${answer.word}» — ${answer.rank} место`;
      let details = `+${pointsLabel(answer.rank)} · открыто ${state.openedCount} из ${TOTAL_WORDS} слов`;
      if (match.distance > 0) details += ' · небольшая опечатка прощена';
      if (hadLetterHint || hadAssociationHint) details += ' · подсказка сработала';
      showToast('success', title, details, 3200);
      announce(`${title}. ${details}.`);
      playSound('correct', answer.rank);

      if (state.openedCount >= TOTAL_WORDS) {
        finishGame(true);
      } else {
        els.guessInput.focus({ preventScroll: true });
      }
      return;
    }

    // Неверный ответ, который уже встречался, не отнимает жизнь.
    if (state.wrongSet.has(normalized)) {
      showToast('info', 'Уже пробовали', `«${trimmed}» уже есть в списке неверных — жизнь не потеряна.`);
      announce(`«${trimmed}» уже пробовали. Жизнь не потеряна.`);
      els.guessInput.select();
      return;
    }

    state.wrongSet.add(normalized);
    state.wrongList.push(trimmed);
    state.mistakes += 1;
    state.lives = Math.max(0, state.lives - 1);
    addWrongChip(trimmed);
    updateHeartsDisplay(state.lives, true);
    els.guessForm.classList.add('has-error');
    restartShake();
    els.guessInput.value = '';
    playSound('wrong');
    haptic('warning');

    if (state.lives > 0) {
      const leftLabel = `${state.lives} ${plural(state.lives, ['жизнь', 'жизни', 'жизней'])}`;
      showToast('error', 'Такого слова нет в пирамиде', `«${trimmed}» не подходит. Минус одна жизнь · осталось ${leftLabel}.`, 3600);
      setGuessMessage(`«${trimmed}» не подходит. Потеряна одна жизнь — осталось ${leftLabel}.`, true);
      announce(`«${trimmed}» не подходит. Минус одна жизнь. Осталось ${leftLabel}.`);
      els.guessInput.focus({ preventScroll: true });
    } else {
      showToast('error', 'Такого слова нет в пирамиде', `«${trimmed}» не подходит. Это была третья ошибка.`, 3400);
      setGuessMessage('Три ошибки — жизни закончились. Посмотрим, что было спрятано в пирамиде.', true);
      announce(`«${trimmed}» не подходит. Это была третья ошибка.`);
      finishGame(false);
    }
  }

  function renderClueCard() {
    if (!state || state.associatedIndex === null || state.associatedIndex === undefined) {
      els.clueCard.hidden = true;
      return;
    }
    const answer = state.answers[state.associatedIndex];
    if (!answer || answer.opened) {
      els.clueCard.hidden = true;
      return;
    }
    els.clueCard.hidden = false;
    els.clueRank.textContent = String(answer.rank).padStart(2, '0');
    els.cluePoints.textContent = `+${answer.rank}`;
    els.clueText.textContent = answer.clue;
  }

  function useCheckBadge(badge) {
    badge.innerHTML = '<svg class="icon" aria-hidden="true" focusable="false"><use href="#i-check"></use></svg>';
  }

  function updateHintUI() {
    if (!state) return;
    const hasClosed = state.answers.some((answer) => !answer.opened);
    const activeMode = !state.finished && state.hintMode ? state.hintMode : null;

    // Подсказка «Первая буква»
    els.hintLetterBtn.classList.toggle('is-used', state.letterHintUsed);
    els.hintLetterBtn.classList.toggle('is-active', activeMode === 'letter');
    els.hintLetterBtn.disabled = state.finished || state.letterHintUsed || !hasClosed;
    if (state.letterHintUsed) {
      els.hintLetterTitle.textContent = 'Первая буква открыта';
      els.hintLetterSub.textContent = 'Подсказка использована';
      useCheckBadge(els.hintLetterBadge);
    } else if (activeMode === 'letter') {
      els.hintLetterTitle.textContent = 'Отменить подсказку';
      els.hintLetterSub.textContent = 'Выберите слово на пирамиде';
      els.hintLetterBadge.textContent = '1';
    } else {
      els.hintLetterTitle.textContent = 'Первая буква';
      els.hintLetterSub.textContent = 'Открыть первую букву любого слова';
      els.hintLetterBadge.textContent = '1';
    }

    // Подсказка «Ассоциация»
    els.hintAssocBtn.classList.toggle('is-used', state.associationHintUsed);
    els.hintAssocBtn.classList.toggle('is-active', activeMode === 'association');
    els.hintAssocBtn.disabled = state.finished || state.associationHintUsed || !hasClosed;
    if (state.associationHintUsed) {
      els.hintAssocTitle.textContent = 'Ассоциация открыта';
      els.hintAssocSub.textContent = 'Подсказка использована';
      useCheckBadge(els.hintAssocBadge);
    } else if (activeMode === 'association') {
      els.hintAssocTitle.textContent = 'Отменить подсказку';
      els.hintAssocSub.textContent = 'Выберите слово на пирамиде';
      els.hintAssocBadge.textContent = '1';
    } else {
      els.hintAssocTitle.textContent = 'Ассоциация';
      els.hintAssocSub.textContent = 'Показать описание выбранного слова';
      els.hintAssocBadge.textContent = '1';
    }
  }

  function updateHintBanner() {
    const mode = state && !state.finished ? state.hintMode : null;
    if (!mode) {
      els.hintBanner.hidden = true;
      return;
    }
    if (mode === 'letter') {
      els.hintBannerTitle.textContent = 'Режим «Первая буква».';
      els.hintBannerText.textContent = 'Нажмите на любое закрытое слово, чтобы открыть его первую букву.';
      els.hintBannerIcon.setAttribute('href', '#i-lightbulb');
    } else {
      els.hintBannerTitle.textContent = 'Режим «Ассоциация».';
      els.hintBannerText.textContent = 'Нажмите на любое закрытое слово, чтобы увидеть его описание.';
      els.hintBannerIcon.setAttribute('href', '#i-chat');
    }
    els.hintBanner.hidden = false;
  }

  function handleHintClick(type) {
    if (!state || state.finished) return;
    if (type !== 'letter' && type !== 'association') return;
    const isUsed = type === 'letter' ? state.letterHintUsed : state.associationHintUsed;
    if (isUsed) return;

    if (state.hintMode === type) {
      cancelHintMode();
      return;
    }

    const closed = state.answers.filter((answer) => !answer.opened);
    if (!closed.length) return;

    if (closed.length === 1) {
      applyHint(type, closed[0].index);
      return;
    }

    state.hintMode = type;
    syncCellInteractivity();
    updateHintUI();
    updateHintBanner();
    playSound('tap');
    const label = type === 'letter' ? '«Первая буква»' : '«Ассоциация»';
    announce(`Режим подсказки ${label}. Выберите закрытое слово на пирамиде.`);

    const firstCell = $('.pyr-cell:not(.is-open):not(:disabled)', els.pyramid);
    if (firstCell) firstCell.focus({ preventScroll: true });
  }

  function cancelHintMode({ restoreFocus = true } = {}) {
    if (!state || !state.hintMode) return;
    state.hintMode = null;
    syncCellInteractivity();
    updateHintUI();
    updateHintBanner();
    announce('Подсказка отменена.');
    if (restoreFocus && !els.guessInput.disabled) {
      els.guessInput.focus({ preventScroll: true });
    }
  }

  function applyHint(type, index) {
    if (!state || state.finished) return;
    if (type !== 'letter' && type !== 'association') return;
    const isUsed = type === 'letter' ? state.letterHintUsed : state.associationHintUsed;
    if (isUsed) return;

    const answer = state.answers[index];
    if (!answer || answer.opened) return;

    state.hintMode = null;
    if (type === 'letter') {
      state.letterHintUsed = true;
      answer.letterHinted = true;
    } else {
      state.associationHintUsed = true;
      answer.associationHinted = true;
      state.associatedIndex = index;
    }

    const oldCell = $(`.pyr-cell[data-index="${index}"]`, els.pyramid);
    const rect = oldCell ? oldCell.getBoundingClientRect() : null;
    if (oldCell) oldCell.outerHTML = cellMarkup(answer);

    syncCellInteractivity();
    updateHintUI();
    updateHintBanner();
    renderClueCard();

    if (rect) {
      const topic = getTopic(state.topicId);
      FX.burst(rect.left + rect.width / 2, rect.top + rect.height / 2, {
        count: 14,
        power: 0.65,
        colors: type === 'letter'
          ? ['#ffe3a6', '#7be0c3', '#fff7e6', `rgb(${topic.accentRgb})`]
          : ['#ffe3a6', '#fff7e6', `rgb(${topic.accentRgb})`]
      });
    }

    playSound('hint');
    haptic('light');
    if (type === 'letter') {
      const firstLetter = getFirstLetter(answer.word);
      showToast('hint', 'Первая буква открыта', `Слово на ${answer.rank} месте начинается на «${firstLetter}». Очки за него сохраняются в полном объёме.`, 4200);
      announce(`Подсказка «Первая буква». Слово на ${answer.rank} месте начинается на ${firstLetter}.`);
    } else {
      const rankLabel = String(answer.rank).padStart(2, '0');
      showToast('hint', `Ассоциация · слово №${rankLabel}`, answer.clue, 6000);
      announce(`Подсказка «Ассоциация». Слово на ${answer.rank} месте: ${answer.clue}`);
    }

    if (!els.guessInput.disabled && window.matchMedia('(pointer: fine)').matches) {
      els.guessInput.focus({ preventScroll: true });
    }
  }

  function computeStars() {
    let stars = 3;
    if (state.mistakes >= 1) stars -= 1;
    if (state.mistakes >= 2) stars -= 1;
    const hintsUsed = Number(state.letterHintUsed) + Number(state.associationHintUsed);
    if (hintsUsed > 0) stars -= hintsUsed;
    return Math.max(1, stars);
  }

  function finishGame(win) {
    if (!state || state.finished) return;

    state.finished = true;
    state.win = Boolean(win);
    state.hintMode = null;
    state.endTime = Date.now();
    if (state.timerId) {
      window.clearInterval(state.timerId);
      state.timerId = null;
    }
    updateTimerDisplay();

    els.guessInput.disabled = true;
    els.answerBtn.disabled = true;
    syncCellInteractivity();
    updateHintUI();
    updateHintBanner();

    const token = state.token;
    const elapsedMs = Math.max(0, state.endTime - state.startedAt);
    const record = getRecord(state.topicId);

    if (win) {
      const stars = computeStars();
      state.stars = stars;
      const updated = {
        completed: true,
        bestScore: Math.max(record.bestScore, state.score),
        bestStars: Math.max(record.bestStars, stars),
        bestTime: record.bestTime === null ? elapsedMs : Math.min(record.bestTime, elapsedMs),
        plays: record.plays + 1
      };
      storage.records[state.topicId] = updated;
      writeStore();
      renderTopics();
      playSound('win');
      haptic('success');
      FX.celebrate();
      window.setTimeout(() => {
        if (state && state.token === token) openResultModal(true);
      }, prefersReducedMotion() ? 220 : 1050);
    } else {
      const updated = {
        completed: record.completed,
        bestScore: Math.max(record.bestScore, state.score),
        bestStars: record.bestStars,
        bestTime: record.bestTime,
        plays: record.plays + 1
      };
      storage.records[state.topicId] = updated;
      writeStore();
      renderTopics();
      playSound('lose');
      haptic('error');
      window.setTimeout(() => {
        if (state && state.token === token) openResultModal(false);
      }, prefersReducedMotion() ? 180 : 950);
    }
  }

  /* ========================================================================
     Обработчики событий
     ======================================================================== */

  function bindEvents() {
    // Шапка
    els.brandBtn.addEventListener('click', () => requestLeaveGame(els.brandBtn));
    els.menuBtn.addEventListener('click', () => requestLeaveGame(els.menuBtn));
    els.rulesBtn.addEventListener('click', () => openRulesModal(els.rulesBtn));

    els.soundBtn.addEventListener('click', () => {
      storage.sound = !storage.sound;
      writeStore();
      updateSoundUI();
      if (storage.sound) {
        playSound('start');
      }
    });

    // Меню
    els.randomBtn.addEventListener('click', () => {
      const topic = TOPICS[Math.floor(Math.random() * TOPICS.length)];
      if (topic) startGame(topic.id);
    });

    els.topicsGrid.addEventListener('click', (event) => {
      const card = event.target.closest('[data-topic]');
      if (!card) return;
      startGame(card.dataset.topic);
    });

    // Ввод ответа
    els.guessForm.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!state || state.finished) return;
      handleGuess(els.guessInput.value);
    });

    els.guessInput.addEventListener('input', () => {
      if (els.guessForm.classList.contains('has-error')) {
        els.guessForm.classList.remove('has-error');
        setGuessMessage(HELP_DEFAULT, false);
      }
    });

    els.guessInput.addEventListener('focus', () => {
      if (state && state.hintMode) {
        cancelHintMode({ restoreFocus: false });
      }
    });

    // Клик по ступени в режиме подсказки
    els.pyramid.addEventListener('click', (event) => {
      const cell = event.target.closest('.pyr-cell');
      if (!cell || cell.disabled) return;
      if (!state || !state.hintMode || state.finished) return;
      applyHint(state.hintMode, Number(cell.dataset.index));
    });

    // Подсказки
    els.hintLetterBtn.addEventListener('click', () => handleHintClick('letter'));
    els.hintAssocBtn.addEventListener('click', () => handleHintClick('association'));

    // Модальные окна
    els.modalClose.addEventListener('click', () => closeModal());
    els.modalBackdrop.addEventListener('click', () => {
      if (modalState.dismissible) closeModal();
    });

    els.modalContent.addEventListener('click', (event) => {
      const button = event.target.closest('[data-action]');
      if (!button) return;
      const action = button.dataset.action;

      if (action === 'close' || action === 'resume') {
        closeModal();
      } else if (action === 'confirm-leave') {
        goToMenu({ scrollToThemes: true });
      } else if (action === 'replay') {
        const topicId = state ? state.topicId : null;
        if (topicId) startGame(topicId);
      } else if (action === 'share') {
        shareResult();
      } else if (action === 'topics') {
        goToMenu({ scrollToThemes: true });
      }
    });

    // Клавиатура: Escape и удержание фокуса в модальном окне
    document.addEventListener('keydown', (event) => {
      const modalOpen = els.modal.classList.contains('is-open');

      if (modalOpen) {
        if (event.key === 'Escape' && modalState.dismissible) {
          event.preventDefault();
          closeModal();
          return;
        }
        if (event.key === 'Tab') {
          const focusable = getModalFocusable();
          if (!focusable.length) {
            event.preventDefault();
            els.modalDialog.focus();
            return;
          }
          const first = focusable[0];
          const last = focusable[focusable.length - 1];
          const active = document.activeElement;
          const inside = els.modalDialog.contains(active);

          if (event.shiftKey) {
            if (!inside || active === first || active === els.modalDialog) {
              event.preventDefault();
              last.focus();
            }
          } else if (!inside || active === last) {
            event.preventDefault();
            first.focus();
          }
        }
        return;
      }

      if (event.key === 'Escape' && state && state.hintMode && !state.finished) {
        event.preventDefault();
        cancelHintMode();
      }
    });
  }

  /* ========================================================================
     Системная кнопка «Назад» на Android
     ======================================================================== */

  function handleNativeBack() {
    if (els.modal.classList.contains('is-open')) {
      if (modalState.dismissible) closeModal();
      return true;
    }
    if (state && state.hintMode && !state.finished) {
      cancelHintMode();
      return true;
    }
    if (!els.screenGame.hidden) {
      if (isGameInProgress()) {
        openLeaveConfirm(els.menuBtn);
      } else {
        goToMenu({ scrollToThemes: true });
      }
      return true;
    }
    if (window.scrollY > 24) {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
      return true;
    }
    return false;
  }

  /* ========================================================================
     Инициализация
     ======================================================================== */

  function init() {
    cacheElements();
    readStore();
    FX.init();
    initSnow();
    bindEvents();
    updateSoundUI();
    renderTopics();
    showScreen('menu');
    window.PyramidHandleBack = handleNativeBack;
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();
