export const contacts = {
  phone: '+79679705350',
  phoneLabel: '+7 967 970 53 50',
  phoneCity: '+74832505350',
  phoneCityLabel: '+7 (4832) 50-53-50',
  email: 'Ivan-Ivan.32.32@yandex.ru',
  max: 'https://max.ru/u/f9LHodD0cOJLqi8YATUdJsttbIq6X_hjrZPce-bp-dQNo2WVHHsdSmMKZJQ',
  vk: 'https://vk.ru/evakyator032',
  yandexOrg: 'https://yandex.ru/maps/org/177661489059/',
  yandexReviews: 'https://yandex.ru/maps/org/177661489059/reviews/',
  yandexAddReview: 'https://yandex.ru/maps/org/177661489059/reviews/?add-review',
  yandexWidget: 'https://yandex.ru/maps-reviews-widget/177661489059?comments',
};

export const nav = [
  { href: '/uslugi/', label: 'Услуги' },
  { href: '/ceny/', label: 'Цены' },
  { href: '/evakuator/', label: 'Районы и города' },
  { href: '/o-kompanii/', label: 'О компании' },
  { href: '/otzyvy/', label: 'Отзывы' },
  { href: '/kontakty/', label: 'Контакты' },
  { href: '/blog/', label: 'Блог' },
];

export const heroFacts = [
  'Подача 15–20 минут',
  'Фиксированная цена',
  'До 3,5 тонн',
  'Опыт 3 года',
];

export const prices = [
  {
    name: 'Седан, хэтчбек, универсал',
    value: 'от 3 000 ₽',
    note: 'Погрузка на платформу без повреждений кузова',
  },
  {
    name: 'Кроссовер, пикап, внедорожник',
    value: 'от 4 000 ₽',
    note: 'Полноприводные авто и АКПП — только полная погрузка',
  },
  {
    name: 'Грузовые и микроавтобусы',
    value: 'от 5 000 ₽',
    note: 'Фургоны, микроавтобусы, техника до 3,5 тонн',
  },
  {
    name: 'Мотоциклы и квадроциклы',
    value: 'от 3 000 ₽',
    note: 'Специальные крепления и подкатные тележки',
  },
];

export const priceExtras = [
  { name: 'Извлечение из кювета', value: 'от 5 000 ₽' },
  { name: 'Заблокированное колесо или рулевое', value: 'от 1 000 ₽/шт' },
  { name: 'Подкатные тележки', value: '1 000 ₽/шт' },
  { name: 'Простой', value: '2 000 ₽/час' },
  { name: 'Межгород', href: '/uslugi/mezhgorod/', value: 'от 80 ₽/км' },
];

export interface ServiceTile {
  href: string;
  title: string;
  text: string;
  alt: string;
  img: string;
  opt: string;
  sizes: string;
}

