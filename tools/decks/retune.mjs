// Balances a city deck to two targets at once: a mean of 0.75 reshuffles before a win and a mean + 1 SD of 1.6, with
// fewer than 0.5% of games stalled.
//   node retune.mjs <deck> [...] [--games 2000] [--coarse 300] [--seed 11] [--full 2,3] [--max 4] [--base 2] [--no-swap]
//                   [--level L --full F] [--window -1,0,1] [--dry-run] [--no-export]
//
// --level with a single --full skips the coarse search (step 1) and plays --window levels around L: the deep pass
// after a quick one found the spot.
//
// --base 1 --max 2 starts every place at one copy and gives second copies to the best-linked places only (the country
// retune in design/country-deck-retune.md); --no-swap then keeps step 3b from moving copies to poorly linked places.
//
// 1. For each number of full days the deck can be sized for (fullDayCandidates, plus 1–4 where they fit), it
//    binary-searches the copy ladder (autotune.mjs): a level is too hard when it stalls more than the limit or its
//    mean is over 0.75.
// 2. It plays the levels around the best few at full length and keeps the one that misses least: the miss of the mean
//    relative to its target, plus a quarter of that of mean + 1 SD (the mean and stalls matter most); a level over the stall limit only wins when none
//    is under it.
// 3. It then tries one copy more or less on single places, keeping each change that brings the deck closer.
// 3b. Then it moves copies from hubs to poorly linked places where that helps (fewer stalls, a harder deck).
// 4. It checks what DestinationDeckTests checks, writes the counts, full days and summary into the module, and
//    exports the C# deck (balance.mjs saveBalance).
//
// It prints one line of JSON per deck, starting "RESULT ", for scripts that collect them.
import { countsAt, rank } from './autotune.mjs';
import { saveBalance, unreachable, winningRoute } from './balance.mjs';
import { fullDayCandidates, isMain, loadDeck, parseArgs, sizingProblems, templates } from './lib.mjs';
import { createSimulator } from './simulate.mjs';

const PLAYERS = 4;
export const TARGET = { mean: 0.75, mps: 1.6, stall: 0.005 };

const rate = (s) => s.stalled / s.games;
/** How far stats miss both targets; a stall rate over the limit costs 10 more, so it loses to any level under it. */
export const score = (s) =>
  !s || !Number.isFinite(s.meanPlusSd) ? Infinity
    : (rate(s) >= TARGET.stall ? 10 + 100 * rate(s) : 0) + Math.abs(s.mean - TARGET.mean) / TARGET.mean + 0.25 * Math.abs(s.meanPlusSd - TARGET.mps) / TARGET.mps;
const tooHard = (s) => !s || !Number.isFinite(s.meanPlusSd) || rate(s) >= TARGET.stall || s.mean > TARGET.mean;
/** Close enough to the targets that a leaner deck (fewer extra copies) is worth more than a closer fit. */
const near = (s) => !!s && Number.isFinite(s.meanPlusSd) && rate(s) < TARGET.stall && Math.abs(s.mean - TARGET.mean) <= 0.1 && Math.abs(s.meanPlusSd - TARGET.mps) <= 0.8;
// Stops a sample once it has stalled four times the target rate (at least 3 games): it is off target either way.
const early = (games) => ({ stopStalls: Math.max(3, Math.ceil(4 * TARGET.stall * games)) });
const fmt = (s) => (s ? `mean ${s.mean.toFixed(2)}, mean+sd ${s.meanPlusSd.toFixed(2)}, stalled ${(100 * rate(s)).toFixed(1)}%` : 'breaks the sizing rules');

/**
 * Counts at a ladder level (autotune.mjs countsAt), repaired when the level is short of full-day tiles: the least-copied
 * full-day places get one more copy each until there are enough, and AM-only and PM-only copies are trimmed to the
 * half-day slots left, so a deck with few full-day places is not forced up the ladder (and made easy) just to size them.
 */
