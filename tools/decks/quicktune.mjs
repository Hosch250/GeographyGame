// Quick balance: autotune's ladder search at 300 games for each full-day count, best checked at 2,000 games, saved if within 0.5.
//   node quicktune.mjs <deck> [--full 1,2] [--no-write]
// Without --full it tries every full-day count lib.mjs fullDayCandidates allows; --full 1 is the quick one to try first.
// When the 2,000-game check is close but outside 0.5, it steps the level toward the target. Then refine.mjs can help.
import { readFileSync, writeFileSync } from 'node:fs';
const base = new URL('./', import.meta.url).href;
const { loadDeck, parseArgs, sizingProblems, templates, deckFile, fullDayCandidates } = await import(base + 'lib.mjs');
const { createSimulator } = await import(base + 'simulate.mjs');
const { tune, miss, rank, countsAt } = await import(base + 'autotune.mjs');
const { unreachable, winningRoute, rewriteModule } = await import(base + 'balance.mjs');
const { exportDeck } = await import(base + 'export-cs.mjs');

const args = parseArgs();
const name = args._[0];
const mod = await loadDeck(name);
const { meta, buildDeck } = mod;
const days = meta.tripDays ?? 8;
const target = 5;
const fulls = args.full ? String(args.full).split(',').map(Number) : fullDayCandidates(buildDeck(), days);
const coarse = createSimulator({ buildDeck, days, games: 300, seed: 11 });
const results = [];
for (const full of fulls) {
  const r = tune({ sim: coarse, buildDeck, full, target, days, screen: 100 });
  if (!r.s) { console.log(`${name} F${full}: no counts fit`); continue; }
  console.log(`${name} F${full}: level ${r.level} mean+sd ${r.s.meanPlusSd.toFixed(2)} at ${r.s.games}`);
  results.push({ full, ...r });
}
results.sort((a, b) => miss(a.s, target) - miss(b.s, target));
const fine = createSimulator({ buildDeck, days, games: 2000, seed: 11 });
const ladder = rank(buildDeck());
const tries = [];
for (const r0 of results.slice(0, 2)) {
  tries.push(r0);
  // step the level toward the target at 2,000 games while it stays close
  let s0 = fine.stats(r0.full, r0.counts);
  r0.fine = s0;
  if (miss(s0, target) > 0.5 && miss(s0, target) < 2) {
    const dir = s0.meanPlusSd > target ? 1 : -1; // too hard: more copies
    for (let k = 1; k <= 8; k++) {
      const level = r0.level + dir * k;
      const counts = countsAt(buildDeck(), ladder, level, { days, full: r0.full });
      if (!counts) break;
      const s = fine.stats(r0.full, counts);
      console.log(`${name} F${r0.full} level ${level}: ${s.meanPlusSd.toFixed(2)}`);
      tries.push({ full: r0.full, level, counts, fine: s });
      if ((s.meanPlusSd - target) * (s0.meanPlusSd - target) <= 0 || miss(s, target) <= 0.5) break;
    }
  }
}
tries.sort((a, b) => miss(a.fine, target) - miss(b.fine, target));
for (const r of tries.slice(0, 3)) {
  const s = r.fine;
  const tiles = buildDeck(r.counts);
  const problems = [...sizingProblems(tiles, days, r.full, 4)];
  if (unreachable(tiles).length) problems.push('unreachable');
  templates(days, r.full).forEach((t, i) => { if (winningRoute(tiles, days, t) === null) problems.push(`template ${'ABC'[i]}`); });
  console.log(`${name} F${r.full} level ${r.level}: 2000 games mean+sd ${s.meanPlusSd.toFixed(2)} stalled ${s.stalled}${problems.length ? ' PROBLEMS ' + problems.join('; ') : ''}`);
  if (!problems.length && Math.abs(s.meanPlusSd - target) <= 0.5) {
    if (args['no-write']) { console.log(`${name}: PASS (not written)`); process.exit(0); }
    const summary = `mean + 1 SD of reshuffles before a win is ${s.meanPlusSd.toFixed(1)} (2,000 games, seed 11, set-aside-first deal, AM/PM slots)`;
    const file = deckFile(name);
    writeFileSync(file, rewriteModule(readFileSync(file, 'utf8'), r.counts, { tripDays: days, templateFullDays: r.full, summary }, mod.cuts));
    await exportDeck(name);
    console.log(`${name}: PASS written F${r.full} ${s.meanPlusSd.toFixed(2)}`);
    process.exit(0);
  }
}
console.log(`${name}: FAIL`);
