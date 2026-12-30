// Writes the Grand Tour's past into GeographyGame/client/src/HomePage/destinations.ts: one Destination per history
// deck that has been balanced, between the "the Grand Tour's past" markers at the end of DESTINATIONS.
//   node then-destinations.mjs [--list]
//
// A deck goes in once its module has a balance summary (balance.mjs, routes/balance.mjs, empires/balance.mjs), so a
// deck reaches the game, with its map and guidebook, only when it plays at the right length. --list prints which
// decks are in and which wait.
//
// Each entry's id is the module name, which names its facts file (destination-facts/<id>.json) and its map
// (city-maps/<id>.json). Its region is the continent of the first region above it in GeographyGame.Games/HistoryTree.cs,
// its blurb the deck's line in client/src/HomePage/tour/thenDecks.ts, and its highlights the lead place of each area,
// stage or leg, with the icons from the deck's facts file.
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { THEN, moduleOf } from './then.mjs';
import { makeEmpire } from './empires/empirelib.mjs';
import { slotsOf } from './routes/routelib.mjs';

const root = fileURLToPath(new URL('../../', import.meta.url));
const read = (p) => readFileSync(root + p, 'utf8');
const OUT = 'GeographyGame/client/src/HomePage/destinations.ts';
const START = '  // ---- the Grand Tour\'s past: written by tools/decks/then-destinations.mjs';
const END = '  // ---- end of the Grand Tour\'s past';

// the continents' TileSet values, by the history tree's region ids
const REGION = { na: 0, sa: 1, eu: 2, af: 3, as: 4, oc: 5 };


