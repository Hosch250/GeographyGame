// Registers the Grand Tour's past (then.mjs) with the game: every history deck whose C# deck has been written.
//   node then-register.mjs [--dry-run]
//
// For each built deck it:
//   1. adds its TileSet to GeographyGame.Games/TileSet.cs (the next free value) if it has none;
//   2. gives its entry in GeographyGame.Games/HistoryTree.cs its TileSet;
//   3. city: adds it to DestinationDecks.All (DestinationDecks.cs) and to the decks DestinationDeckTests.cs checks;
//      empire: adds it to EmpireDecks.All (EmpireDecks.cs);
//      trail or journey: runs routes/register.mjs, which writes RouteDecks.cs.
// The client doesn't show the past yet, so nothing in GeographyGame/client changes. Runs again safely.
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { THEN, classOf, moduleOf } from './then.mjs';

const repo = (path) => fileURLToPath(new URL(`../../${path}`, import.meta.url));
const FILES = {
  tileSet: repo('GeographyGame.Games/TileSet.cs'),
  tree: repo('GeographyGame.Games/HistoryTree.cs'),
  destinations: repo('GeographyGame.Games/Decks/DestinationDecks.cs'),
  tests: repo('GeographyGame.Games.Tests/DestinationDeckTests.cs'),
  empires: repo('GeographyGame.Games/Decks/EmpireDecks.cs'),
};
const dry = process.argv.includes('--dry-run');
const text = Object.fromEntries(Object.entries(FILES).map(([k, f]) => [k, readFileSync(f, 'utf8')]));
const out = { ...text };
const nlOf = (s) => (s.includes('\r\n') ? '\r\n' : '\n');

/** Inserts a line before the first "    ];" after `anchor`. */
function addRow(src, anchor, row) {
  const nl = nlOf(src);
  const at = src.indexOf(anchor);
  if (at < 0) throw new Error(`no ${anchor}`);
  const end = src.indexOf(`${nl}    ];`, at);
  const before = src.slice(0, end).replace(/\)$/, '),');
  return `${before}${nl}${row}${src.slice(end)}`;
}

const yearOf = (y) => (y < 0 ? `${-y} BC` : `${y}`);
const moduleFile = (d) => ({ city: './', trail: './routes/', journey: './routes/', empire: './empires/' })[d.kind] + `${moduleOf(d)}.mjs`;

const built = THEN.filter((d) => existsSync(repo(`GeographyGame.Games/Decks/${classOf(d)}.cs`)));
let routes = 0;
for (const d of built) {
  const cls = classOf(d);
  const ts = d.tileSet;
  // 1. TileSet
  if (!new RegExp(`^\\s*${ts} = \\d+,`, 'm').test(out.tileSet)) {
    const start = out.tileSet.indexOf('public enum TileSet');
    const end = out.tileSet.indexOf('\n}', start);
    const values = [...out.tileSet.slice(start, end).matchAll(/= (\d+),/g)].map((m) => Number(m[1]));
    const value = Math.max(...values) + 1;
    const nl = nlOf(out.tileSet);
    // just after the enum's last member, before its line ending
    const cut = out.tileSet[end - 1] === '\r' ? end - 1 : end;
    out.tileSet = `${out.tileSet.slice(0, cut)}${nl}    ${ts} = ${value},${out.tileSet.slice(cut)}`;
    console.log(`${d.id} → TileSet.${ts} = ${value}`);
  }
  // 2. the tree
  const line = new RegExp(`(Deck\\("${d.id}", [^\\n]*?), (null|TileSet\\.\\w+)(, today: "[^"]*")?\\)`);
  if (!line.test(out.tree)) throw new Error(`${d.id}: no entry in HistoryTree.cs`);
  out.tree = out.tree.replace(line, `$1, TileSet.${ts}$3)`);
  // 3. the registry
  const mod = await import(pathToFileURL(fileURLToPath(new URL(moduleFile(d), import.meta.url))).href);
  if (d.kind === 'city') {
    if (!out.destinations.includes(`TileSet.${ts},`)) {
      out.destinations = addRow(out.destinations, 'public static IReadOnlyList<DestinationDeck> All',
        `        new(TileSet.${ts}, ${JSON.stringify(mod.meta.title)}, "${d.country}", ${cls}.TripDays, ${cls}.Templates, ${cls}.DistinctTiles, ${cls}.FullDayCodes, ${cls}.AmOnlyCodes, ${cls}.PmOnlyCodes)`);
    }
    if (!out.tests.includes(` ${cls}.DistinctTiles,`)) {
      const name = JSON.stringify(`${mod.meta.title} (${yearOf(mod.meta.year)})`);
      out.tests = addRow(out.tests, 'private static readonly Deck[] decks',
        `        new(${name}, ${cls}.DistinctTiles, ${cls}.FullDayCodes, ${cls}.TripDays, ${cls}.TemplateFullDays, ${cls}.Templates, ${cls}.AmOnlyCodes, ${cls}.PmOnlyCodes, ${cls}.FitsSlot)`);
    }
  } else if (d.kind === 'empire') {
    if (!out.empires.includes(`TileSet.${ts},`)) {
      out.empires = addRow(out.empires, 'public static IReadOnlyList<EmpireDeck> All',
        `        new(TileSet.${ts}, ${cls}.Title, ${cls}.Year, ${cls}.DistinctTiles)`);
    }
  } else {
    if (mod.meta.tileSet !== ts || mod.meta.era !== 'then') throw new Error(`${d.id}: meta needs tileSet '${ts}' and era 'then'`);
    routes++;
  }
}

if (dry) {
  console.log(`dry run: ${built.length} built decks, nothing written`);
} else {
  for (const [k, f] of Object.entries(FILES)) if (out[k] !== text[k]) writeFileSync(f, out[k]);
  if (routes) execFileSync('node', ['register.mjs'], { cwd: fileURLToPath(new URL('./routes/', import.meta.url)), stdio: 'inherit' });
  console.log(`registered ${built.length} decks of the past`);
}
