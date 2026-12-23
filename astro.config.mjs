import { defineConfig } from 'astro/config';

// Демо на GitHub Pages живёт в подкаталоге: SITE_URL=https://<user>.github.io, SITE_BASE=/evakuator32-br-demo
// На боевом домене: SITE_URL=https://evakuator32-br.ru, SITE_BASE=/ (или не задавать).
export default defineConfig({
  site: process.env.SITE_URL || 'https://ludmilakulesova158-hue.github.io',
  base: process.env.SITE_BASE || '/',
  trailingSlash: 'always',
  compressHTML: true,
  build: { inlineStylesheets: 'always' },
});
