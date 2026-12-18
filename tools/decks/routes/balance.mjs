// Balances route decks (trails and journeys) and writes their C# decks.
//   node balance.mjs incatrail [silkroad ...] [--putbacks 1] [--cap 150] [--games 1000] [--coarse 300] [--seed 11]
//                    [--dry-run]
//
// A route deck's length comes from its route: copies hardly move the average game (about 30 rounds for a 13-slot
// trail; rounds are turns per player, and a city game averages 35-55). What too few copies do is strand routes: a
// route whose places' copies are all placed elsewhere can't be finished, and its player has to put a tile back
// (Game.cs, ReturnTile). So the balance point is the fewest copies, the tightest game, at which a game averages no
// more than --putbacks of those (1, among all the players) and none is still going after --cap rounds.
//
// Places are ranked by how many links they have (more links, more useful), and the copy counts move along a ladder
// from the counts in the module: level k > 0 gives the top k places one more copy (then a second more, up to 4);
// level k < 0 takes the bottom |k| down by one (not below 1). The finishes always have one copy per player between
// them. k is binary-searched at --coarse games for the lowest level within the stall limit, then checked at --games
// games (stepping up a level while it fails). Weather copies don't move.
//
// The result's copies go in the module's `copies` export and its summary in meta; then export-cs.mjs writes
// GeographyGame.Games/Decks/<ClassName>.cs.
import { readFileSync, writeFileSync } from 'node:fs';
import { exportRoute } from './export-cs.mjs';
import { createRouteSim } from './simulate.mjs';
import { deckProblems, isMain, isTrail, loadRoute, parseArgs, slotsOf } from './routelib.mjs';

const PLAYERS = 4;

export async function balanceRoute(name, { putbacks = 1, cap = 150, games = 1000, coarse = 300, seed = 11, log = console.log } = {}) {
  const mod = await loadRoute(name);
  const slots = slotsOf(mod);
  const base = mod.buildDeck();
  const ladder = base.filter((t) => !t.weatherDay).sort((a, b) => b.borders.size - a.borders.size || a.code.localeCompare(b.code));
  const n = ladder.length;
  const countsAt = (level) => {
    const counts = {};
    ladder.forEach((t, i) => {
      let c = t.count;
      if (level > i) c += Math.ceil((level - i) / n);
      if (level < 0 && i >= n + level) c -= 1;
      counts[t.code] = Math.max(1, Math.min(4, c));
    });
    // every player needs a finish: the finishes together have at least one copy per player
    const finishes = ladder.filter((t) => t.kinds.includes('finish'));
    for (let k = 0; finishes.length && finishes.reduce((a, t) => a + counts[t.code], 0) < PLAYERS; k++) counts[finishes[k % finishes.length].code]++;
    return counts;
  };
  const sim = createRouteSim({ buildDeck: mod.buildDeck, slots, games, seed, cap });
  const tried = new Map();
  const at = (level, g) => {
    const key = `${level}@${g}`;
    if (!tried.has(key)) {
      const s = sim.stats(countsAt(level), g);
      tried.set(key, s);
      log(`  level ${level} at ${g}: mean ${s.mean.toFixed(1)} rounds, sd ${s.sd.toFixed(1)}, ${s.lifts.toFixed(2)} put back a game, stalled ${s.stalled}`);
    }
    return tried.get(key);
  };
  const ok = (s) => s.lifts <= putbacks && s.stalled === 0;
  let lo = -n, hi = 3 * n, best = 3 * n;
  while (lo <= hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (ok(at(mid, coarse))) {
      best = mid;
      hi = mid - 1;
    } else lo = mid + 1;
  }
  let level = best;
  while (level < 3 * n && !ok(at(level, games))) level++;
  const s = at(level, games);
  const counts = countsAt(level);
  const problems = deckProblems(mod.buildDeck(counts), slots);
  if (!ok(s)) problems.push(`even at the most copies a game has ${s.lifts.toFixed(2)} put-backs and ${s.stalled} of ${games} stall`);
  const summary = `a game averages ${s.mean.toFixed(1)} rounds to a win (sd ${s.sd.toFixed(1)}) and ${s.lifts.toFixed(2)} tiles put back (${games.toLocaleString('en-US')} games, seed ${seed}, 4 players)`;
  log(`${name}: level ${level}, ${summary}${problems.length ? ` PROBLEMS ${problems.join('; ')}` : ''}`);
  return { mod, counts, summary, s, problems };
}

/** Writes the copies and summary into the route module. */
export function saveCopies(file, counts, summary) {
  let src = readFileSync(file, 'utf8');
  const rows = Object.entries(counts).map(([c, n]) => `'${c}': ${n}`);
  const lines = [];
  for (let i = 0; i < rows.length; i += 10) lines.push('  ' + rows.slice(i, i + 10).join(', ') + ',');
  const block = `// Copies balance.mjs settled on; they override the counts in the rows above.\nexport const copies = {\n${lines.join('\n')}\n};\n`;
  const existing = /(?:\/\/ Copies balance\.mjs[^\n]*\n)?export const copies = \{[\s\S]*?\};\n/;
  src = existing.test(src) ? src.replace(existing, () => block) : src.replace(/^export const buildDeck\b/m, () => `${block}\nexport const buildDeck`);
  src = src.replace(/summary: '[^']*'/, () => `summary: '${summary.replaceAll("'", "\\'")}'`);
  writeFileSync(file, src);
}

if (isMain(import.meta.url)) {
  const args = parseArgs();
  for (const name of args._) {
    const r = await balanceRoute(name, {
      putbacks: Number(args.putbacks ?? 1), cap: Number(args.cap ?? 150),
      games: Number(args.games ?? 1000), coarse: Number(args.coarse ?? 300), seed: Number(args.seed ?? 11),
    });
    if (args['dry-run']) continue;
    if (r.problems.length) {
      console.log(`${name}: not saved (${r.problems.join('; ')})`);
      continue;
    }
    saveCopies(r.mod.file, r.counts, r.summary);
    await exportRoute(name);
  }
}