export function sizedCounts(tiles, ladder, level, { days, full, players, max, base = 2 }) {
  const counts = countsAt(tiles, ladder, level, { days, full, players, max, base });
  if (counts || !full) return counts;
  const raw = countsAt(tiles, ladder, level, { days, full: 0, players, max, base }) ?? {};
  if (!Object.keys(raw).length) return null;
  const fulls = tiles.filter((t) => t.size === 1);
  const need = 2 * players * full;
  let have = fulls.reduce((a, t) => a + raw[t.code], 0);
  while (have < need) {
    const t = fulls.filter((x) => raw[x.code] < max).sort((a, b) => raw[a.code] - raw[b.code])[0];
    if (!t) return null;
    raw[t.code]++;
    have++;
  }
  // AM-only and PM-only copies are capped by the half-day slots that are left: trim the least useful first
  const limit = players * (days - full);
  for (const slot of ['am', 'pm']) {
    const only = ladder.filter((t) => t.only === slot);
    let total = only.reduce((a, t) => a + raw[t.code], 0);
    while (total > limit) {
      const top = Math.max(...only.map((t) => raw[t.code]));
      if (top <= 1) return null;
      raw[only.findLast((t) => raw[t.code] === top).code]--;
      total--;
    }
  }
  return sizingProblems(tiles.map((t) => ({ ...t, count: raw[t.code] })), days, full, players).length ? null : raw;
}

