// Registers route decks (trails and journeys) with the game: every route module in this folder whose C# deck has
// been written (export-cs.mjs) and whose meta names its TileSet.
//   node register.mjs [--dry-run]
//
// It:
//   1. writes GeographyGame.Games/Decks/RouteDecks.cs, the list of playable route decks (RouteDecks.All);
//   2. gives the deck's Grand Tour entry in GeographyGame.Games/GrandTourTree.cs its TileSet;
//   3. gives it its TileSet in the e2e copy of the tree, GeographyGame/client/e2e/tourTree.ts;
//   4. adds it to DESTINATIONS in GeographyGame/client/src/HomePage/destinations.ts (blurb and icon from tourDecks.ts,
//      region from meta.region, highlights from the module's icons) and drops its `planned` mark in tourDecks.ts.
//   5. adds its TileSet to the enum in GeographyGame.Games/TileSet.cs, with the value TILE_SETS sets aside for it.
// A deck of the past (meta.era 'then') gets only steps 1 and 5: its tree entry is in GeographyGame.Games/HistoryTree.cs,
// and the client doesn't show the past yet.
// Runs again safely: a deck already registered is left as it is.
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { isMain, isTrail, loadRoute, parseArgs, slotsOf } from './routelib.mjs';

const here = new URL('./', import.meta.url);
const repo = (path) => fileURLToPath(new URL(`../../../${path}`, import.meta.url));
const FILES = {
  game: repo('GeographyGame.Games/TileSet.cs'),
  registry: repo('GeographyGame.Games/Decks/RouteDecks.cs'),
  tour: repo('GeographyGame.Games/GrandTourTree.cs'),
  tree: repo('GeographyGame/client/e2e/tourTree.ts'),
  destinations: repo('GeographyGame/client/src/HomePage/destinations.ts'),
  looks: repo('GeographyGame/client/src/HomePage/tour/tourDecks.ts'),
};

/** Route modules with a TileSet and a written C# deck. */
export async function routeDecks() {
  const out = [];
  for (const file of readdirSync(here).filter((f) => f.endsWith('.mjs')).sort()) {
    const src = readFileSync(new URL(file, here), 'utf8');
    if (!/^export const meta\b/m.test(src)) continue;
    const mod = await loadRoute(file.slice(0, -4));
    if (!mod.meta.tileSet) continue;
    if (!existsSync(repo(`GeographyGame.Games/Decks/${mod.meta.className}.cs`))) continue;
    out.push(mod);
  }
  return out;
}

/** The TileSet value set aside for each planned route deck: a deck's value goes into TileSet.cs when it is registered. */
export const TILE_SETS = {
  IncaTrail: 216, WTrek: 217, AppalachianTrail: 218, PacificCrestTrail: 219, ContinentalDivideTrail: 220, RimToRim: 221,
  Camino: 222, TourDuMontBlanc: 223, Laugavegur: 224, Kilimanjaro: 225, EverestBaseCamp: 226, KumanoKodo: 227,
  MilfordTrack: 228, OverlandTrack: 229, SilkRoad: 230, TransSiberian: 231, OrientExpress: 232, GrandTourOfEurope: 233,
  CapeToCairo: 234, SpiceRoute: 235, SpineOfTheAndes: 236, PanAmerican: 237, Route66: 238, WesternParks: 239,
  Reunification: 240, GoldenTriangle: 241, EastCoastAustralia: 242, PacificHop: 243,
  HippieTrail: 244, CopperCanyon: 363,
};

/** TileSet.cs with TileSet.<name> in it, in value order, and its value. */
export function withTileSet(gameCs, name) {
  // a deck of the past gets its value from ../then-register.mjs, which writes it into TileSet.cs first
  const value = TILE_SETS[name] ?? Number(new RegExp(`^\\s*${name} = (\\d+),`, 'm').exec(gameCs)?.[1] ?? NaN);
  if (Number.isNaN(value)) throw new Error(`no TileSet value set aside for ${name}: add it to TILE_SETS`);
  const have = new RegExp(`^\\s*${name} = (\\d+),`, 'm').exec(gameCs);
  if (have) {
    if (Number(have[1]) !== value) throw new Error(`TileSet.${name} is ${have[1]} in TileSet.cs, not ${value}`);
    return { gameCs, value };
  }
  const start = gameCs.indexOf('public enum TileSet');
  const end = gameCs.indexOf('\n}', start);
  const body = gameCs.slice(start, end);
  const rows = [...body.matchAll(/^(\s*)\w+ = (\d+),\r?$/gm)];
  const after = rows.filter((r) => Number(r[2]) < value).at(-1);
  if (rows.some((r) => Number(r[2]) === value)) throw new Error(`TileSet value ${value} is taken in TileSet.cs`);
  const nl = gameCs.includes('\r\n') ? '\r\n' : '\n';
  const at = start + after.index + after[0].length;
  return { gameCs: `${gameCs.slice(0, at)}${nl}${after[1].replace(/^\r?\n/, '')}${name} = ${value},${gameCs.slice(at)}`, value };
}

const tsString = (s) => JSON.stringify(s);