const tileSets = Object.fromEntries([...read('GeographyGame.Games/TileSet.cs').matchAll(/^\s*(\w+) = (\d+),/gm)].map((m) => [m[1], Number(m[2])]));
const tree = Object.fromEntries([...read('GeographyGame.Games/HistoryTree.cs').matchAll(/Deck\("([^"]+)", "((?:[^"\\]|\\.)*)", TourDeckKind\.(\w+), (-?\d+), \[([^\]]*)\]/g)]
  .map((m) => [m[1], { name: m[2].replace(/\\"/g, '"'), kind: m[3], year: Number(m[4]), parents: [...m[5].matchAll(/"([^"]+)"/g)].map((p) => p[1]) }]));
const looks = Object.fromEntries([...read('GeographyGame/client/src/HomePage/tour/thenDecks.ts').matchAll(/^\s*(\w+): \{ icon: "([^"]+)", blurb: "((?:[^"\\]|\\.)*)"/gm)]
  .map((m) => [m[1], { icon: m[2], blurb: m[3] }]));

function regionOf(id, seen = new Set()) {
  if (id in REGION) return REGION[id];
  if (seen.has(id) || !tree[id]) return undefined;
  seen.add(id);
  for (const p of tree[id].parents) {
    const r = regionOf(p, seen);
    if (r !== undefined) return r;
  }
  return undefined;
}

const folder = (d) => (d.kind === 'city' ? './' : d.kind === 'empire' ? './empires/' : './routes/');
const summaryOf = (m) => m.meta?.summary;
// a city counts once it plays near today's cities: a mean of 0.8 to 1.6 reshuffles before a win (past cities may run a little off)
const CITY = [0.8, 1.6];
const balanced = (m, d) => {
  const s = summaryOf(m);
  if (!s || s === 'not balanced yet') return false;
  if (d.kind !== 'city') return true;
  const x = Number(s.match(/\(mean ([\d.]+)/)?.[1]);
  return x >= CITY[0] && x <= CITY[1];
};

function facts(id) {
  try {
    return JSON.parse(read(`GeographyGame.Client/wwwroot/destination-facts/${id}.json`)).tiles ?? {};
  } catch {
    return {};
  }
}

/** The lead place of each section (area, stage or leg), then the next ones, up to 6, with their facts icons. */
function autoHighlights(d, m, f) {
  let sections;
  if (d.kind === 'city') sections = Object.entries(m.areas).filter(([k]) => k !== 'transport').map(([, rows]) => rows.map((r) => r[0]));
  else if (d.kind === 'trail') sections = m.stages.map(([, rows]) => rows.map((r) => r[0]));
  else if (d.kind === 'journey') sections = m.legs.map((l) => l.places.map((p) => p[0]));
  else {
    // an empire: six provinces spread along its list, which runs region by region; provinces have no icons, so the
    // deck's own stands first
    const rows = m.provinces;
    const picks = [...new Set(Array.from({ length: 6 }, (_, i) => rows[Math.floor((i * rows.length) / 6)][0]))];
    return picks.map((code, i) => [i === 0 ? looks[d.id]?.icon ?? '📍' : f[code]?.icon || '📍', f[code]?.name ?? rows.find((r) => r[0] === code)[1]]);
  }
  const picks = [];
  for (let i = 0; picks.length < 6 && sections.some((s) => i < s.length); i++) {
    for (const s of sections) if (i < s.length && picks.length < 6) picks.push(s[i]);
  }
  return picks.map((code) => [f[code]?.icon || '📍', f[code]?.name ?? code]);
}

async function entry(d) {
  const id = moduleOf(d);
  const m = await import(pathToFileURL(fileURLToPath(new URL(`${folder(d)}${id}.mjs`, import.meta.url))).href);
  if (!balanced(m, d)) return null;
  const t = tree[d.id];
  const f = facts(id);
  let places, fullDays = 0, days;
  if (d.kind === 'city') {
    places = m.buildDeck().length;
    fullDays = m.meta.templateFullDays;
  } else if (d.kind === 'empire') {
    places = makeEmpire(m).length;
  } else {
    places = m.buildDeck().length;
    days = slotsOf(m).at(-1).day;
  }
  const kind = { city: 'City', trail: 'Trail', journey: 'Journey', empire: 'Empire' }[d.kind];
  const blurb = (looks[d.id]?.blurb ?? '').replace(/\.$/, '');
  const highlights = autoHighlights(d, m, f);
  const lines = [
    '  {',
    `    id: ${JSON.stringify(id)},`,
    `    tileSet: ${tileSets[d.tileSet]},`,
    `    name: ${JSON.stringify(t.name)},`,
    `    kind: ${JSON.stringify(kind)},`,
    ...(d.country ? [`    country: ${JSON.stringify(d.country)},`] : []),
    `    region: ${regionOf(d.id)},`,
    `    blurb: ${JSON.stringify(blurb)},`,
    `    places: ${places},`,
    `    fullDays: ${fullDays},`,
    ...(days ? [`    days: ${days},`] : []),
    `    year: ${t.year},`,
    '    highlights: [',
    ...highlights.map(([icon, name]) => `      [${JSON.stringify(icon)}, ${JSON.stringify(name)}],`),
    '    ],',
    '  },',
  ];
  return lines.join('\n');
}

const list = process.argv.includes('--list');
const entries = [];
const waiting = [];
for (const d of THEN) {
  if (!tree[d.id] || tileSets[d.tileSet] == null) throw new Error(`${d.id}: not in HistoryTree.cs or TileSet.cs`);
  const e = await entry(d);
  if (e) entries.push(e);
  else waiting.push(d.id);
}
console.log(`${entries.length} decks in, ${waiting.length} waiting for balance${waiting.length ? `: ${waiting.join(' ')}` : ''}`);
if (!list) {
  const eol = read(OUT).includes('\r\n') ? '\r\n' : '\n';
  let src = read(OUT).replace(/\r\n/g, '\n');
  const block = `${START}\n${entries.join('\n')}\n${END}\n`;
  if (src.includes(START)) {
    src = src.replace(new RegExp(`${START.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}[\\s\\S]*?${END.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\n`), block);
  } else {
    // first run: the hand-written history entries (those with a year) make way for the generated block
    const start = src.indexOf('  {\n    id: "hannibal",');
    const end = src.indexOf('\n];', start);
    if (start < 0 || end < 0) throw new Error('could not find the history entries in destinations.ts');
    src = `${src.slice(0, start)}${block}${src.slice(end + 1)}`;
  }
  writeFileSync(root + OUT, src.replace(/\n/g, eol));
}
