// Registers balanced deck modules with the game: every deck module whose C# deck has been written (by balance.mjs or
// build-missing.mjs) and that passes the checks GeographyGame.Games.Tests/DestinationDeckTests.cs makes, but has no
// TileSet yet.
//
//   node register.mjs [deck names ...] [--dry-run] [--target 5]
//
// For each deck it:
//   1. adds a TileSet value (the next free number, named from the deck's title) in GeographyGame.Games/TileSet.cs;
//   2. adds it to DestinationDecks.All in GeographyGame.Games/Decks/DestinationDecks.cs, with the ISO 3166 alpha-3
//      code of its country (found by walking up the Grand Tour tree to a country deck; see COUNTRY_ISO);
//   3. gives its Grand Tour entry in GeographyGame.Games/GrandTourTree.cs its TileSet, moving the line from the planned
//      decks to the end of the built ones;
//   4. adds a row to GeographyGame.Games.Tests/DestinationDeckTests.cs;
//   5. adds it to DESTINATIONS in GeographyGame/client/src/HomePage/destinations.ts (blurb from tourDecks.ts, region
//      from the tree, its country's name from COUNTRY_NAME, places and full days from the module, six highlights)
//      and drops its `planned` mark in client/src/HomePage/tour/tourDecks.ts;
//   6. gives it its TileSet in the e2e copy of the tree, GeographyGame/client/e2e/tourTree.ts.
//
// Checks before registering (a deck that fails is skipped and reported): the module has been balanced, its mean + 1 SD
// of reshuffles is within 0.5 of --target, its counts fit the sizing rules, every place is reachable, and each of the
// three templates can be won.
//
// Highlights: meta.highlights in the module (six place codes) if it has them, otherwise the first place of each of the
// first six areas, skipping transport and airports. Icons come from details/<name>.json; a deck without details gets
// its tour icon first and 📍 for the rest, and is listed at the end as needing details.
//
// Nothing is written with --dry-run. Every edit is checked against what it expects to find, and the files are only
// written once every deck's edits have applied, so a run either registers all the decks it reports or none.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { unreachable, winningRoute } from './balance.mjs';
import { findDecks } from './build-missing.mjs';
import { isMain, loadDeck, parseArgs, sizingProblems, templates } from './lib.mjs';

const repo = (path) => new URL(`../../${path}`, import.meta.url);
const FILES = {
  game: 'GeographyGame.Games/TileSet.cs',
  decks: 'GeographyGame.Games/Decks/DestinationDecks.cs',
  tour: 'GeographyGame.Games/GrandTourTree.cs',
  tests: 'GeographyGame.Games.Tests/DestinationDeckTests.cs',
  destinations: 'GeographyGame/client/src/HomePage/destinations.ts',
  looks: 'GeographyGame/client/src/HomePage/tour/tourDecks.ts',
  tree: 'GeographyGame/client/e2e/tourTree.ts',
};
const PLAYERS = 4;

/** The continents' tour ids and TileSet values. */
const CONTINENTS = { na: 0, sa: 1, eu: 2, af: 3, as: 4, oc: 5 };

/** ISO 3166 alpha-3 codes of the Grand Tour's country decks, by tour id. A city-state deck (Singapore) is listed too: it
 * counts as its own country. */
