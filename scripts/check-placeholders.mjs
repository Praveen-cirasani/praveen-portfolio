// Fails the build if any unresolved placeholder token is left in the source.
// Use the token {{TODO: ...}} anywhere you still need to fill something in.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const TOKEN = /\{\{\s*TODO[^}]*\}\}/g;
const hits = [];

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else if (/\.(astro|ts|css|md|json)$/.test(name)) {
      readFileSync(p, 'utf8').split('\n').forEach((line, i) => {
        if (TOKEN.test(line)) hits.push(`${p}:${i + 1}  ${line.trim()}`);
        TOKEN.lastIndex = 0;
      });
    }
  }
}
walk('src');

if (hits.length) {
  console.error(`Unresolved placeholders (${hits.length}):\n` + hits.join('\n'));
  process.exit(1);
}
console.log('check-placeholders: none found');
