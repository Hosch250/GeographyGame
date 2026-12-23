// Balances route decks (trails and journeys) and writes their C# decks.
//   node balance.mjs incatrail [silkroad ...] [--target 6.5] [--cap 400] [--games 1000] [--coarse 200] [--seed 11]
//                    [--no-cut] [--measure mps|mean] [--dry-run]
//
// --measure mean balances the mean of reshuffles instead of mean + 1 SD (node balance.mjs x --measure mean --target 0.75).
//
// The target is the city and country decks' measure (../balance.mjs), set a little harder: mean + 1 SD of reshuffles
// before a win with 4 players is 6-7 (--target 6.5, within 0.5; city decks aim at 5). A game still going after --cap
// rounds counts as stalled; a balanced deck has none.
//
// 1. Copies. Places are ranked by how many links they have, and copy counts move along a ladder from the counts in
//    the module: level k > 0 gives the top k places one more copy (then a second more, up to 4); level k < 0 takes the
//    bottom |k| down by one (not below 1). The finishes always have one copy per player between them. Fewer copies
//    make a smaller deck and a scarcer route, so more reshuffles. Weather copies don't move. A deck never drops below
//    4 routes' worth of tiles and 3 more (RouteDeckTests).
// 2. Cuts (not with --no-cut, which keeps every link and settles for the hardest copies). If the deck is still too easy at the hardest copies that never stall, links are cut, densest first (the
//    pair whose two places have the most links between them), a batch at a time, never one that leaves a place
//    unplayable or the empty route unfinishable, until the deck at its module copies reaches the target; then step 1
//    runs again on the cut deck.
//
// The copies go in the module's `copies` export, the cuts in its `cuts` export (routelib.loadRoute applies them),
// and the summary in meta; then export-cs.mjs writes GeographyGame.Games/Decks/<ClassName>.cs.
import { readFileSync, writeFileSync } from 'node:fs';
import { exportRoute } from './export-cs.mjs';
import { createRouteSim } from './simulate.mjs';
import { deckProblems, isMain, loadRoute, parseArgs, slotsOf, withCuts } from './routelib.mjs';

const PLAYERS = 4;

export async function balanceRoute(name, { target = 6.5, cap = 400, games = 1000, coarse = 200, seed = 11, cut = true, measure = 'mps', log = console.log } = {}) {
  const mod = await loadRoute(name);
  const slots = slotsOf(mod);
  // cuts already in the module are applied by mod.buildDeck; `added` are the ones made here
  const added = [];
  const build = (counts) => withCuts(mod.buildDeck(counts), added);
  const base = mod.buildDeck();
  const own = new Map(base.map((t) => [t.code, t.count]));
  const n = base.filter((t) => !t.weatherDay).length;

  const countsAt = (level) => {
    const ranked = build().filter((t) => !t.weatherDay).sort((a, b) => b.borders.size - a.borders.size || a.code.localeCompare(b.code));
    const counts = {};
    ranked.forEach((t, i) => {
      let c = own.get(t.code);
      if (level > i) c += Math.ceil((level - i) / n);
      if (level < 0 && i >= n + level) c -= 1;
      counts[t.code] = Math.max(1, Math.min(4, c));
    });
    const finishes = ranked.filter((t) => t.kinds.includes('finish'));
    for (let k = 0; finishes.length && finishes.reduce((a, t) => a + counts[t.code], 0) < PLAYERS; k++) counts[finishes[k % finishes.length].code]++;
    return counts;
  };

  // RouteDeckTests: a deck holds at least 4 routes' worth of tiles and 3 more, so a level under that is never used
  const floor = PLAYERS * slots.length + 3;
  const big = (level) => build(countsAt(level)).reduce((a, t) => a + t.count, 0) >= floor;

  const run = (counts, g) => createRouteSim({ buildDeck: build, slots, games: g, seed, cap }).stats(counts, g);
  const say = (what, s) => log(`  ${name} ${what}: shuffles ${s.shuffles.toFixed(2)} (mean ${s.reshuffles.toFixed(2)}), ${s.mean.toFixed(0)} rounds, ${s.lifts.toFixed(1)} put back, stalled ${s.stalled}/${s.games}`);
  // the measure balanced: mean + 1 SD of reshuffles (mps), or their mean (mean)
  const val = (s) => (measure === 'mean' ? s.reshuffles : s.shuffles);
  const miss = (s) => Math.abs(val(s) - target);

  /** The level nearest the target that never stalls, at `g` games: { level, s }. */
  const tune = (g) => {
    const tried = new Map();
    const at = (level) => {
      if (!tried.has(level)) {
        const s = run(countsAt(level), g);
        tried.set(level, s);
        say(`level ${level}`, s);
      }
      return tried.get(level);
    };
    // the hardest level that never stalls and keeps the deck big enough: stalling falls as copies rise
    let lo = -n, hi = 3 * n, hardest = 3 * n;
    while (lo <= hi) {
      const mid = Math.floor((lo + hi) / 2);
      if (big(mid) && at(mid).stalled === 0) {
        hardest = mid;
        hi = mid - 1;
      } else lo = mid + 1;
    }
    if (val(at(hardest)) <= target) return { level: hardest, s: at(hardest) };
    // shuffles fall as copies rise: the lowest level at or under the target, or the one before it if that is nearer
    lo = hardest;
    hi = 3 * n;
    let under = 3 * n;
    while (lo <= hi) {
      const mid = Math.floor((lo + hi) / 2);
      if (val(at(mid)) <= target) {
        under = mid;
        hi = mid - 1;
      } else lo = mid + 1;
    }
    const pick = [under, under - 1].filter((l) => l >= hardest).sort((a, b) => miss(at(a)) - miss(at(b)))[0];
    return { level: pick, s: at(pick) };
  };

  let r = tune(coarse);
  if (cut && val(r.s) < target - (measure === 'mean' ? 0.15 : 0.5)) {
    log(`  ${name}: too easy at every copy count that never stalls (${measure} ${val(r.s).toFixed(2)}); cutting links`);
    const sound = (extra) => !deckProblems(withCuts(build(), extra), slots).length;
    for (let step = 0; step < 80; step++) {
      const tiles = build();
      const byCode = new Map(tiles.map((t) => [t.code, t]));
      const pairs = [];
      for (const t of tiles) for (const b of t.borders) if (t.code < b) pairs.push([t.code, b, t.borders.size + byCode.get(b).borders.size]);
      pairs.sort((x, y) => y[2] - x[2] || x[0].localeCompare(y[0]) || x[1].localeCompare(y[1]));
      const batch = Math.max(2, Math.round(pairs.length * 0.05));
      const chosen = [];
      for (const [a, b] of pairs) {
        if (chosen.length >= batch) break;
        if (sound([...chosen, [a, b]])) chosen.push([a, b]);
      }
      if (!chosen.length) {
        log(`  ${name}: no link can be cut without breaking the deck`);
        break;
      }
      added.push(...chosen);
      const s = run(countsAt(0), coarse);
      say(`${added.length} cuts`, s);
      if (val(s) >= target - (measure === 'mean' ? 0.05 : 0.25)) break;
    }
    r = tune(coarse);
  }

  // check at full size; a level that stalls there steps up until it doesn't
  let level = r.level;
  let s = run(countsAt(level), games);
  say(`level ${level} at ${games}`, s);
  while (s.stalled > 0 && level < 3 * n) {
    level++;
    s = run(countsAt(level), games);
    say(`level ${level} at ${games}`, s);
  }
  const counts = countsAt(level);
  const cuts = [...mod.cuts, ...added];
  const problems = deckProblems(build(counts), slots);
  // without cuts, a deck still too easy at its fewest copies is kept as it is, and its summary says so
  const within = measure === 'mean' ? 0.15 : 0.5;
  const quick = miss(s) > within && val(s) < target;
  if (miss(s) > within && !quick) problems.push(`${measure} ${val(s).toFixed(2)} is more than ${within} from ${target}`);
  if (s.stalled) problems.push(`${s.stalled} of ${games} games stall`);
  const summary = `mean + 1 SD of reshuffles before a win is ${s.shuffles.toFixed(1)} (mean ${s.reshuffles.toFixed(2)}); a game averages ${s.mean.toFixed(0)} rounds and ${s.lifts.toFixed(1)} tiles put back (${games.toLocaleString('en-US')} games, seed ${seed}, 4 players)${quick ? `; quicker than the ${target} ${measure === 'mean' ? 'mean' : 'target'} even at its fewest copies` : ''}`;
  log(`${name}: level ${level}, ${added.length} new cuts, ${summary}${problems.length ? ` PROBLEMS ${problems.join('; ')}` : ''}`);
  return { mod, counts, cuts, summary, s, problems };
}

