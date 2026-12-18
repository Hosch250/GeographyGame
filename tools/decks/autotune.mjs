// Finds copy counts that put mean + 1 SD of reshuffles-at-win near a target (default 5) for one deck.
//   node autotune.mjs --deck spain [--days-full 2,3] [--days 8] [--target 5] [--games 300] [--seed 11]
//
// Every place starts at 2 copies. Places are ranked by how useful a copy is (rank below), and the copy counts move
// along a ladder: level k > 0 gives the top k places a third copy, then (past every place) a fourth; level k < 0
// takes the bottom |k| places down to one copy. More copies make the deck easier, so k is binary-searched.
//
// AM/PM-only places count: a place that fits only one half of the day is worth half as much as one that fits either,
// both for itself and as a neighbour, and AM-only and PM-only copies are capped at players × split days (the deal
// rule in design/half-day-rules.md). A level that breaks the deck's sizing rules is treated as too hard.
//
// As a library: rank(tiles), countsAt(tiles, ladder, level, opts) and tune({ sim, buildDeck, full, target, ... }).
import { isMain, loadDeck, parseArgs, sizingProblems } from './lib.mjs';
import { createSimulator } from './simulate.mjs';

const flex = (t) => (t.only ? 0.5 : 1);

/** Places, most useful first: own slot flexibility times the flexibility of every place it links to. */
export function rank(tiles) {
  const byCode = new Map(tiles.map((t) => [t.code, t]));
  const score = (t) => flex(t) * [...t.borders].reduce((a, b) => a + flex(byCode.get(b)), 0);
  return [...tiles].sort((a, b) => score(b) - score(a) || a.code.localeCompare(b.code));
}

/**
 * Copy counts at a ladder level, or null if no counts at that level fit the sizing rules.
 * opts: { days, full, players, base = 2, min = 1, max = 4 }.
 */
export function countsAt(tiles, ladder, level, { days, full, players = 4, base = 2, min = 1, max = 4 }) {
  const n = ladder.length;
  const counts = {};
  ladder.forEach((t, i) => {
    let c = base;
    if (level > i) c += Math.ceil((level - i) / n);
    if (level < 0 && i >= n + level) c -= 1;
    counts[t.code] = Math.max(min, Math.min(max, c));
  });
  // AM-only and PM-only copies are capped: trim the least useful of the most-copied first.
  const limit = players * (days - full);
  for (const slot of ['am', 'pm']) {
    const only = ladder.filter((t) => t.only === slot);
    let total = only.reduce((a, t) => a + counts[t.code], 0);
    while (total > limit) {
      const top = Math.max(...only.map((t) => counts[t.code]));
      if (top <= min) return null;
      const victim = only.findLast((t) => counts[t.code] === top);
      counts[victim.code]--;
      total--;
    }
  }
  const sized = tiles.map((t) => ({ ...t, count: counts[t.code] }));
  return sizingProblems(sized, days, full, players).length ? null : counts;
}

/** Distance from the target; a level that cannot be dealt or sized is infinitely far. */
export const miss = (s, target) => (s && Number.isFinite(s.meanPlusSd) ? Math.abs(s.meanPlusSd - target) : Infinity);

/**
 * Stats for one set of counts, screened: `screen` games first, and the simulator's full game count only when that
 * lands within 2 of the target. Levels far from the target only steer the search, so a few games are enough for
 * them, and those are the slow ones (hard decks stall).
 */
export function screened(sim, full, counts, target, screen = 100) {
  if (!screen || screen >= sim.games) return sim.stats(full, counts);
  const quick = sim.stats(full, counts, screen);
  return miss(quick, target) > 2 ? quick : sim.stats(full, counts);
}

/**
 * Binary-searches the ladder level for one number of full days. Returns { level, counts, s, tried } for the level
 * closest to the target; `tried` maps every level looked at to its stats (null when the level does not fit).
 */
export function tune({ sim, buildDeck, full, target = 5, days = 8, players = 4, screen = 100, log = () => {} }) {
  const tiles = buildDeck();
  const ladder = rank(tiles);
  const n = ladder.length;
  const tried = new Map();
  const at = (level) => {
    if (!tried.has(level)) {
      const counts = countsAt(tiles, ladder, level, { days, full, players });
      const s = counts ? screened(sim, full, counts, target, screen) : null;
      tried.set(level, s && { ...s, counts });
      log(`  F=${full} level ${level}: ${s ? `mean+sd ${s.meanPlusSd.toFixed(2)} (stalled ${s.stalled}, undealt ${s.undealt})` : 'breaks the sizing rules'}`);
    }
    return tried.get(level);
  };
  let lo = -n, hi = 2 * n, best = null;
  while (lo <= hi) {
    const mid = Math.floor((lo + hi) / 2);
    const s = at(mid);
    if (!best || miss(s, target) < miss(best.s, target)) best = { level: mid, s };
    // Too hard, unplayable or too small: more copies. Too easy: fewer.
    if (!s || !Number.isFinite(s.meanPlusSd) || s.meanPlusSd > target) lo = mid + 1;
    else hi = mid - 1;
  }
  return { level: best.level, counts: best.s?.counts ?? null, s: best.s, tried, ladder };
}

if (isMain(import.meta.url)) {
  const args = parseArgs();
  const { buildDeck, meta } = await loadDeck(args.deck ?? 'peru');
  const days = Number(args.days ?? meta?.tripDays ?? 8);
  const target = Number(args.target ?? 5);
  const sim = createSimulator({ buildDeck, days, games: Number(args.games ?? 300), seed: Number(args.seed ?? 11) });
  for (const full of String(args['days-full'] ?? '2,3').split(',').map(Number)) {
    const r = tune({ sim, buildDeck, full, target, days, log: console.log });
    if (!r.s) {
      console.log(`== full days ${full}: no copy counts fit the sizing rules`);
      continue;
    }
    console.log(`== full days ${full}: best level ${r.level}`);
    console.log(`   counts ${JSON.stringify(r.counts)}`);
    sim.report(r.s);
  }
}
