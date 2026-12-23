// From the counts at one ladder level (too hard), tries one extra copy on single places, or one fewer (too easy),
// at 2,000 games, and saves the closest if it is within 0.5 (--within).
//   node refine.mjs <deck> --full 1 --level 14 [--tries 12] [--within 0.5] [--no-write]
import { readFileSync, writeFileSync } from 'node:fs';
const base = new URL('./', import.meta.url).href;
const { loadDeck, parseArgs, sizingProblems, templates, deckFile } = await import(base + 'lib.mjs');
const { createSimulator } = await import(base + 'simulate.mjs');
const { miss, rank, countsAt } = await import(base + 'autotune.mjs');
const { unreachable, winningRoute, rewriteModule } = await import(base + 'balance.mjs');
const { exportDeck } = await import(base + 'export-cs.mjs');

const args = parseArgs();
const name = args._[0];
const mod = await loadDeck(name);
const { meta, buildDeck } = mod;
const days = meta.tripDays ?? 8, full = Number(args.full), level = Number(args.level), target = 5, within = Number(args.within ?? 0.5);
const ladder = rank(buildDeck());
const start = countsAt(buildDeck(), ladder, level, { days, full });
const sim = createSimulator({ buildDeck, days, games: 2000, seed: 11 });
const s0 = sim.stats(full, start);
console.log(`${name} F${full} level ${level}: ${s0.meanPlusSd.toFixed(2)}`);
const dir = s0.meanPlusSd > target ? 1 : -1;
const ok = (counts) => {
  const tiles = buildDeck(counts);
  if (sizingProblems(tiles, days, full, 4).length || unreachable(tiles).length) return false;
  return templates(days, full).every((t) => winningRoute(tiles, days, t) !== null);
};
// candidates spread over the ranking, lower-ranked first (smaller effect)
const pool = [...ladder].reverse().filter((t) => (dir > 0 ? start[t.code] < 4 : start[t.code] > 1));
const n = Number(args.tries ?? 12);
const picks = Array.from({ length: Math.min(n, pool.length) }, (_, i) => pool[Math.floor((i * pool.length) / Math.min(n, pool.length))]);
let best = { s: s0, counts: start };
for (const t of picks) {
  const counts = { ...start, [t.code]: start[t.code] + dir };
  if (!ok(counts)) continue;
  const s = sim.stats(full, counts);
  console.log(`  ${t.code} ${dir > 0 ? '+1' : '-1'}: ${s.meanPlusSd.toFixed(2)}`);
  if (miss(s, target) < miss(best.s, target)) best = { s, counts, code: t.code };
  if (miss(s, target) <= 0.25) break;
}
if (miss(best.s, target) > within || !ok(best.counts)) { console.log(`${name}: FAIL best ${best.s.meanPlusSd.toFixed(2)}`); process.exit(0); }
if (args['no-write']) { console.log(`${name}: PASS (not written) ${best.code}`); process.exit(0); }
const summary = `mean + 1 SD of reshuffles before a win is ${best.s.meanPlusSd.toFixed(1)} (2,000 games, seed 11, set-aside-first deal, AM/PM slots)`;
const file = deckFile(name);
writeFileSync(file, rewriteModule(readFileSync(file, 'utf8'), best.counts, { tripDays: days, templateFullDays: full, summary }, mod.cuts));
await exportDeck(name);
console.log(`${name}: PASS written F${full} ${best.s.meanPlusSd.toFixed(2)} (${best.code ?? 'level as is'})`);
