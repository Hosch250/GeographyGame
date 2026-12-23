// Gives an empire deck's tiles the copies that make it play like a continent, then writes its C# deck.
//   node balance.mjs greece431 [byz1025 ...] [--games 2000] [--coarse 300] [--seed 11] [--no-swap] [--level L]
//                    [--window -1,0,1] [--dry-run]
//
// As ../retune.mjs: a quick pass (--coarse 150 --games 500 --no-swap --dry-run) finds the level, then --level L skips
// the coarse search and plays --window levels around it at full length. Run several decks at once as separate
// processes; one process plays one deck at a time.
//
// The measure is the continents' own (../continent.mjs, ../simulate.mjs with 5 days and no full days), and the targets
// the city decks' (../retune.mjs): a mean of 0.75 reshuffles before a win with 4 players, mean + 1 SD near 1.6, under
// 0.5% of games stalled.
//
// As the continents and the country retune (design/country-deck-retune.md): no tile has more than MAX (2) copies,
// seas and rivers included, and second copies are at most a third of the deck's cards. Every tile starts at one copy; tiles are ranked by their links (../autotune.mjs rank), and
// level k gives the top k a second copy. The level is binary-searched on the mean and stalls, its neighbours played at
// full length, then a second copy moves from a hub to a poorly linked tile where that helps. A deck that misses the
// target at the top level is short of places: give it more provinces (or, for a history deck that can't have them,
// accept it off target). The copies go into the module's rows; then export-cs.mjs runs.
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { rank } from '../autotune.mjs';
import { createSimulator } from '../simulate.mjs';
import { makeEmpire } from './empirelib.mjs';
import { exportEmpire } from './export-cs.mjs';
import { score, TARGET } from '../retune.mjs';

export const MAX = 2;
/** The most tiles of a deck of n that may have a second copy: extra copies at most a third of the deck's cards. */
export const multiCap = (n) => Math.floor(n / 2);
// DeckTests.DeckIsBigEnoughForFourPlayers: a full hand each, a tile on each discard pile, and a few to draw
const FLOOR = 4 * 10 + 3 + 6;

