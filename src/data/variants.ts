export type PriceVariant = 'board' | 'tablo' | 'menu';
export type GeoVariant = 'board' | 'map' | 'grid';
export type FaqVariant = 'board' | 'help' | 'grid';
export type GuaranteeVariant = 'board' | 'orbit' | 'ticket';

export const GUARANTEE_OPTIONS: { key: GuaranteeVariant; label: string; href: string }[] = [
  { key: 'board', label: 'Как сейчас', href: '/' },
  { key: 'orbit', label: 'Пульт', href: '/gar-a/' },
  { key: 'ticket', label: 'Талон', href: '/gar-b/' },
];

export const PRICE_OPTIONS: { key: PriceVariant; label: string }[] = [
  { key: 'board', label: 'Как сейчас' },
  { key: 'tablo', label: 'Табло' },
  { key: 'menu', label: 'Прайс-меню' },
];

export const GEO_OPTIONS: { key: GeoVariant; label: string }[] = [
  { key: 'board', label: 'Как сейчас' },
  { key: 'map', label: 'Карта' },
  { key: 'grid', label: 'Сетка' },
];

export const FAQ_OPTIONS: { key: FaqVariant; label: string }[] = [
  { key: 'board', label: 'Как сейчас' },
  { key: 'help', label: 'Справочная' },
  { key: 'grid', label: 'Сетка' },
];

/** URL страницы-варианта демо: /, /ceny-a/, /geo-a/, /faq-b/, /ceny-b-geo-a-faq-b/ и т. д. */
export function variantHref(price: PriceVariant, geo: GeoVariant, faq: FaqVariant): string {
  const parts: string[] = [];
  if (price === 'tablo') parts.push('ceny-a');
  if (price === 'menu') parts.push('ceny-b');
  if (geo === 'map') parts.push('geo-a');
  if (geo === 'grid') parts.push('geo-b');
  if (faq === 'help') parts.push('faq-a');
  if (faq === 'grid') parts.push('faq-b');
  return parts.length ? `/${parts.join('-')}/` : '/';
}

const PRICES: PriceVariant[] = ['board', 'tablo', 'menu'];
const GEOS: GeoVariant[] = ['board', 'map', 'grid'];
const FAQS: FaqVariant[] = ['board', 'help', 'grid'];

/** Все сочетания, кроме базового (board, board, board) — он живёт на главной `/`. */
export const VARIANTS: { price: PriceVariant; geo: GeoVariant; faq: FaqVariant }[] = [];
for (const price of PRICES) {
  for (const geo of GEOS) {
    for (const faq of FAQS) {
      if (price === 'board' && geo === 'board' && faq === 'board') continue;
      VARIANTS.push({ price, geo, faq });
    }
  }
}