/** Writes the copies, cuts and summary into the route module. */
export function saveBalance(file, counts, cuts, summary) {
  let src = readFileSync(file, 'utf8');
  const nl = src.includes('\r\n') ? '\r\n' : '\n';
  const rows = Object.entries(counts).map(([c, n]) => `'${c}': ${n}`);
  const lines = [];
  for (let i = 0; i < rows.length; i += 10) lines.push('  ' + rows.slice(i, i + 10).join(', ') + ',');
  const copyBlock = `// Copies balance.mjs settled on; they override the counts in the rows above.${nl}export const copies = {${nl}${lines.join(nl)}${nl}};${nl}`;
  const cutRows = [];
  for (let i = 0; i < cuts.length; i += 8) cutRows.push('  ' + cuts.slice(i, i + 8).map(([a, b]) => `['${a}', '${b}']`).join(', ') + ',');
  const cutBlock = `// Links balance.mjs cut to make the deck hard enough (routelib.loadRoute applies them).${nl}export const cuts = [${cuts.length ? `${nl}${cutRows.join(nl)}${nl}` : ''}];${nl}`;
  const existingCopies = /(?:\/\/ Copies balance\.mjs[^\r\n]*\r?\n)?export const copies = \{[\s\S]*?\};\r?\n/;
  const existingCuts = /(?:\/\/ Links balance\.mjs[^\r\n]*\r?\n)?export const cuts = \[[\s\S]*?\];\r?\n/;
  src = existingCopies.test(src) ? src.replace(existingCopies, () => copyBlock) : src.replace(/^export const buildDeck\b/m, () => `${copyBlock}${nl}export const buildDeck`);
  src = existingCuts.test(src) ? src.replace(existingCuts, () => cutBlock) : src.replace(/^export const buildDeck\b/m, () => `${cutBlock}${nl}export const buildDeck`);
  src = src.replace(/summary: '[^']*'/, () => `summary: '${summary.replaceAll("'", "\\'")}'`);
  writeFileSync(file, src);
}

if (isMain(import.meta.url)) {
  const args = parseArgs();
  for (const name of args._) {
    const r = await balanceRoute(name, {
      target: Number(args.target ?? 6.5), cap: Number(args.cap ?? 400),
      games: Number(args.games ?? 1000), coarse: Number(args.coarse ?? 200), seed: Number(args.seed ?? 11), cut: !args['no-cut'], measure: args.measure ?? 'mps',
    });
    if (args['dry-run']) continue;
    if (r.problems.length) {
      console.log(`${name}: not saved (${r.problems.join('; ')})`);
      continue;
    }
    saveBalance(r.mod.file, r.counts, r.cuts, r.summary);
    await exportRoute(name);
  }
}