export const services: ServiceTile[] = [
  {
    href: '/uslugi/evakuator-posle-dtp/',
    title: 'Эвакуация автомобиля с места ДТП',
    text: 'Если машина повреждена и не может ехать своим ходом, лебёдка помогает аккуратно затянуть её на платформу эвакуатора.',
    alt: 'Эвакуация автомобиля с места ДТП',
    img: '/images/uslugi/usluga-01.jpg',
    opt: '/images/uslugi/opt/usluga-01',
    sizes: '(max-width: 700px) calc(100vw - 32px), (max-width: 960px) calc(50vw - 28px), 390px',
  },
  {
    href: '/uslugi/izvlechenie-iz-kyuveta/',
    title: 'Вытягивание авто из кювета, канавы или сугроба',
    text: 'Это одна из самых частых задач для лебёдки: трос цепляют за проушину, и машину плавно вытягивают, чтобы потом погрузить.',
    alt: 'Вытягивание авто из кювета, канавы или сугроба',
    img: '/images/uslugi/evakuaciya-iz-kyuveta.jpg',
    opt: '/images/uslugi/opt/evakuaciya-iz-kyuveta',
    sizes: '(max-width: 700px) calc(100vw - 32px), (max-width: 960px) calc(50vw - 28px), 390px',
  },
  {
    href: '/uslugi/s-blokirovannymi-kolesami/',
    title: 'Погрузка авто с заблокированными колёсами',
    text: 'Когда одно или несколько колёс заклинило (например, из-за поломки тормозов или трансмиссии), заехать на платформу своим ходом невозможно — тут выручает лебёдка.',
    alt: 'Погрузка авто с заблокированными колёсами',
    img: '/images/fc720710-94bd-4570-b88e-178e8a658ded-743232.jpg',
    opt: '/images/opt/fc720710-94bd-4570-b88e-178e8a658ded-743232',
    sizes: '(max-width: 700px) calc(100vw - 32px), (max-width: 960px) calc(50vw - 28px), 390px',
  },
  {
    href: '/uslugi/s-nerabochej-transmissiej/',
    title: 'Транспортировка авто с неисправной трансмиссией или рулевым управлением',
    text: 'Если руль не крутится или коробка передач не переключается, самостоятельное движение опасно, а лебёдка позволяет безопасно погрузить машину.',
    alt: 'Транспортировка авто с неисправной трансмиссией или рулевым управлением',
    img: '/images/uslugi/usluga-04.jpg',
    opt: '/images/uslugi/opt/usluga-04',
    sizes: '(max-width: 700px) calc(100vw - 32px), (max-width: 960px) calc(50vw - 28px), 390px',
  },
  {
    href: '/uslugi/nizkij-klirens/',
    title: 'Эвакуация авто с низким клиренсом',
    text: 'У спорткаров и некоторых легковых машин дорожный просвет очень мал: заехать по аппарелям они не могут, а лебёдка с тросом позволяет затянуть авто без повреждений днища.',
    alt: 'Эвакуация авто с низким клиренсом',
    img: '/images/uslugi/usluga-05.jpg',
    opt: '/images/uslugi/opt/usluga-05',
    sizes: '(max-width: 700px) calc(100vw - 32px), (max-width: 960px) calc(50vw - 28px), 390px',
  },
  {
    href: '/uslugi/s-bordyura-yamy/',
    title: 'Эвакуатор с бордюра в Брянске',
    text: 'Снимаем машину с бордюра, из ямы или с «брюха» лебёдкой — аккуратно и без повреждений. Круглосуточно.',
    alt: 'Эвакуатор с бордюра в Брянске',
    img: '/images/uslugi/usluga-06.jpg',
    opt: '/images/uslugi/opt/usluga-06',
    sizes: '(max-width: 700px) calc(100vw - 32px), (max-width: 960px) calc(50vw - 28px), 390px',
  },
];

export const techItems = [
  { href: '/uslugi/evakuator-s-lebedkoj/', title: 'Эвакуация легковых авто', img: '/images/tehnika/avto.webp' },
  { href: '/uslugi/mototehnika/', title: 'Эвакуатор для мотоцикла в Брянске', img: '/images/tehnika/1-523424.webp' },
  { href: '/uslugi/spetstehnika-3-5t/', title: 'Эвакуация небольшой спецтехники до 3,5 тонн', img: '/images/tehnika/1-555343.webp' },
  { href: '/uslugi/selhoztehnika/', title: 'Эвакуация сельхозтехники', img: '/images/tehnika/1-562020.webp' },
  { href: '/uslugi/gruzy-do-3-5t/', title: 'Эвакуация грузов', img: '/images/tehnika/1-571406.webp' },
];

export const features = [
  { title: 'Круглосуточно', text: 'Принимаем заявки 24/7, без выходных и праздников.', icon: 'time-twenty-four' },
  { title: 'Фиксированная цена', text: 'Называем стоимость до выезда. Без доплат на месте.', icon: 'tags' },
  { title: 'Погрузка лебёдкой', text: 'Аккуратно затягиваем авто на платформу, без повреждений.', icon: 'truck-tow' },
  { title: 'Быстрая подача', text: '15–20 минут в пределах города, по области — от 40 минут.', icon: 'speedometer-arrow' },
];