const COUNTRY_ISO = {
  algeria: 'DZA', argentina: 'ARG', australia: 'AUS', austria: 'AUT', bahamas: 'BHS', bolivia: 'BOL', botswana: 'BWA', brazil: 'BRA',
  cambodia: 'KHM', cameroon: 'CMR', canada: 'CAN', chile: 'CHL', china: 'CHN', colombia: 'COL', costarica: 'CRI',
  croatia: 'HRV', cuba: 'CUB', czechia: 'CZE', denmark: 'DNK', ecuador: 'ECU', egypt: 'EGY', ethiopia: 'ETH',
  fiji: 'FJI', finland: 'FIN', iran: 'IRN', france: 'FRA', georgia: 'GEO', germany: 'DEU', ghana: 'GHA', greece: 'GRC',
  guatemala: 'GTM', hungary: 'HUN', iceland: 'ISL', indonesia: 'IDN', ireland: 'IRL', italy: 'ITA', jamaica: 'JAM',
  japan: 'JPN', jordan: 'JOR', kazakhstan: 'KAZ', kenya: 'KEN', madagascar: 'MDG', malaysia: 'MYS', maldives: 'MDV',
  mauritius: 'MUS', mexico: 'MEX', mongolia: 'MNG', morocco: 'MAR', namibia: 'NAM', nepal: 'NPL', netherlands: 'NLD',
  newzealand: 'NZL', nigeria: 'NGA', northindia: 'IND', norway: 'NOR', oman: 'OMN', pakistan: 'PAK', panama: 'PAN',
  papuanewguinea: 'PNG', peru: 'PER', philippines: 'PHL', poland: 'POL', portugal: 'PRT', russia: 'RUS', rwanda: 'RWA',
  samoa: 'WSM', senegal: 'SEN', singapore: 'SGP', southafrica: 'ZAF', southindia: 'IND', southkorea: 'KOR', spain: 'ESP',
  srilanka: 'LKA', sweden: 'SWE', switzerland: 'CHE', taiwan: 'TWN', tanzania: 'TZA', thailand: 'THA', tonga: 'TON',
  tunisia: 'TUN', uae: 'ARE', uganda: 'UGA', uk: 'GBR', uruguay: 'URY', usa: 'USA', uzbekistan: 'UZB', vanuatu: 'VUT',
  vietnam: 'VNM', zimbabwe: 'ZWE',
};

/** The name each country code above goes by, as the continent decks give it (DECK_GEO in the client), for the lobby's
 * labels: a deck with no country deck above it in the tour still names its country. */
const COUNTRY_NAME = {
  ARE: 'United Arab Emirates', ARG: 'Argentina', AUS: 'Australia', AUT: 'Austria', BHS: 'Bahamas', BOL: 'Bolivia',
  BRA: 'Brazil', BWA: 'Botswana', CAN: 'Canada', CHE: 'Switzerland', CHL: 'Chile', CHN: 'China', CMR: 'Cameroon',
  COL: 'Colombia', CRI: 'Costa Rica', CUB: 'Cuba', CZE: 'Czechia', DEU: 'Germany', DNK: 'Denmark', DZA: 'Algeria',
  ECU: 'Ecuador', EGY: 'Egypt', ESP: 'Spain', ETH: 'Ethiopia', FIN: 'Finland', FJI: 'Fiji', FRA: 'France',
  GBR: 'United Kingdom', GEO: 'Georgia', GHA: 'Ghana', GRC: 'Greece', GTM: 'Guatemala', HRV: 'Croatia',
  HUN: 'Hungary', IDN: 'Indonesia', IND: 'India', IRL: 'Ireland', IRN: 'Iran', ISL: 'Iceland', ITA: 'Italy',
  JAM: 'Jamaica', JOR: 'Jordan', JPN: 'Japan', KAZ: 'Kazakhstan', KEN: 'Kenya', KHM: 'Cambodia', KOR: 'South Korea',
  LKA: 'Sri Lanka', MAR: 'Morocco', MDG: 'Madagascar', MDV: 'Maldives', MEX: 'Mexico', MNG: 'Mongolia',
  MUS: 'Mauritius', MYS: 'Malaysia', NAM: 'Namibia', NGA: 'Nigeria', NLD: 'Netherlands', NOR: 'Norway', NPL: 'Nepal',
  NZL: 'New Zealand', OMN: 'Oman', PAK: 'Pakistan', PAN: 'Panama', PER: 'Peru', PHL: 'Philippines',
  PNG: 'Papua New Guinea', POL: 'Poland', PRT: 'Portugal', RUS: 'Russia', RWA: 'Rwanda', SEN: 'Senegal',
  SGP: 'Singapore', SWE: 'Sweden', THA: 'Thailand', TON: 'Tonga', TUN: 'Tunisia', TUR: 'Turkey', TWN: 'Taiwan',
  TZA: 'Tanzania', UGA: 'Uganda', URY: 'Uruguay', USA: 'United States of America', UZB: 'Uzbekistan', VNM: 'Vietnam',
  VUT: 'Vanuatu', WSM: 'Samoa', ZAF: 'South Africa', ZWE: 'Zimbabwe',
};

