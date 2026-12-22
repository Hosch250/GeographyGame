// Writes the Guidebook's history entries for the built history decks (design/historical-geography.md) to
// GeographyGame/client/public/destination-facts/<deck>.json, the file the game's guidebook sheet reads:
//   node then-facts.mjs
//
// Names come from the generated C# decks, so the entries match the tiles the game deals. The text comes from:
//   city decks:   details/<deck>.json (icon, blurb and map pin), as export-cs.mjs writes them;
//   trail decks:  the route module's `icons` and `history` (what happened there, where it is today, the sources and
//                 what is still argued over);
//   empire decks: the empire module's provinces (capital, today's lands and a note) and links.
// Runs again safely: each file is rewritten whole.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const repo = (path) => fileURLToPath(new URL(`../../${path}`, import.meta.url));
const OUT = repo('GeographyGame/client/public/destination-facts/');

/** Every tile's name by code, from a generated C# deck: `new("Name", "CODE", …)`. */
function namesOf(className) {
  const cs = readFileSync(repo(`GeographyGame.Games/Decks/${className}.cs`), 'utf8');
  const names = {};
  for (const m of cs.matchAll(/new\("((?:[^"\\]|\\.)*)", "([^"]+)"/g)) names[m[2]] = m[1].replace(/\\(.)/g, '$1');
  return names;
}

function write(deck, title, tiles) {
  mkdirSync(OUT, { recursive: true });
  writeFileSync(`${OUT}${deck}.json`, JSON.stringify({ deck, title, tiles }, null, 2) + '\n');
  console.log(`${deck}: ${Object.keys(tiles).length} entries`);
}

async function city(deck) {
  const { meta } = await import(`./${deck}.mjs`);
  const details = JSON.parse(readFileSync(new URL(`./details/${deck}.json`, import.meta.url), 'utf8'));
  const names = namesOf(meta.className);
  const tiles = {};
  for (const [code, name] of Object.entries(names)) {
    const d = details[code];
    if (!d) throw new Error(`${deck}: no details for ${code}`);
    tiles[code] = { name, icon: d.icon, blurb: d.blurb, ...(d.at ? { at: d.at } : {}) };
  }
  write(deck, meta.title, tiles);
}

async function trail(deck) {
  const { meta, icons, history } = await import(`./routes/${deck}.mjs`);
  const names = namesOf(meta.className);
  const tiles = {};
  for (const [code, name] of Object.entries(names)) {
    const h = history[code];
    if (!h) throw new Error(`${deck}: no history for ${code}`);
    tiles[code] = { name, icon: icons[code] ?? '', blurb: h.text, today: h.now, src: h.src, ...(h.debated ? { debated: h.debated } : {}) };
  }
  write(deck, meta.title, tiles);
}

async function empire(deck) {
  const { meta, provinces, links } = await import(`./empires/${deck}.mjs`);
  const names = namesOf(meta.className);
  const tiles = {};
  for (const [code, name, , capital, today, note] of provinces) {
    if (!names[code]) throw new Error(`${deck}: ${code} isn't in the C# deck`);
    // Italia was Rome's homeland, never a province
    const ruled = code === 'ITL' ? `Rome's homeland, not a province: the empire was ruled from ${capital}.` : capital ? `A province governed from ${capital}.` : 'A province.';
    const blurb = [ruled, note].filter(Boolean).join(' ');
    tiles[code] = { name, icon: '', blurb, today: today[0].toUpperCase() + today.slice(1) };
  }
  for (const [code, name, , on] of links) {
    tiles[code] = { name, icon: '', blurb: `Links the ${on.length} provinces on it.` };
  }
  const missing = Object.keys(names).filter((c) => !tiles[c]);
  if (missing.length) throw new Error(`${deck}: no entry for ${missing.join(' ')}`);
  write(deck, meta.title, tiles);
}

await city('pompeii');
await trail('hannibal');
await empire('romanempire');
