// Writes a Guidebook facts file for every trail and journey of today's Grand Tour, to
// GeographyGame.Client/wwwroot/destination-facts/<deck>.json, the file the game's guidebook sheet reads:
//   node route-facts.mjs [deck ...]
//
// Names come from the generated C# deck and icons from the route module. A place's blurb and map pin come from the
// route's own details/<deck>.json ({ CODE: { blurb, at? } }) when it has one, and otherwise from a destination deck
// the route passes through (its parents in GrandTourTree.cs and theirs) with a place of the same name: a journey shares
// most of its sights with the cities on its way. A place with neither is left out, so its sheet says there are no details yet.
// Weather tiles are left out too. The past's routes have their own histories
// (../then-facts.mjs) and are skipped.
// Runs again safely: each file is rewritten whole.
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { loadRoute } from './routelib.mjs';

const repo = (path) => fileURLToPath(new URL(`../../../${path}`, import.meta.url));
const OUT = repo('GeographyGame.Client/wwwroot/destination-facts/');
const DECKS = repo('tools/decks/');

/** Every tile's name by code, from a generated C# deck: `new("Name", "CODE", …)`. */
function namesOf(className) {
  const cs = readFileSync(repo(`GeographyGame.Games/Decks/${className}.cs`), 'utf8');
  const names = {};
  for (const m of cs.matchAll(/new\("((?:[^"\\]|\\.)*)", "([^"]+)", \d+, \[/g)) names[m[2]] = m[1].replace(/\\(.)/g, '$1');
  return names;
}

/** A place name reduced for matching: no accents, case, leading "the" or punctuation. */
const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/^the /, '').replace(/[^a-z0-9]/g, '');

/** The written places of every destination deck: deck id → normalised name → { blurb, at }. */
async function destinationPlaces() {
  const out = new Map();
  for (const f of readdirSync(DECKS).filter((f) => f.endsWith('.mjs'))) {
    const id = f.slice(0, -4);
    const details = `${DECKS}details/${id}.json`;
    if (!existsSync(details)) continue;
    const src = readFileSync(DECKS + f, 'utf8');
    if (!/^export const areas\b/m.test(src) || /era: 'then'/.test(src)) continue;
    const { areas } = await import(new URL(`../${f}`, import.meta.url));
    const d = JSON.parse(readFileSync(details, 'utf8'));
    const places = new Map();
    for (const rows of Object.values(areas)) {
      for (const [code, name] of rows) {
        if (d[code]?.blurb && !code.startsWith('$')) places.set(norm(name), { blurb: d[code].blurb, at: d[code].at ?? null });
      }
    }
    out.set(id, places);
  }
  return out;
}

const tree = readFileSync(repo('GeographyGame.Games/GrandTourTree.cs'), 'utf8');
const parentsOf = (id) =>
  (new RegExp(`new\\("${id}", "[^"]*", TourDeckKind\\.\\w+, \\[([^\\]]*)\\]`).exec(tree)?.[1] ?? '').split(',').map((p) => p.trim().replace(/"/g, '')).filter(Boolean);

const only = process.argv.slice(2);
const places = await destinationPlaces();
for (const file of readdirSync(new URL('./', import.meta.url)).filter((f) => f.endsWith('.mjs')).sort()) {
  const id = file.slice(0, -4);
  if (only.length && !only.includes(id)) continue;
  const src = readFileSync(new URL(file, import.meta.url), 'utf8');
  if (!/^export const meta\b/m.test(src) || /era: 'then'/.test(src)) continue;
  const mod = await loadRoute(id);
  if (!mod.meta.tileSet || !existsSync(repo(`GeographyGame.Games/Decks/${mod.meta.className}.cs`))) continue;
  // only the decks the route passes through, its parents and theirs: a place of the same name anywhere else is another
  // place (the Overland Track's Acropolis is a Tasmanian mountain, not Athens's)
  const near = [...new Set([...parentsOf(id), ...parentsOf(id).flatMap(parentsOf)])];
  const order = near.filter((p) => places.has(p));
  const ownFile = new URL(`details/${id}.json`, import.meta.url);
  const own = existsSync(ownFile) ? JSON.parse(readFileSync(ownFile, 'utf8')) : {};
  const tiles = {};
  for (const [code, name] of Object.entries(namesOf(mod.meta.className))) {
    if (code.startsWith('~')) continue;
    if (own[code]?.blurb) {
      const { blurb, at } = own[code];
      tiles[code] = { name, icon: mod.icons?.[code] ?? '', blurb, ...(at && !code.startsWith('$') ? { at } : {}) };
      continue;
    }
    const key = norm(name);
    const deck = order.find((p) => places.get(p).has(key));
    if (!deck) continue;
    const { blurb, at } = places.get(deck).get(key);
    tiles[code] = { name, icon: mod.icons?.[code] ?? '', blurb, ...(at && !code.startsWith('$') ? { at } : {}) };
  }
  writeFileSync(`${OUT}${id}.json`, JSON.stringify({ deck: id, title: mod.meta.title, tiles }, null, 2) + '\n');
  console.log(`${id}: ${Object.keys(tiles).length} of ${Object.keys(namesOf(mod.meta.className)).filter((c) => !c.startsWith('~')).length} places written`);
}
