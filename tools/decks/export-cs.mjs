// Writes GeographyGame.Games/Decks/PeruDeck.cs from peru.mjs, so the game's deck matches the balanced one.
//   node export-cs.mjs
// Keeps the class's hand-written parts in step by replacing only the tile list and the full-day codes.
import { readFileSync, writeFileSync } from 'node:fs';
import { areas, buildDeck } from './peru.mjs';

const target = new URL('../../GeographyGame.Games/Decks/PeruDeck.cs', import.meta.url);
const tiles = buildDeck();
const q = (s) => JSON.stringify(s);
const lines = [];
for (const [area, places] of Object.entries(areas)) {
  lines.push(`        // ${area}`);
  for (const [code] of places) {
    const t = tiles.find((x) => x.code === code);
    lines.push(`        new(${q(t.name)}, ${q(t.code)}, ${t.count}, [${[...t.borders].sort().map(q).join(', ')}]),`);
  }
}
lines[lines.length - 1] = lines[lines.length - 1].replace(/,$/, '');
const full = tiles.filter((t) => t.size === 1).map((t) => q(t.code)).join(', ');

let cs = readFileSync(target, 'utf8');
cs = cs.replace(/(private static readonly Tile\[\] tiles = \[\n)[\s\S]*?(\n    \];)/, `$1${lines.join('\n')}$2`);
cs = cs.replace(/(FullDayCodes \{ get; \} = new HashSet<string>\(\[)[^\]]*(\]\);)/, `$1${full}$2`);
writeFileSync(target, cs);
console.log(`Wrote ${tiles.length} places, ${tiles.reduce((a, t) => a + t.count, 0)} tiles`);