export async function retune(name, opts = {}) {
  const { games = 2000, coarse = 300, seed = 11, max = 4, base = 2, swap = true, dryRun = false, noExport = false, log = console.log } = opts;
  const mod = await loadDeck(name);
  const { meta, buildDeck } = mod;
  const days = meta.tripDays ?? 8;
  const tiles = buildDeck();
  const ladder = rank(tiles);
  const n = ladder.length;
  const hasFull = tiles.some((t) => t.size === 1);
  const fits = (f) => sizedCounts(tiles, ladder, (max - base) * n, { days, full: f, players: PLAYERS, max, base }) !== null;
  let options = opts.full ?? [...new Set([...fullDayCandidates(tiles, days, PLAYERS, max), 1, 2, 3, 4])].filter((f) => f < days && fits(f));
  if (!hasFull) options = [0];
  options.sort((a, b) => a - b);
  log(`== ${name}: ${n} places, ${days} days; full days [${options}]`);

  // --max-dup: no count vector may have more than this share of extra copies (0.4 = 40%).
  const maxDup = opts.maxDup ?? 1;
  const dupShare = (counts) => { const size = Object.values(counts).reduce((a, c) => a + c, 0); return (size - n) / size; };
  const capped = (counts) => (counts && dupShare(counts) <= maxDup + 1e-9 ? counts : null);
  const sound = (counts, f) => {
    if (dupShare(counts) > maxDup + 1e-9) return false;
    const t = buildDeck(counts);
    if (sizingProblems(t, days, f, PLAYERS).length || unreachable(t).length) return false;
    return templates(days, f).every((tp) => winningRoute(t, days, tp) !== null);
  };

  // 1. Coarse binary search per number of full days.
  const quick = createSimulator({ buildDeck, days, players: PLAYERS, games: coarse, seed });
  const found = opts.level !== undefined && options.length === 1 ? [{ f: options[0], level: opts.level, s: null }] : [];
  for (const f of found.length ? [] : options) {
    const tried = new Map();
    const at = (level) => {
      if (!tried.has(level)) {
        const raw = sizedCounts(tiles, ladder, level, { days, full: f, players: PLAYERS, max, base });
        const counts = capped(raw);
        // over: sizable but past --max-dup, so the search must go down the ladder, not up
        tried.set(level, counts ? { ...quick.stats(f, counts, coarse, early(coarse)), counts } : raw ? { over: true } : null);
      }
      return tried.get(level);
    };
    let lo = base > 1 ? -n : 0, hi = (max - base) * n;
    while (lo <= hi) {
      const mid = Math.floor((lo + hi) / 2);
      const r = at(mid);
      if (!r?.over && tooHard(r)) lo = mid + 1;
      else hi = mid - 1;
    }
    const best = [...tried].filter(([, s]) => s && !s.over).sort((a, b) => score(a[1]) - score(b[1]))[0];
    if (!best) continue;
    log(`  full days ${f}: level ${best[0]}, ${fmt(best[1])} at ${coarse} games`);
    found.push({ f, level: best[0], s: best[1], counts: best[1].counts });
  }
  if (!found.length) throw new Error(`${name}: no number of full days can be sized`);
  // --coarse-only: stop after the coarse search, with the best number of full days and its level, to seed a deep pass.
  if (opts.coarseOnly) {
    const dupOf1 = (counts) => { const size = Object.values(counts).reduce((a, c) => a + c, 0); return (size - n) / size; };
    const rank1 = (x) => (opts.lean && x.counts ? (near(x.s) ? dupOf1(x.counts) : 1 + score(x.s)) : score(x.s));
    const top = found.sort((a, b) => rank1(a) - rank1(b))[0];
    log('RESULT ' + JSON.stringify({ name, f: top.f, level: top.level, mean: top.s?.mean, mps: top.s?.meanPlusSd, stall: top.s ? rate(top.s) : null, coarse: true }));
    return { name, f: top.f, level: top.level, ok: true };
  }

  // 2. Full-length games around the best levels of the two best numbers of full days.
  const sim = createSimulator({ buildDeck, days, players: PLAYERS, games, seed });
  // With --lean, a level near the targets is ranked by its share of extra copies, the fewest first.
  const dupOf = (counts) => { const size = Object.values(counts).reduce((a, c) => a + c, 0); return (size - n) / size; };
  const pick = (s, counts) => (opts.lean && counts ? (near(s) ? dupOf(counts) : 1 + score(s)) : score(s));
  let best = null;
  // The runner-up is played only if its coarse sample is not far off: stalled games are the slowest to play.
  const ranked = found.sort((a, b) => pick(a.s, a.counts) - pick(b.s, b.counts)).slice(0, 2);
  for (const { f, level } of ranked.filter((x, i) => i === 0 || !x.s || rate(x.s) < 3 * TARGET.stall)) {
    for (const d of opts.window ?? [-2, -1, 0, 1, 2, 3]) {
      const counts = capped(sizedCounts(tiles, ladder, level + d, { days, full: f, players: PLAYERS, max, base }));
      if (!counts) continue;
      const s = sim.stats(f, counts, games, early(games));
      log(`  full days ${f} level ${level + d}: ${fmt(s)}`);
      if ((!best || pick(s, counts) < pick(best.s, best.counts)) && sound(counts, f)) best = { f, level: level + d, counts, s };
    }
  }
  if (!best) throw new Error(`${name}: no level near the targets passes the deck checks`);

  // 3. One copy more or less on single places.
  const tryOne = (dir) => {
    const pool = [...ladder].reverse().filter((t) => (dir > 0 ? best.counts[t.code] < max : best.counts[t.code] > 1));
    const k = Math.min(opts.tries ?? 10, pool.length);
    for (let i = 0; i < k; i++) {
      const t = pool[Math.floor((i * pool.length) / k)];
      const counts = { ...best.counts, [t.code]: best.counts[t.code] + dir };
      if (!sound(counts, best.f)) continue;
      const s = sim.stats(best.f, counts, games, early(games));
      if (score(s) < score(best.s)) {
        log(`  ${t.code} ${dir > 0 ? '+1' : '-1'}: ${fmt(s)}`);
        best = { ...best, counts, s, level: `${best.level}${dir > 0 ? '+' : '-'}${t.code}` };
        return true;
      }
    }
    return false;
  };
  for (let pass = 0; pass < (opts.tweaks ?? 4) && score(best.s) > 0.1; pass++) {
    const dir = tooHard(best.s) ? 1 : -1;
    if (!tryOne(dir) && !tryOne(-dir)) break;
  }

  // Swaps: a copy more on a poorly linked place (fewer stalls) and one fewer on a hub (a harder deck), same size.
  for (let pass = 0; swap && pass < 6 && score(best.s) > 0.1; pass++) {
    const low = [...ladder].reverse().filter((t) => best.counts[t.code] < max).slice(0, 6);
    const high = ladder.filter((t) => best.counts[t.code] > 1).slice(0, 6);
    let moved = false;
    for (const a of low) {
      for (const b of high) {
        if (a.code === b.code) continue;
        const counts = { ...best.counts, [a.code]: best.counts[a.code] + 1, [b.code]: best.counts[b.code] - 1 };
        if (!sound(counts, best.f)) continue;
        const s = sim.stats(best.f, counts, games, early(games));
        if (score(s) < score(best.s)) {
          log(`  ${a.code} +1, ${b.code} -1: ${fmt(s)}`);
          best = { ...best, counts, s, level: `${best.level}+${a.code}-${b.code}` };
          moved = true;
          break;
        }
      }
      if (moved) break;
    }
    if (!moved) break;
  }
  const s = best.s;
  const ok = rate(s) < TARGET.stall && Math.abs(s.mean - TARGET.mean) <= 0.15 && Math.abs(s.meanPlusSd - TARGET.mps) <= 0.8;
  log(`  chosen: ${best.f} full days, level ${best.level}: ${fmt(s)}${ok ? '' : '  (OFF TARGET)'}`);
  const summary = `mean + 1 SD of reshuffles before a win is ${s.meanPlusSd.toFixed(1)} (mean ${s.mean.toFixed(2)}, ` +
    `${(100 * rate(s)).toFixed(1)}% of games stalled; ${games.toLocaleString('en-US')} games, seed ${seed}, set-aside-first deal, AM/PM slots)`;
  if (!dryRun) await saveBalance(name, { days, fullDays: best.f, counts: best.counts, cuts: mod.cuts, summary }, { noExport, log });
  const size = buildDeck(best.counts).reduce((a, t) => a + t.count, 0);
  const extra = size - n;
  if (extra > size / 3) log(`  NOTE: ${extra} of ${size} tiles (${Math.round((100 * extra) / size)}%) are extra copies, over a third`);
  const result = { name, f: best.f, level: best.level, mean: s.mean, mps: s.meanPlusSd, stall: rate(s), ok, size, places: n, dup: extra / size };
  log('RESULT ' + JSON.stringify(result));
  return result;
}

