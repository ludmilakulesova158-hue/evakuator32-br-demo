// Адреса страницы считаются из SITE_URL и SITE_BASE, чтобы один и тот же код
// работал и в демо на GitHub Pages (подкаталог), и на боевом домене (корень).
const rawSite = (import.meta.env.SITE || 'https://ludmilakulesova158-hue.github.io').replace(/\/+$/, '');
const base = import.meta.env.BASE_URL || '/';
const baseClean = base === '/' ? '/' : `/${base.replace(/^\/+|\/+$/g, '')}/`;

/** Демо-режим: noindex, robots.txt с запретом, без Метрики и sitemap-ссылок. */
export const DEMO = import.meta.env.PUBLIC_DEMO !== 'false';

/** URL главной страницы с завершающим слешем. */
export const pageUrl = `${rawSite}${baseClean}`;

/** База для JSON-LD (без завершающего слеша) — как https://evakuator32-br.ru. */
export const schemaBase = rawSite + (baseClean === '/' ? '' : baseClean.replace(/\/$/, ''));

/** Абсолютный URL ассета с учётом подкаталога. */
export const absAsset = (path: string) => `${rawSite}${baseClean}${path.replace(/^\//, '')}`;

export const siteMeta = {
  name: 'Эвакуатор в Брянске 24/7',
  title: 'Эвакуатор в Брянске и области — вызов круглосуточно',
  description:
    'Вызвать эвакуатор в Брянске и области круглосуточно: подача 15–20 минут, платформа с лебёдкой, фиксированная цена до выезда. Авто, мото, техника до 3,5 т.',
  ogAlt: 'Эвакуатор в Брянске и области — вызов круглосуточно',
  author: 'Родина Кристина',
  themeColor: '#14171a',
};