export async function balanceEmpire(name, { games = 2000, coarse = 300, seed = 11, swap = true, level: given, window = [-2, -1, 0, 1, 2], log = console.log } = {}) {
  const file = fileURLToPath(new URL(`./${name}.mjs`, import.meta.url));
  const mod = await import(`${pathToFileURL(file).href}?t=${Date.now()}`);
  const base = makeEmpire(mod);
  const ladder = rank(base.map((t) => ({ ...t, count: 1 })));
  const n = ladder.length;
  const top = multiCap(n);

  // level k: the top k tiles have a second copy, the rest one
  const countsAt = (level) => Object.fromEntries(ladder.map((t, i) => [t.code, i < level ? 2 : 1]));
  const size = (counts) => Object.values(counts).reduce((a, c) => a + c, 0);
  const buildDeck = (counts) => base.map((t) => ({ ...t, size: 0.5, count: counts?.[t.code] ?? 1, borders: new Set(t.borders) }));
  const quick = createSimulator({ buildDeck, days: 5, games: coarse, seed });
  const sim = createSimulator({ buildDeck, days: 5, games, seed });
  const rate = (s) => s.stalled / s.games;
  const tooHard = (s) => !s || rate(s) >= TARGET.stall || s.mean > TARGET.mean;
  const fmt = (s) => `mean ${s.mean.toFixed(2)}, mean+sd ${s.meanPlusSd.toFixed(2)}, stalled ${s.stalled}/${s.games}, deck ${s.total}`;
  const play = (stats, counts) => (size(counts) < FLOOR ? null : stats.stats(0, counts));

  let start = given;
  if (start === undefined) {
    const tried = new Map();
    const at = (level) => tried.get(level) ?? tried.set(level, play(quick, countsAt(level))).get(level);
    let lo = 0, hi = top;
    while (lo <= hi) {
      const mid = Math.floor((lo + hi) / 2);
      if (tooHard(at(mid))) lo = mid + 1;
      else hi = mid - 1;
    }
    start = [...tried].filter(([, s]) => s).sort((a, b) => score(a[1]) - score(b[1]))[0]?.[0] ?? top;
  }
  let best = null;
  for (const d of window) {
    const level = start + d;
    if (level < 0 || level > top) continue;
    const counts = countsAt(level);
    const s = play(sim, counts);
    if (!s) continue;
    log(`  ${name} level ${level}: ${fmt(s)}`);
    if (!best || score(s) < score(best.s)) best = { level, counts, s };
  }
  if (!best) {
    const most = size(countsAt(top));
    log(`  ${name}: ${n} tiles make at most ${most} cards, under the ${FLOOR} four players need`);
    return { file, ok: false, short: FLOOR - most, n, top };
  }

  // Swaps: a second copy moves from a hub to a poorly linked tile (fewer stalls, a harder deck), same size.
  for (let pass = 0; swap && pass < 8 && score(best.s) > 0.1; pass++) {
    const low = [...ladder].reverse().filter((t) => best.counts[t.code] < MAX).slice(0, 8);
    const high = ladder.filter((t) => best.counts[t.code] > 1).slice(0, 8);
    let moved = false;
    for (const a of low) {
      for (const b of high) {
        const counts = { ...best.counts, [a.code]: 2, [b.code]: 1 };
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
  const { s, level, counts } = best;
  const ok = rate(s) < TARGET.stall && Math.abs(s.mean - TARGET.mean) <= 0.15;
  const multi = Object.values(counts).filter((c) => c > 1).length;
  const summary = `mean + 1 SD of reshuffles before a win is ${s.meanPlusSd.toFixed(1)} (mean ${s.mean.toFixed(2)}), ${s.stalled} of ${s.games} stalled (continent measure: 5 days, no full days, seed ${seed}, 4 players); ${multi} of ${n} tiles have 2 copies`;
  return { file, counts, summary, ok, level, s, n, top, multi };
}

/** Writes the copies into the province rows ([code, name, copies, ...]) and the summary into meta. */
export function saveEmpire(file, counts, summary) {
  let src = readFileSync(file, 'utf8');
  for (const [code, count] of Object.entries(counts)) {
    src = src.replace(new RegExp(`(\\[\\s*'${code.replace('$', '\\$')}',\\s*'(?:[^'\\\\]|\\\\.)*',\\s*)\\d+`), `$1${count}`);
  }
  if (/summary: '[^']*'/.test(src)) src = src.replace(/summary: '[^']*'/, `summary: '${summary}'`);
  else src = src.replace(/(export const meta = \{[^}]*?)(,?\s*\};)/, (_, head, tail) => `${head}, summary: '${summary}'${tail.replace(/^,/, '')}`);
  writeFileSync(file, src);
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const args = { _: [] };
  for (let i = 2; i < process.argv.length; i++) {
    const a = process.argv[i];
    if (a.startsWith('--')) args[a.slice(2)] = process.argv[i + 1]?.startsWith('--') || i + 1 >= process.argv.length ? true : process.argv[++i];
    else args._.push(a);
  }
  for (const name of args._) {
    const r = await balanceEmpire(name, {
      games: Number(args.games ?? 2000), coarse: Number(args.coarse ?? 300), seed: Number(args.seed ?? 11), swap: !args['no-swap'],
      level: args.level !== undefined ? Number(args.level) : undefined,
      window: args.window ? String(args.window).split(',').map(Number) : undefined,
    });
    if (!r.counts) {
      console.log(`${name}: TOO FEW PLACES: ${r.short} cards short with ${r.n} tiles`);
      continue;
    }
    console.log(`${name}: level ${r.level} of ${r.top}${r.ok ? '' : ' (OFF TARGET)'}: ${r.summary}`);
    if (args['dry-run']) continue;
    saveEmpire(r.file, r.counts, r.summary);
    await exportEmpire(name);
  }
}