export const districts = [
  { href: '/evakuator/bryansk-bezhickij-rajon/', label: 'Эвакуатор в Бежицком районе Брянска' },
  { href: '/evakuator/bryansk-sovetskij-rajon/', label: 'Эвакуатор в Советском районе Брянска' },
  { href: '/evakuator/bryansk-fokinskij-rajon/', label: 'Эвакуатор в Фокинском районе Брянска' },
  { href: '/evakuator/bryansk-volodarskij-rajon/', label: 'Эвакуатор в Володарском районе Брянска' },
];

export const cities = [
  { href: '/evakuator/klintsy/', label: 'Эвакуатор в Клинцах' },
  { href: '/evakuator/dyatkovo/', label: 'Эвакуатор в Дятьково' },
  { href: '/evakuator/novozybkov/', label: 'Эвакуатор в Новозыбкове' },
  { href: '/evakuator/karachev/', label: 'Эвакуатор в Карачеве' },
  { href: '/evakuator/zhukovka/', label: 'Эвакуатор в Жуковке' },
  { href: '/evakuator/unecha/', label: 'Эвакуатор в Унече' },
  { href: '/evakuator/trubchevsk/', label: 'Эвакуатор в Трубчевске' },
  { href: '/evakuator/pochep/', label: 'Эвакуатор в Почепе' },
  { href: '/evakuator/starodub/', label: 'Эвакуатор в Стародубе' },
  { href: '/evakuator/sevsk/', label: 'Эвакуатор в Севске' },
  { href: '/evakuator/vygonichi/', label: 'Эвакуатор в Выгоничах' },
  { href: '/evakuator/zhiryatino/', label: 'Эвакуатор в Жирятино' },
];

export const complexList = [
  'Аккуратная погрузка без повреждений кузова и днища',
  'Дополнительные ремни и противооткатные упоры',
  'Доставка в сервис, на стоянку или по адресу владельца',
];

export const workGallery = [
  {
    src: '/images/rabota/rabota-01.jpg',
    opt: '/images/rabota/opt/rabota-01',
    alt: 'Работа — эвакуация любой сложности, фото 1',
    w: 1195,
    h: 896,
    eager: true,
  },
  {
    src: '/images/uslugi/mototehnika.jpg',
    opt: '/images/uslugi/opt/mototehnika',
    alt: 'Работа — эвакуация любой сложности, фото 2',
    w: 1195,
    h: 896,
    eager: false,
  },
  {
    src: '/images/rabota/rabota-03.jpg',
    opt: '/images/rabota/opt/rabota-03',
    alt: 'Работа — эвакуация любой сложности, фото 3',
    w: 1280,
    h: 960,
    eager: false,
  },
  {
    src: '/images/rabota/rabota-04.jpg',
    opt: '/images/rabota/opt/rabota-04',
    alt: 'Работа — эвакуация любой сложности, фото 4',
    w: 1280,
    h: 960,
    eager: false,
  },
  {
    src: '/images/rabota/rabota-05.jpg',
    opt: '/images/rabota/opt/rabota-05',
    alt: 'Работа — эвакуация любой сложности, фото 5',
    w: 1200,
    h: 900,
    eager: false,
  },
];

export const steps = [
  { n: '01', title: 'Звонок', text: 'Сообщите адрес, марку авто и что случилось.' },
  { n: '02', title: 'Цена и время', text: 'Диспетчер называет стоимость и время подачи.' },
  { n: '03', title: 'Выезд', text: 'Ближайший свободный эвакуатор выезжает к вам.' },
  { n: '04', title: 'Погрузка и доставка', text: 'Водитель сам грузит и доставляет авто по адресу.' },
];

