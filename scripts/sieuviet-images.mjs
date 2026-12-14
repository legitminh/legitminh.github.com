// Writes each guide image's siêw việt version (*.vi-sieuviet.svg) from its quốc ngữ one (*.vi.svg), by rule.
// Run after editing a *.vi.svg; with --check nothing is written and a stale image fails.
import fs from 'node:fs';
import path from 'node:path';
import { toSieuviet } from '../src/lib/orthography.ts';

const directory = 'static/images/guides';
let stale = false;
for (const name of fs.readdirSync(directory).filter((entry) => entry.endsWith('.vi.svg'))) {
  const target = path.join(directory, name.replace('.vi.svg', '.vi-sieuviet.svg'));
  const image = fs.readFileSync(path.join(directory, name), 'utf8').replace(/>([^<]+)</g, (_, text) => `>${toSieuviet(text)}<`);
  if (fs.existsSync(target) && fs.readFileSync(target, 'utf8') === image) continue;
  if (process.argv.includes('--check')) { console.error(`stale: ${target}`); stale = true; }
  else { fs.writeFileSync(target, image); console.log(`wrote ${target}`); }
}
if (stale) process.exit(1);
