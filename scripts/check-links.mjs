// Checks every internal link, asset and #anchor in the built site (dist/).
import { readdirSync, readFileSync, statSync, existsSync } from 'node:fs';
import { join, extname } from 'node:path';

const DIST = 'dist';
const BASE = '/praveen-portfolio';
const pages = [];
(function walk(d) {
  for (const n of readdirSync(d)) {
    const p = join(d, n);
    if (statSync(p).isDirectory()) walk(p);
    else if (extname(n) === '.html') pages.push(p);
  }
})(DIST);

const idsByPage = new Map();
for (const p of pages) {
  const html = readFileSync(p, 'utf8');
  idsByPage.set(p, new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));
}

function resolve(urlPath) {
  let rel = urlPath.startsWith(BASE) ? urlPath.slice(BASE.length) : urlPath;
  if (!rel.startsWith('/')) rel = '/' + rel;
  const file = join(DIST, rel);
  if (existsSync(file) && statSync(file).isFile()) return file;
  const idx = join(DIST, rel, 'index.html');
  return existsSync(idx) ? idx : null;
}

const problems = [];
let checked = 0;
for (const p of pages) {
  const html = readFileSync(p, 'utf8');
  for (const m of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const link = m[1];
    if (/^(https?:|mailto:|tel:|data:)/.test(link)) continue;
    checked++;
    const [path, hash] = link.split('#');
    const target = path ? resolve(path) : p;
    if (!target) { problems.push(`${p}: missing target ${link}`); continue; }
    if (hash && target.endsWith('.html') && !idsByPage.get(target)?.has(hash)) {
      problems.push(`${p}: missing anchor #${hash} in ${target}`);
    }
  }
}
if (problems.length) {
  console.error(`Broken links (${problems.length}):\n` + [...new Set(problems)].join('\n'));
  process.exit(1);
}
console.log(`check-links: ${checked} internal references OK across ${pages.length} pages`);
