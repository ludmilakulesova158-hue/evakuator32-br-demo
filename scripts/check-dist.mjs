// Проверка собранного dist: все локальные ссылки и ассеты с префиксом base и существуют.
import fs from 'node:fs';
import path from 'node:path';

const DIST = path.resolve(import.meta.dirname, '..', 'dist');
const BASE = (process.env.SITE_BASE || '').replace(/\/+$/, '');
const html = fs.readFileSync(path.join(DIST, 'index.html'), 'utf8');
const refs = [...html.matchAll(/(?:href|src|srcset)="([^"]+)"/g)]
  .flatMap((m) => m[1].split(',').map((s) => s.trim().split(' ')[0]))
  .filter((u) => u.startsWith('/') && !u.startsWith('//'));
const uniq = [...new Set(refs)];
const problems = [];
for (const u of uniq) {
  if (BASE && !u.startsWith(BASE + '/') && u !== BASE) {
    problems.push('NOT PREFIXED ' + u);
    continue;
  }
  const rel = BASE ? u.slice(BASE.length) : u;
  if (rel.endsWith('/')) continue; // внутренние страницы — их ещё нет в демо
  const p = path.join(DIST, decodeURIComponent(rel.split('#')[0].split('?')[0]));
  if (!fs.existsSync(p)) problems.push('MISSING ' + u);
}
console.log('head:', html.slice(0, 220));
console.log('refs:', uniq.length, '| problems:', problems.length);
console.log(problems.slice(0, 40).join('\n') || 'ALL OK');
const scripts = [...html.matchAll(/<script[^>]*src="([^"]+)"/g)].map((m) => m[1]);
console.log('external scripts:', scripts.length, scripts.join(' | '));
const styles = [...html.matchAll(/<link[^>]*rel="stylesheet"[^>]*href="([^"]+)"/g)].map((m) => m[1]);
console.log('stylesheet links:', styles.length, styles.join(' | '));
const inlineFonts = [...html.matchAll(/url\("([^"]+\.woff2)"\)/g)].map((m) => m[1]);
console.log('font urls:', [...new Set(inlineFonts)].join(' | '));
