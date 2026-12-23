export type PriceVariant = 'board' | 'tablo' | 'menu';
export type GeoVariant = 'board' | 'map' | 'grid';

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

/** URL страницы-варианта демо: /, /ceny-a/, /geo-a/, /ceny-b-geo-b/ и т. д. */
export function variantHref(price: PriceVariant, geo: GeoVariant): string {
  const parts: string[] = [];
  if (price === 'tablo') parts.push('ceny-a');
  if (price === 'menu') parts.push('ceny-b');
  if (geo === 'map') parts.push('geo-a');
  if (geo === 'grid') parts.push('geo-b');
  return parts.length ? `/${parts.join('-')}/` : '/';
}

export const VARIANTS: { price: PriceVariant; geo: GeoVariant }[] = [
  { price: 'tablo', geo: 'board' },
  { price: 'menu', geo: 'board' },
  { price: 'board', geo: 'map' },
  { price: 'board', geo: 'grid' },
  { price: 'tablo', geo: 'map' },
  { price: 'tablo', geo: 'grid' },
  { price: 'menu', geo: 'map' },
  { price: 'menu', geo: 'grid' },
];