if (isMain(import.meta.url)) {
  const args = parseArgs();
  // city decks aim harder: --mean 1 (mean+sd scales with it unless --mps is given)
  if (args.mean !== undefined) {
    const k = Number(args.mean) / TARGET.mean;
    TARGET.mean = Number(args.mean);
    TARGET.mps = args.mps !== undefined ? Number(args.mps) : +(TARGET.mps * k).toFixed(2);
  }
  let failed = false;
  for (const deck of args._) {
    try {
      const r = await retune(deck, {
        games: Number(args.games ?? 2000), coarse: Number(args.coarse ?? 300), seed: Number(args.seed ?? 11),
        full: args.full ? String(args.full).split(',').map(Number) : undefined, tweaks: args.tweaks !== undefined ? Number(args.tweaks) : undefined, level: args.level !== undefined ? Number(args.level) : undefined, window: args.window ? String(args.window).split(',').map(Number) : undefined,
        max: Number(args.max ?? 4), base: Number(args.base ?? 2), swap: !args['no-swap'], lean: !!args.lean, coarseOnly: !!args['coarse-only'], maxDup: args['max-dup'] !== undefined ? Number(args['max-dup']) : undefined, tries: args.tries !== undefined ? Number(args.tries) : undefined,
        dryRun: Boolean(args['dry-run']), noExport: Boolean(args['no-export']),
      });
      if (!r.ok) failed = true;
    } catch (e) {
      console.error(`${deck}: ${e.message}`);
      console.log('RESULT ' + JSON.stringify({ name: deck, error: e.message }));
      failed = true;
    }
  }
  process.exit(failed ? 1 : 0);
}
