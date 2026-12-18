// Checks ladder levels near a tuned one at more games and keeps the closest to the target (autotune.mjs explains
// the ladder). Few games are noisy; this settles between neighbouring levels. With `screen`, a level more than 1.5
// from the target after that many games is not played at full length.
//   node nudge.mjs --deck tokyo --full 2 --levels 10,11,12,13 [--days 8] [--target 4] [--games 2000] [--seed 11]
//
// As a library: nudge({ sim, buildDeck, full, levels, target, days, players }) returns every level's stats,
// closest to the target first.
import { countsAt, miss, rank, screened } from './autotune.mjs';
import { isMain, loadDeck, parseArgs } from './lib.mjs';
import { createSimulator } from './simulate.mjs';

export function nudge({ sim, buildDeck, full, levels, target = 4, days = 8, players = 4, screen = 0, log = () => {} }) {
  const tiles = buildDeck();
  const ladder = rank(tiles);
  const out = [];
  for (const level of [...new Set(levels)]) {
    const counts = countsAt(tiles, ladder, level, { days, full, players });
    if (!counts) {
      log(level, null);
      continue;
    }
    const s = { ...screened(sim, full, counts, target, screen), counts };
    log(level, s);
    out.push({ level, counts, s });
  }
  return out.sort((a, b) => miss(a.s, target) - miss(b.s, target) || Math.abs(a.level) - Math.abs(b.level));
}

if (isMain(import.meta.url)) {
  const args = parseArgs();
  const { buildDeck, meta } = await loadDeck(args.deck ?? 'peru');
  const days = Number(args.days ?? meta?.tripDays ?? 8);
  const sim = createSimulator({ buildDeck, days, games: Number(args.games ?? 2000), seed: Number(args.seed ?? 11) });
  const levels = String(args.levels ?? '0').split(',').map(Number);
  const full = Number(args.full ?? meta?.templateFullDays ?? 3);
  const results = nudge({
    sim, buildDeck, full, levels, target: Number(args.target ?? 4), days,
    log: (level, s) => {
      process.stdout.write(`level ${level} `);
      if (s) sim.report(s);
      else console.log('breaks the sizing rules');
    },
  });
  if (results.length) console.log(`closest: level ${results[0].level} ${JSON.stringify(results[0].counts)}`);
}
