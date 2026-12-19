// Shared pieces for destination decks.
//
// A deck module exports:
//   meta:  { className, title, tripDays, templateFullDays, summary }
//   areas: { neighbourhood: [[code, name, size, copies, only?], ...] }  size 0.5 = half day, 1 = full day;
//          only = 'am' or 'pm' for a half day that fits only that slot (a dawn market, a night show)
//   links: [[a, b], ...]  trips between neighbourhoods, both ways; a neighbourhood name stands for every place in it
//   cuts:  [[a, b], ...]  optional; place pairs that do not link after all (balance.mjs writes these to make an
//          over-linked deck harder)
//   buildDeck = (counts) => makeDeck(areas, links, counts, cuts)
//
// Every place links to the rest of its neighbourhood (except in the `transport` group). Codes starting with "$" are
// transport: they link places but cannot start or end a route.
import { basename, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

export function makeDeck(areas, links, counts = {}, cuts = []) {
  const tiles = new Map();
  for (const [area, places] of Object.entries(areas)) {
    for (const [code, name, size, count, only] of places) {
      if (tiles.has(code)) throw new Error(`Duplicate code ${code}`);
      if (size !== 0.5 && size !== 1) throw new Error(`${code} has size ${size}`);
      if (only !== undefined && (size !== 0.5 || (only !== 'am' && only !== 'pm'))) throw new Error(`${code} only=${only}`);
      tiles.set(code, { code, name, size, count: counts[code] ?? count, only, area, borders: new Set() });
    }
  }
  const expand = (x) => (areas[x] ? areas[x].map((p) => p[0]) : [x]);
  const join = (a, b) => {
    if (!tiles.has(a) || !tiles.has(b)) throw new Error(`Unknown code in link ${a}–${b}`);
    if (a === b) return;
    tiles.get(a).borders.add(b);
    tiles.get(b).borders.add(a);
  };
  for (const [area, places] of Object.entries(areas)) {
    if (area === 'transport') continue;
    for (const [a] of places) for (const [b] of places) join(a, b);
  }
  for (const [x, y] of links) for (const a of expand(x)) for (const b of expand(y)) join(a, b);
  return cutLinks([...tiles.values()], cuts);
}

/** Removes the given place pairs' links from tiles in place (both directions) and returns the tiles. */
export function cutLinks(tiles, cuts) {
  const byCode = new Map(tiles.map((t) => [t.code, t]));
  for (const [a, b] of cuts) {
    if (!byCode.has(a) || !byCode.has(b)) throw new Error(`Unknown code in cut ${a}–${b}`);
    byCode.get(a).borders.delete(b);
    byCode.get(b).borders.delete(a);
  }
  return tiles;
}

/** Three templates with `full` full days each (0-based day indexes), spread out so full days rarely touch. */
export function templates(days, full) {
  const out = [];
  for (let t = 0; t < 3; t++) {
    const set = new Set();
    for (let k = 0; k < full; k++) {
      let d = Math.floor(((k + 0.5) * days) / full + (t * days) / full / 3) % days;
      while (set.has(d)) d = (d + 1) % days;
      set.add(d);
    }
    out.push([...set].sort((a, b) => a - b));
  }
  return out;
}

/** --name value pairs from the command line; a flag with no value is true. Bare words land in `_`. */
export function parseArgs(argv = process.argv.slice(2)) {
  const out = { _: [] };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (!a.startsWith('--')) out._.push(a);
    else if (argv[i + 1] !== undefined && !argv[i + 1].startsWith('--')) out[a.slice(2)] = argv[++i];
    else out[a.slice(2)] = true;
  }
  return out;
}

/** Whether the module at `url` is the script node was started with. */
export function isMain(url) {
  return process.argv[1] !== undefined && pathToFileURL(resolve(process.argv[1])).href === url;
}

/** A deck module's file: a bare name ("berlin") is tools/decks/berlin.mjs; anything else is a path. */
export function deckFile(nameOrPath) {
  if (/^[\w-]+$/.test(nameOrPath)) return fileURLToPath(new URL(`./${nameOrPath}.mjs`, import.meta.url));
  return resolve(nameOrPath);
}

/** Imports a deck module by name or path; `name` is its file name without .mjs. */
export async function loadDeck(nameOrPath) {
  const file = deckFile(nameOrPath);
  const mod = await import(`${pathToFileURL(file).href}?t=${Date.now()}`);
  return { ...mod, file, name: basename(file, '.mjs') };
}

/**
 * The numbers of full days per template worth tuning, to save balance.mjs coarse runs that won't be kept. The
 * registered decks (DestinationDecks.cs), tuned near the target, settled on about one full day per 2·P full-day places
 * (Berlin 12 → 2, Spain 25 → 3, Germany 38 → 4, France 45 → 5), so only the counts within 1.5 of that are tried,
 * from 2 up to 6 and below the trip length, among those the sizing rules allow with every place at `maxCopies`.
 * A deck too small for 2 gets 1, which still gives three distinct templates.
 */
export function fullDayCandidates(tiles, days, players = 4, maxCopies = 4) {
  const count = (f) => tiles.filter(f).length;
  const full = count((t) => t.size === 1), half = count((t) => t.size === 0.5);
  const only = Math.max(count((t) => t.only === 'am'), count((t) => t.only === 'pm'));
  const fits = (f) =>
    full * maxCopies >= 2 * players * f &&
    half * maxCopies >= 1.5 * players * 2 * (days - f) &&
    only <= players * (days - f); // at 1 copy each
  const top = Math.min(6, days - 1);
  const allowed = [];
  for (let f = 2; f <= top; f++) if (fits(f)) allowed.push(f);
  if (!allowed.length) return fits(1) ? [1] : [];
  const suits = Math.min(top, Math.max(2, full / (2 * players)));
  const near = allowed.filter((f) => Math.abs(f - suits) <= 1.5);
  return near.length ? near : allowed;
}

/**
 * The sizing rules GeographyGame.Games.Tests/DestinationDeckTests.cs checks for 4 players (design/half-day-rules.md).
 * Returns the broken ones as text; empty when the deck fits.
 */
export function sizingProblems(tiles, days, full, players = 4) {
  const sum = (f) => tiles.filter(f).reduce((a, t) => a + t.count, 0);
  const halfSlots = 2 * (days - full);
  const problems = [];
  const fullTiles = sum((t) => t.size === 1), halfTiles = sum((t) => t.size === 0.5);
  if (fullTiles < 2 * players * full) problems.push(`${fullTiles} full tiles, need ${2 * players * full}`);
  if (halfTiles - players * halfSlots < (players * halfSlots) / 2) problems.push(`${halfTiles} half tiles, need ${players * halfSlots * 1.5}`);
  for (const slot of ['am', 'pm']) {
    const n = sum((t) => t.only === slot);
    if (n > players * (days - full)) problems.push(`${n} ${slot.toUpperCase()}-only tiles, at most ${players * (days - full)}`);
  }
  return problems;
}
