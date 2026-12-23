// Пост-обработка dist для GitHub Pages project site (подкаталог).
// Astro префиксует свои ассеты, но не ссылки, написанные вручную в шаблонах
// (href="/uslugi/", src="/images/..."). Этот скрипт добавляет им base.
//
// Запуск: SITE_BASE=/evakuator32-br-demo node scripts/fix-base.mjs
import { readdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join, resolve } from 'node:path';

const ROOT = resolve(import.meta.dirname, '..');
const DIST = join(ROOT, 'dist');
const BASE = (process.env.SITE_BASE || '').replace(/\/+$/, '');

if (!BASE) {
  console.log('[fix-base] SITE_BASE не задан — правки не нужны');
  process.exit(0);
}
if (!existsSync(DIST)) {
  console.error('[fix-base] нет папки dist — сначала npm run build');
  process.exit(1);
}

const baseName = BASE.replace(/^\//, '');
const htmlFiles = [];
(function walk(d) {
  for (const e of readdirSync(d, { withFileTypes: true })) {
    const p = join(d, e.name);
    if (e.isDirectory()) walk(p);
    else if (e.name.endsWith('.html')) htmlFiles.push(p);
  }
})(DIST);

// href="/...", src="/..." — но не те, что уже начинаются с base и не "//"
const re = new RegExp(`(href|src)="\\/(?!${baseName}\\/|\\/)`, 'g');
const reSrcset = /srcset="([^"]+)"/g;
let changed = 0;
for (const f of htmlFiles) {
  const before = readFileSync(f, 'utf-8');
  let after = before.replace(re, `$1="${BASE}/`);
  after = after.replace(reSrcset, (m, value) => {
    const parts = value.split(',').map((part) => {
      const t = part.trim();
      if (t.startsWith('/') && !t.startsWith('//') && !t.startsWith(`${baseName}/`)) return BASE + t;
      return t;
    });
    return `srcset="${parts.join(', ')}"`;
  });
  if (after !== before) {
    writeFileSync(f, after, 'utf-8');
    changed++;
  }
}
console.log(`[fix-base] base=${BASE}: обработано ${htmlFiles.length} HTML, изменено ${changed}`);
