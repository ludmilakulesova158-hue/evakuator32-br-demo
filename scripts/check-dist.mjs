// Проверка собранного dist: все локальные ссылки и ассеты с префиксом base и существуют.
import fs from 'node:fs';
import path from 'node:path';

const DIST = path.resolve(import.meta.dirname, '..', 'dist');
const BASE = (process.env.SITE_BASE || '').replace(/\/+$/, '');

const htmlFiles = [];
(function walk(d) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) walk(p);
    else if (e.name.endsWith('.html')) htmlFiles.push(p);
  }
})(DIST);

let totalRefs = 0;
const problems = [];
for (const file of htmlFiles) {
  const html = fs.readFileSync(file, 'utf8');
  const refs = [...html.matchAll(/(?:href|src|srcset)="([^"]+)"/g)]
    .flatMap((m) => m[1].split(',').map((s) => s.trim().split(' ')[0]))
    .filter((u) => u.startsWith('/') && !u.startsWith('//'));
  for (const u of new Set(refs)) {
    totalRefs++;
    if (BASE && !u.startsWith(BASE + '/') && u !== BASE) {
      problems.push(path.relative(DIST, file) + ': NOT PREFIXED ' + u);
      continue;
    }
    const rel = BASE ? u.slice(BASE.length) : u;
    if (rel.endsWith('/')) continue; // внутренние страницы (в демо их нет)
    const p = path.join(DIST, decodeURIComponent(rel.split('#')[0].split('?')[0]));
    if (!fs.existsSync(p)) problems.push(path.relative(DIST, file) + ': MISSING ' + u);
  }
}
console.log(`[check-dist] html: ${htmlFiles.length}, local refs: ${totalRefs}, problems: ${problems.length}`);
console.log(problems.slice(0, 40).join('\n') || 'ALL OK');
