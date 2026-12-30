// Anonymous contributions: keep each recommendation together with its original meme.
const team = {
  pick01: {
    link: 'https://vkvideo.ru/video-231922509_456239102', platform: 'VK Видео', embed: 'https://vkvideo.ru/video_ext.php?oid=-231922509&id=456239102&hd=2', embedKind: 'video',
    recommendation: 'Сегодня выйдите на улицу, покрутитесь вокруг себя 4 раза, ОБЯЗАТЕЛЬНО ПРОТИВ ЧАСОВОЙ СТРЕЛКИ (это важно), затем нужно дважды вслух сказать: «У меня джип в Москве, но я сделаю тебя здесь». А потом осмотреться по сторонам и найти желтый снег. Если такого не будет, то не повезло — попытайте удачу в следующем году. Но если все же нашли, это большая удача! Это лимонный снег, достаточно редкий!\nНужно шепотом проговорить прямо в снег: «Снег мой желтенький скажи, да всю правду доложи, нейросети нас заменят? Или просто полежи». И если снег тут же не растаял от вашего кринжа — это успех! Нейросети не заменят вас в следующем году, можете работать спокойно дальше.',
  },
  pick02: {
    link: 'https://youtu.be/U9FLBUllkFA', platform: 'YouTube', embed: 'https://www.youtube-nocookie.com/embed/U9FLBUllkFA?playsinline=1&rel=0', embedKind: 'video',
    recommendation: 'Днём посмотреть «Гринча» 2000 года, поедая мандарины в зелёных пушистых носках и злобно хихикая (как сам Гринч). Вечером пойти на каток (обязательно в Парк Горького, если ты в Москве), с собой можно прихватить вкусный чай. После катка холодным и голодным отправиться в кафешку с новогодним вайбом.',
  },
  pick03: {
    recommendation: 'Научиться свистеть по гайду из ТикТока.',
  },
  pick04: {
    images: ['meme-04.webp'],
    recommendation: 'Сварить глинтвейн и пойти кататься на коньках.',
  },
  pick05: {
    link: 'https://youtu.be/YWiCx7F3S-E', platform: 'YouTube', embed: 'https://www.youtube-nocookie.com/embed/YWiCx7F3S-E?playsinline=1&rel=0', embedKind: 'video',
    recommendation: 'Посмотрите классный, вдохновляющий фильм с Киану Ривзом Good Fortune и/или сделайте доброе дело, например, задонатьте в приют для животных.',
    resources: [{label:'Фильм Good Fortune',url:'https://www.kinopoisk.ru/film/5515508/'},{label:'Как помочь приюту',url:'https://krasnodog.ru/kak-nam-pomoch.html'}],
  },
  pick06: {
    images: ['meme-06.webp'],
    recommendation: 'Ловить снежный зимний вайб: падать в снег, кататься на коньках или плюшках.',
  },
  pick07: {
    images: ['meme-08.webp'],
    recommendation: 'Поставьте реальность на паузу и отправьтесь в Средиземье. Устройте себе идеальный марафон по вселенной «Хоббита» и «Властелина колец» — с пледом, вкусной едой, как любят в Шире, и лучшими приключениями в истории кино.',
  },
  pick08: {
    link: 'https://www.youtube.com/shorts/Hup3koajm_w', platform: 'YouTube Shorts', embed: 'https://www.youtube-nocookie.com/embed/Hup3koajm_w?playsinline=1&rel=0', embedKind: 'short',
    recommendation: 'Я бы предложил оторваться от компьютера и сходить на улицу в снежную погоду, слепить очень крутого снеговичка и, конечно же, оставить себе на память смешную фотокарточку :D',
  },
  pick09: {
    link: 'https://ru.pinterest.com/pin/634092822575108557/', platform: 'Pinterest', embed: 'https://assets.pinterest.com/ext/embed.html?id=634092822575108557', embedKind: 'pin',
    recommendation: 'Обними важного для себя человека и скажи ему что-нибудь приятное.',
  },
  pick10: {
    quote: '«Давай возьмём чё-нить культурное».\n«Смотря какой fabric, смотря сколько details».',
    recommendation: 'Покатайтесь на коньках.',
  },
  pick11: {
    images: ['meme-10.webp'],
    recommendation: 'Отказаться от приглашения к кому-нибудь в гости (если, конечно, не супер хочется) и провести время дома, играя в браузерные игры.',
  },
  pick12: {
    images: ['meme-03.webp'],
    recommendation: 'Сгонять на скалолазание в костюме Деда Мороза вместо горнолыжки.',
  },
  pick13: {
    images: ['meme-07.webp'],
    recommendation: 'Обязательно сходить на массаж и снять стресс после 4 квартала.\nСмотреть целый день мультики из детства и есть мандарины.\nКупить себе сладкий подарок.',
  },
  pick14: {
    images: ['meme-05.webp'],
    recommendation: 'Задание: один день наблюдать за тем, что тебя окружает, и собрать небольшую коллекцию фотографий (на выбор или все):\n• Самый уютный момент.\n• То, что заставило тебя улыбнуться.\n• Фотография, которую невозможно объяснить без предыстории.\n• Момент, в котором хотелось бы остаться.',
  },
  pick15: {
    images: ['meme-11.webp'],
    recommendation: 'Пошёл к реке. Налейте чай в термос, дойдите до набережной и десять минут просто смотрите на воду. Никаких задач «заодно». Если мир всё ещё не стал абсолютно понятен, налейте ещё чаю.',
  },
  pick16: {
    images: ['meme-12.webp'],
    recommendation: 'На новогодние каникулы — проведите выходные активно, в поездках, встречайтесь с родными, друзьями, поработать ещё успеете 😆',
  },
  pick17: {
    images: ['meme-09.webp'],
    recommendation: 'Приготовьте шарлотку и позовите друзей в гости.',
  },
  pick18: {
    images: ['meme-01.webp', 'meme-02.webp'],
    recommendation: 'Рекомендую посмотреть сериал «Аутсорс» (русский) и заказать пиццу или роллы.',
  },
};

// Dec 31, Jan 1–11. The date art and all existing videos remain unchanged.
const teamSchedule = [
  ['pick01'],
  ['pick18'],
  ['pick11','pick15'],
  ['pick13','pick02'],
  ['pick09','pick16'],
  ['pick14','pick03'],
  ['pick07'],
  ['pick05'],
  ['pick08','pick06'],
  ['pick04','pick10'],
  ['pick12'],
  ['pick17'],
];