export const faq = [
  {
    q: 'Сколько стоит вызвать эвакуатор в Брянске?',
    a: 'Легковой автомобиль по городу — от 3 000 ₽, кроссовер и внедорожник — от 4 000 ₽, микроавтобусы и техника до 3,5 тонн — от 5 000 ₽. Точную стоимость диспетчер называет до выезда и фиксирует её.',
  },
  {
    q: 'Как быстро приедет эвакуатор?',
    a: 'В пределах Брянска подача занимает 15–20 минут, по Брянской области — от 40 минут. Точное время зависит от адреса и расположения ближайшей свободной машины.',
  },
  {
    q: 'Вы работаете ночью и в праздники?',
    a: 'Да, приём заявок круглосуточный, без выходных и праздников. Ночные выезды выполняются по тем же тарифам.',
  },
  {
    q: 'Можно ли перевезти автомобиль в другой город?',
    a: 'Да. Выполняем межгородские перевозки по Брянской области и другим регионам. Стоимость — от 80 ₽ за километр, рассчитывается индивидуально.',
  },
  {
    q: 'Эвакуируете ли машины с АКПП и полным приводом?',
    a: 'Да, но только методом полной погрузки на платформу. Буксировка таких автомобилей на тросе запрещена производителем и приводит к поломке трансмиссии.',
  },
];

export const calcTypes = [
  { value: '3000', label: 'Легковой (седан, хэтчбек, универсал)' },
  { value: '4000', label: 'Кроссовер, пикап, внедорожник' },
  { value: '5000', label: 'Микроавтобус, фургон, до 3,5 т' },
  { value: '3000', label: 'Мотоцикл, квадроцикл' },
];

export const reviews = [
  {
    name: 'Владимир Р.',
    initials: 'ВР',
    date: '2026-11-16',
    dateLabel: '16 ноября',
    text: 'Пробил два колеса на трассе а 240 в районе Добрыни Брянской области, вызвал эвакуатор в 01:30 ночи, приехали помогли. Очень благодарен.',
  },
  {
    name: 'Лариса Донских',
    initials: 'ЛД',
    date: '2026-11-16',
    dateLabel: '16 ноября',
    text: 'Очень хороший сервис. Быстро, качественно, не дорого. Большое спасибо. Рекомендую! 👍',
  },
  {
    name: 'Павел Павлов',
    initials: 'ПП',
    date: '2026-11-16',
    dateLabel: '16 ноября',
    text: 'Позвонил в компанию эвакуатор 24/7, все оперативно. Приехали в течении 20 минут. Однозначно реклмендую.',
  },
  {
    name: 'Николай Я',
    initials: 'НЯ',
    date: '2026-11-16',
    dateLabel: '16 ноября',
    text: 'Быстро, аккуратно, все чётко.',
  },
  {
    name: 'Виталик',
    initials: 'В',
    date: '2026-11-16',
    dateLabel: '16 ноября',
    text: 'Воспользовался услугой! Быстро и удобно. Всем советую.',
  },
];

export const footerServices = [
  { href: '/uslugi/evakuator-s-lebedkoj/', label: 'Эвакуатор с лебёдкой' },
  { href: '/uslugi/evakuator-posle-dtp/', label: 'Эвакуация после ДТП' },
  { href: '/uslugi/izvlechenie-iz-kyuveta/', label: 'Извлечение из кювета, канавы, сугроба' },
  { href: '/uslugi/s-blokirovannymi-kolesami/', label: 'Эвакуация с заблокированными колёсами' },
  { href: '/uslugi/s-nerabochej-transmissiej/', label: 'Авто с неисправной трансмиссией или рулевым' },
  { href: '/uslugi/nizkij-klirens/', label: 'Эвакуация авто с низким клиренсом' },
  { href: '/uslugi/s-bordyura-yamy/', label: 'Эвакуатор с бордюра и из ямы' },
  { href: '/uslugi/mototehnika/', label: 'Эвакуатор для мотоцикла и квадроцикла' },
  { href: '/uslugi/spetstehnika-3-5t/', label: 'Эвакуация спецтехники до 3,5 тонн' },
  { href: '/uslugi/selhoztehnika/', label: 'Эвакуация сельхозтехники' },
  { href: '/uslugi/gruzy-do-3-5t/', label: 'Грузовой эвакуатор до 3,5 т' },
  { href: '/uslugi/mezhgorod/', label: 'Межгород: область и другие регионы' },
  { href: '/uslugi/evakuaciya-s-parkinga/', label: 'Эвакуация с парковки и штрафстоянки' },
  { href: '/uslugi/evakuator-vnedorozhnik/', label: 'Эвакуатор для внедорожника' },
];
