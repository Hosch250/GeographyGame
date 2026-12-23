// Balances a continent deck (GeographyGame.Games/Decks/<Name>Deck.cs) to the targets of retune.mjs: a mean of 0.75
// reshuffles before a win, a mean + 1 SD near 1.6, and fewer than 0.5% of games stalled. Continents play 10 half-day
// slots (5 days, no full days).
//   node continent-tune.mjs SouthAmerica [Europe ...] [--games 2000] [--drop '$TA,$OH'] [--dry-run]  (--max caps copies, 4 by default; --transport-max caps
//   the "$" tiles, --max by default)
//
// Copies move along a ladder from the counts in the C# file: places are ranked by their links (autotune.mjs rank);
// level k > 0 gives the top k one more copy (then a second, up to 4), level k < 0 takes the bottom |k| down one (not
// below 1). The level is binary-searched on the mean and the stall rate, the neighbours are played at full length,
// single places get one copy more or less where that helps, copies move from hubs to poorly linked places where
// that helps, and the counts are written back into the C# file.
import { readFileSync, writeFileSync } from 'node:fs';
import { rank } from './autotune.mjs';
import { buildDeck as readContinent } from './continent.mjs';
import { isMain, parseArgs } from './lib.mjs';
import { score, TARGET } from './retune.mjs';
import { createSimulator } from './simulate.mjs';

const DAYS = 5, PLAYERS = 4;
// DeckTests.DeckIsBigEnoughForFourPlayers: a full hand each, a tile on each discard pile, and a few to draw
const FLOOR = PLAYERS * 10 + 3 + 6;
const small = (tiles) => tiles.reduce((a, t) => a + t.count, 0) < FLOOR;
const rate = (s) => s.stalled / s.games;
const tooHard = (s) => !s || rate(s) >= TARGET.stall || s.mean > TARGET.mean;
const fmt = (s) => `mean ${s.mean.toFixed(2)}, mean+sd ${s.meanPlusSd.toFixed(2)}, stalled ${(100 * rate(s)).toFixed(1)}%`;
const file = (name) => new URL(`../../GeographyGame.Games/Decks/${name}Deck.cs`, import.meta.url);