/** A text file being edited; `replace` and `insertBefore` throw unless what they expect is there exactly once. */
class Edit {
  constructor(path) {
    this.path = path;
    this.text = readFileSync(repo(path), 'utf8');
    this.changed = false;
  }
  replace(find, replacement) {
    const at = this.text.indexOf(find);
    if (at < 0 || this.text.indexOf(find, at + 1) >= 0) throw new Error(`${this.path}: expected exactly one ${JSON.stringify(find.slice(0, 80))}`);
    this.text = this.text.slice(0, at) + replacement + this.text.slice(at + find.length);
    this.changed = true;
  }
  insertBefore(anchor, insertion) {
    this.replace(anchor, insertion + anchor);
  }
  save() {
    if (this.changed) writeFileSync(repo(this.path), this.text);
  }
}

const q = (s) => JSON.stringify(s);
const csString = (s) => `"${s.replace(/\\/g, '\\\\').replace(/"/g, '\\"')}"`;
/** A TileSet member name from a deck title: "Abu Dhabi" → AbuDhabi, "Kraków" → Krakow, "Xi'an" → Xian. */
export const memberName = (title) =>
  title
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/['’.]/g, '')
    .split(/[^A-Za-z0-9]+/)
    .filter(Boolean)
    .map((w) => w[0].toUpperCase() + w.slice(1))
    .join('');
const lineEnding = (text) => (text.includes('\r\n') ? '\r\n' : '\n');

/** The Grand Tour tree from GrandTourTree.cs: id → { name, kind, parents, tileSet, line }. */
function readTree(text) {
  const tree = new Map();
  for (const m of text.matchAll(/^ *new\("(\w+)", "([^"]*)", TourDeckKind\.(\w+), \[([^\]]*)\], (null|TileSet\.\w+)\),\r?$/gm)) {
    const parents = [...m[4].matchAll(/"(\w+)"/g)].map((p) => p[1]);
    tree.set(m[1], { name: m[2], kind: m[3], parents, tileSet: m[5] === 'null' ? null : m[5].slice(8), line: m[0].replace(/\r$/, '') });
  }
  return tree;
}

/** Walks up the tree (first parent first) to the nearest deck that `match` accepts. */
function ancestor(tree, id, match, seen = new Set()) {
  if (seen.has(id)) return null;
  seen.add(id);
  const deck = tree.get(id);
  if (!deck) return null;
  if (match(id, deck)) return id;
  for (const p of deck.parents) {
    const found = ancestor(tree, p, match, seen);
    if (found) return found;
  }
  return null;
}

/** Why the deck would fail DestinationDeckTests, or nothing. */
function problemsWith(mod, target) {
  const { meta } = mod;
  const problems = [];
  const s = /is (\d+(?:\.\d+)?) \(/.exec(meta.summary ?? '');
  if (!s) return [`not balanced (summary: ${q(meta.summary)})`];
  if (Math.abs(Number(s[1]) - target) > 0.5) problems.push(`mean+sd ${s[1]} is more than 0.5 from ${target}`);
  const tiles = mod.buildDeck();
  problems.push(...sizingProblems(tiles, meta.tripDays, meta.templateFullDays, PLAYERS));
  const lost = unreachable(tiles);
  if (lost.length) problems.push(`unreachable: [${lost}]`);
  templates(meta.tripDays, meta.templateFullDays).forEach((t, i) => {
    if (winningRoute(tiles, meta.tripDays, t) === null) problems.push(`template ${'ABC'[i]} has no winning route`);
  });
  return problems;
}

/** Six [icon, name] highlights, and whether real icons were found. */
function highlightsFor(mod, name, tourIcon) {
  const tiles = mod.buildDeck();
  const byCode = new Map(tiles.map((t) => [t.code, t]));
  let codes = mod.meta.highlights;
  if (!codes) {
    const isHeadline = (t) => !t.code.startsWith('$') && !/airport/i.test(t.name);
    const areas = [...new Set(tiles.filter(isHeadline).map((t) => t.area))].map((a) => tiles.filter((t) => t.area === a && isHeadline(t)));
    codes = [];
    // the first place of each area, then the second of each, until there are six
    for (let round = 0; codes.length < 6 && areas.some((a) => a.length > round); round++) {
      for (const a of areas) if (a[round] && codes.length < 6) codes.push(a[round].code);
    }
  }
  const file = new URL(`./details/${name}.json`, import.meta.url);
  const details = existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : {};
  const icons = codes.map((c) => details[c]?.icon || '');
  const hasIcons = icons.every(Boolean);
  return {
    hasIcons,
    highlights: codes.map((c, i) => [hasIcons ? icons[i] : i === 0 ? tourIcon : '📍', byCode.get(c)?.name ?? c]),
  };
}

if (isMain(import.meta.url)) {
  const args = parseArgs();
  const target = Number(args.target ?? 5);
  const files = Object.fromEntries(Object.entries(FILES).map(([k, path]) => [k, new Edit(path)]));
  const tree = readTree(files.tour.text);
  const enumStart = files.game.text.indexOf('public enum TileSet');
  const tileSetEnum = files.game.text.slice(enumStart, files.game.text.indexOf('}', enumStart));
  const members = [...tileSetEnum.matchAll(/^ {4}(\w+) = (\d+),/gm)];
  const taken = new Set(members.map((m) => m[1]));
  let next = Math.max(...members.map((m) => Number(m[2]))) + 1;

  const decks = (await findDecks()).filter((d) => d.hasCs && (!args._.length || args._.includes(d.name)));
  const registered = [], skipped = [], needDetails = [];
  for (const { name, className } of decks) {
    const mod = await loadDeck(name);
    // the past (meta.era 'then') is registered by then-register.mjs
    if (mod.meta.era === 'then') continue;
    const member = memberName(mod.meta.title);
    if (taken.has(member) || tree.get(name)?.tileSet) continue;
    const deck = tree.get(name);
    const why = problemsWith(mod, target);
    if (!deck) why.push(`no Grand Tour entry with id "${name}" in GrandTourTree.cs`);
    const continent = deck && ancestor(tree, name, (id) => id in CONTINENTS);
    const country = deck && ancestor(tree, name, (id, d) => (d.kind === 'Country' || id === name) && id in COUNTRY_ISO);
    if (deck && continent === null) why.push('no continent above it in the tree');
    if (deck && country === null) why.push('no country with a known ISO code above it in the tree (add it to COUNTRY_ISO)');
    else if (deck && !COUNTRY_NAME[COUNTRY_ISO[country]]) why.push(`no name for ${COUNTRY_ISO[country]} (add it to COUNTRY_NAME)`);
    const lookLine = new RegExp(`^  ${name}: \\{ name: "[^"]*", icon: "([^"]*)", blurb: "((?:[^"\\\\]|\\\\.)*)"(, planned: "\\w+")?.*$`, 'm').exec(files.looks.text);
    if (!lookLine) why.push(`no entry for "${name}" in tourDecks.ts`);
    if (why.length) {
      skipped.push(`${name}: ${why.join('; ')}`);
      continue;
    }

    const { meta } = mod;
    const value = next++;
    const title = meta.title;
    const iso = COUNTRY_ISO[country];
    const tiles = mod.buildDeck();
    const [, tourIcon, blurb] = lookLine;
    const { highlights, hasIcons } = highlightsFor(mod, name, tourIcon);
    if (!hasIcons) needDetails.push(name);

    // 1. TileSet.cs: the TileSet value, after the last one
    const game = files.game;
    const enumEnd = game.text.indexOf('}', game.text.indexOf('public enum TileSet'));
    const nl = lineEnding(game.text);
    game.text = `${game.text.slice(0, enumEnd)}    ${member} = ${value},${nl}${game.text.slice(enumEnd)}`;
    game.changed = true;
    taken.add(member);

    // 2. DestinationDecks.cs: after the last deck in All
    const all = files.decks;
    const allClose = all.text.indexOf('    ];', all.text.indexOf('public static IReadOnlyList<DestinationDeck> All'));
    const c = className;
    all.text = `${all.text.slice(0, allClose)}        new(TileSet.${member}, ${csString(title)}, "${iso}", ${c}.TripDays, ${c}.Templates, ${c}.DistinctTiles, ${c}.FullDayCodes, ${c}.AmOnlyCodes, ${c}.PmOnlyCodes),${lineEnding(all.text)}${all.text.slice(allClose)}`;
    all.changed = true;

    // 3. GrandTourTree.cs: the entry gets its TileSet and moves to the end of the built decks
    const tour = files.tour;
    const builtLine = deck.line.replace(/null\),$/, `TileSet.${member}),`);
    tour.replace(deck.line + lineEnding(tour.text), '');
    tour.insertBefore('        // planned: the full fix', builtLine + lineEnding(tour.text));

    // 4. DestinationDeckTests.cs: a row at the end of the decks
    const tests = files.tests;
    const testsClose = tests.text.indexOf('    ];', tests.text.indexOf('new("Peru"'));
    tests.text = `${tests.text.slice(0, testsClose)}        new(${csString(title)}, ${c}.DistinctTiles, ${c}.FullDayCodes, ${c}.TripDays, ${c}.TemplateFullDays, ${c}.Templates, ${c}.AmOnlyCodes, ${c}.PmOnlyCodes, ${c}.FitsSlot),${lineEnding(tests.text)}${tests.text.slice(testsClose)}`;
    tests.changed = true;

    // 5. destinations.ts and tourDecks.ts
    const dest = files.destinations;
    const entry = [
      '  {',
      `    id: ${q(name)},`,
      `    tileSet: ${value},`,
      `    name: ${q(title)},`,
      `    kind: ${q(deck.kind === 'Country' ? 'Country' : 'City')},`,
      `    country: ${q(iso)},`,
      `    countryName: ${q(COUNTRY_NAME[iso])},`,
      `    region: ${CONTINENTS[continent]},`,
      `    blurb: "${blurb}",`,
      `    places: ${tiles.length},`,
      `    fullDays: ${meta.templateFullDays},`,
      '    highlights: [',
      ...highlights.map(([icon, place]) => `      [${q(icon)}, ${q(place)}],`),
      '    ],',
      '  },',
    ].join(lineEnding(dest.text)) + lineEnding(dest.text);
    // today's decks go before the Grand Tour's past (written by then-destinations.mjs), or at the end of the list
    const past = dest.text.indexOf("  // ---- the Grand Tour's past");
    const destClose = past >= 0 ? past : dest.text.indexOf(`${lineEnding(dest.text)}];`, dest.text.indexOf('export const DESTINATIONS')) + lineEnding(dest.text).length;
    dest.text = dest.text.slice(0, destClose) + entry + dest.text.slice(destClose);
    dest.changed = true;
    if (lookLine[3]) files.looks.replace(lookLine[0], lookLine[0].replace(lookLine[3], ''));

    // 6. e2e tourTree.ts
    const treeLine = new RegExp(`^  \\["${name}", "[^"]*", \\d, \\[[^\\]]*\\], null\\],$`, 'm').exec(files.tree.text);
    if (!treeLine) throw new Error(`${FILES.tree}: no planned row for "${name}"`);
    files.tree.replace(treeLine[0], treeLine[0].replace(/null\],$/, `${value}],`));

    registered.push(`${name} → TileSet.${member} = ${value} (${iso}, region ${CONTINENTS[continent]}, ${tiles.length} places, ${meta.templateFullDays} full days)`);
  }

  for (const r of registered) console.log(`register ${r}`);
  for (const s of skipped) console.log(`skip ${s}`);
  if (!args['dry-run']) for (const f of Object.values(files)) f.save();
  console.log(`${args['dry-run'] ? 'Would register' : 'Registered'} ${registered.length} deck(s), skipped ${skipped.length}`);
  if (needDetails.length) {
    console.log(`No details yet (placeholder highlight icons; no destination-facts file or map pins): ${needDetails.join(', ')}`);
  }
}