if (isMain(import.meta.url)) {
  const args = parseArgs();
  const decks = await routeDecks();
  const text = Object.fromEntries(Object.entries(FILES).map(([k, f]) => [k, existsSync(f) ? readFileSync(f, 'utf8') : '']));
  const out = { ...text };

  // 1. the registry
  const rows = decks.map((d) => {
    const c = d.meta.className;
    return `        new(TileSet.${d.meta.tileSet}, ${c}.Title, ${c}.Kind, ${c}.Countries, ${c}.Sections, ${c}.Slots, ${c}.Places${d.branches?.length ? `, ${c}.Branches` : ''}),`;
  });
  if (rows.length) rows[rows.length - 1] = rows.at(-1).replace(/,$/, '');
  out.registry = `namespace GeographyGame.Games.Decks;

/// <summary>Generated by tools/decks/routes/register.mjs: every trail and journey deck that is built.</summary>
public static partial class RouteDecks
{
    public static IReadOnlyList<RouteDeck> All { get; } =
    [
${rows.join('\n')}
    ];
}
`;

  for (const d of decks) {
    const { meta, name } = d;
    const set = withTileSet(out.game, meta.tileSet);
    out.game = set.gameCs;
    const { value } = set;
    // the past has its own tree (GeographyGame.Games/HistoryTree.cs) and no client yet: only the TileSet and the registry
    if (meta.era === 'then') {
      console.log(`${name} → TileSet.${meta.tileSet} = ${value} (the past)`);
      continue;
    }
    // 2. Grand Tour entry
    const tourLine = new RegExp(`(new\\("${name}", "[^"]*", TourDeckKind\\.(?:Trail|Journey), \\[[^\\]]*\\], )null\\)`);
    if (tourLine.test(out.tour)) out.tour = out.tour.replace(tourLine, `$1TileSet.${meta.tileSet})`);
    else if (!out.tour.includes(`TileSet.${meta.tileSet})`)) throw new Error(`${name}: no Grand Tour entry in GrandTourTree.cs`);
    // 3. e2e tree
    const treeLine = new RegExp(`(\\["${name}", "[^"]*", \\d, \\[[^\\]]*\\], )null\\]`);
    out.tree = out.tree.replace(treeLine, `$1${value}]`);
    // 4. client destinations and looks
    const look = new RegExp(`^  "?${name}"?: \\{ name: "[^"]*", icon: "([^"]*)", blurb: "((?:[^"\\\\]|\\\\.)*)"(, planned: "\\w+")?`, 'm').exec(out.looks);
    if (!look) throw new Error(`${name}: no entry in tourDecks.ts`);
    if (look[3]) out.looks = out.looks.replace(look[0], look[0].replace(look[3], ''));
    if (!new RegExp(`id: "${name}",`).test(out.destinations)) {
      const tiles = d.buildDeck().filter((t) => !t.weatherDay && !t.code.startsWith('$'));
      const icons = d.icons ?? {};
      const pick = [];
      // highlights: the first place of each stage or leg with its own icon, then the rest in order
      const groups = isTrail(d) ? d.stages.map(([, p]) => p.map((r) => r[0])) : d.legs.map((l) => l.places.map((r) => r[0]));
      for (const g of [...groups].reverse()) {
        const c = g.find((code) => icons[code] && !pick.includes(code) && !tiles.find((t) => t.code === code)?.gateway);
        if (c && pick.length < 6) pick.push(c);
      }
      for (const t of tiles) if (pick.length < 6 && icons[t.code] && !pick.includes(t.code)) pick.push(t.code);
      const highlights = pick.map((c) => `      [${tsString(icons[c])}, ${tsString(tiles.find((t) => t.code === c).name)}],`).join('\n');
      const entry = `  {
    id: "${name}",
    tileSet: ${value},
    name: ${tsString(meta.title)},
    kind: "${isTrail(d) ? 'Trail' : 'Journey'}",
    region: ${meta.region},
    blurb: "${look[2]}",
    places: ${tiles.length},
    fullDays: 0,
    days: ${slotsOf(d).at(-1).day},
    highlights: [
${highlights}
    ],
  },
`;
      // today's decks go before the Grand Tour's past (written by ../then-destinations.mjs), or at the end of the
      // list; destinations.ts may have CRLF line endings, so the entry is written with the file's own
      const nl = out.destinations.includes('\r\n') ? '\r\n' : '\n';
      const start = out.destinations.indexOf('export const DESTINATIONS');
      const past = out.destinations.indexOf("  // ---- the Grand Tour's past", start);
      const at = past >= 0 ? past : out.destinations.indexOf(`${nl}];`, start) + nl.length;
      out.destinations = out.destinations.slice(0, at) + entry.replace(/\r?\n/g, nl) + out.destinations.slice(at);
      if (!out.destinations.includes(`id: "${name}",`)) throw new Error('could not add to DESTINATIONS');
    }
    console.log(`${name} → TileSet.${meta.tileSet} = ${value}`);
  }

  if (args['dry-run']) {
    console.log('dry run: nothing written');
  } else {
    for (const [k, f] of Object.entries(FILES)) if (out[k] !== text[k]) writeFileSync(f, out[k]);
    console.log(`registered ${decks.length} route deck(s)`);
  }
}