export function tuneContinent(name, { games = 2000, coarse = 300, seed = 11, drop = [], max = 4, transportMax = max, dryRun = false, log = console.log } = {}) {
  // --drop removes whole transport tiles (and every border to them) before tuning
  const base = readContinent(null, name).filter((t) => !drop.includes(t.code));
  for (const t of base) for (const d of drop) t.borders.delete(d);
  const own = new Map(base.map((t) => [t.code, t.count]));
  const ladder = rank(base);
  const n = ladder.length;
  const buildDeck = (counts = {}) => base.map((t) => ({ ...t, borders: new Set(t.borders), count: counts[t.code] ?? t.count }));
  const cap = (t) => (t.code.startsWith('$') ? transportMax : max);
  const countsAt = (level) => {
    const counts = {};
    ladder.forEach((t, i) => {
      let c = own.get(t.code);
      if (level > i) c += Math.ceil((level - i) / n);
      if (level < 0 && i >= n + level) c -= 1;
      counts[t.code] = Math.max(1, Math.min(cap(t), c));
    });
    return small(buildDeck(counts)) ? null : counts;
  };
  const quick = createSimulator({ buildDeck, days: DAYS, players: PLAYERS, games: coarse, seed });
  const sim = createSimulator({ buildDeck, days: DAYS, players: PLAYERS, games, seed });
  const s0 = sim.stats(0, countsAt(0) ?? undefined);
  log(`== ${name}: ${n} places; now ${fmt(s0)}`);

  const tried = new Map();
  const at = (level) => {
    if (!tried.has(level)) {
      const counts = countsAt(level);
      tried.set(level, counts ? quick.stats(0, counts) : null);
    }
    return tried.get(level);
  };
  let lo = -n, hi = 3 * n;
  while (lo <= hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (tooHard(at(mid))) lo = mid + 1;
    else hi = mid - 1;
  }
  const start = [...tried].filter(([, s]) => s).sort((a, b) => score(a[1]) - score(b[1]))[0][0];

  let best = null;
  for (const d of [-2, -1, 0, 1, 2]) {
    const counts = countsAt(start + d);
    if (!counts) continue;
    const s = sim.stats(0, counts);
    log(`  level ${start + d}: ${fmt(s)}`);
    if (!best || score(s) < score(best.s)) best = { counts, s, level: start + d };
  }
  for (let pass = 0; pass < 4 && score(best.s) > 0.1; pass++) {
    const dir = tooHard(best.s) ? 1 : -1;
    const pool = [...ladder].reverse().filter((t) => (dir > 0 ? best.counts[t.code] < cap(t) : best.counts[t.code] > 1));
    let moved = false;
    for (const t of pool.slice(0, 12)) {
      const counts = { ...best.counts, [t.code]: best.counts[t.code] + dir };
      if (small(buildDeck(counts))) continue;
      const s = sim.stats(0, counts);
      if (score(s) < score(best.s)) {
        log(`  ${t.code} ${dir > 0 ? '+1' : '-1'}: ${fmt(s)}`);
        best = { counts, s, level: `${best.level}${dir > 0 ? '+' : '-'}${t.code}` };
        moved = true;
        break;
      }
    }
    if (!moved) break;
  }
  // Swaps: a copy more on a poorly linked place (fewer stalls) and one fewer on a hub (a harder deck), same size.
  for (let pass = 0; pass < 8 && score(best.s) > 0.1; pass++) {
    const low = [...ladder].reverse().filter((t) => best.counts[t.code] < cap(t)).slice(0, 8);
    const high = ladder.filter((t) => best.counts[t.code] > 1).slice(0, 8);
    let moved = false;
    for (const a of low) {
      for (const b of high) {
        if (a.code === b.code) continue;
        const counts = { ...best.counts, [a.code]: best.counts[a.code] + 1, [b.code]: best.counts[b.code] - 1 };
        const s = sim.stats(0, counts);
        if (score(s) < score(best.s)) {
          log(`  ${a.code} +1, ${b.code} -1: ${fmt(s)}`);
          best = { counts, s, level: `${best.level}+${a.code}-${b.code}` };
          moved = true;
          break;
        }
      }
      if (moved) break;
    }
    if (!moved) break;
  }
  const s = best.s;
  const ok = rate(s) < TARGET.stall && Math.abs(s.mean - TARGET.mean) <= 0.15;
  log(`  chosen level ${best.level}: ${fmt(s)}${ok ? '' : '  (OFF TARGET)'}`);
  if (!dryRun) {
    const src = readFileSync(file(name), 'utf8');
    let out = src;
    for (const d of drop) {
      out = out.replace(new RegExp(String.raw`\s*new\("[^"]+", "${d.replace('$', '\\$')}", \d+, \[[^\]]*\]\),?`), '');
      out = out.replaceAll(`"${d}", `, '').replaceAll(`, "${d}"`, '');
    }
    out = out.replace(/(new\("[^"]+", "([^"]+)", )(\d+)(, \[)/g, (m, head, code, _c, tail) => (code in best.counts ? head + best.counts[code] + tail : m));
    writeFileSync(file(name), out);
    log(`  wrote ${name}Deck.cs`);
  }
  const result = { name, level: best.level, mean: s.mean, mps: s.meanPlusSd, stall: rate(s), ok, size: buildDeck(best.counts).reduce((a, t) => a + t.count, 0) };
  log('RESULT ' + JSON.stringify(result));
  return result;
}

if (isMain(import.meta.url)) {
  const args = parseArgs();
  const drop = args.drop ? String(args.drop).split(',') : [];
  for (const name of args._) tuneContinent(name, { games: Number(args.games ?? 2000), drop, max: Number(args.max ?? 4), transportMax: Number(args['transport-max'] ?? args.max ?? 4), dryRun: Boolean(args['dry-run']) });
}
