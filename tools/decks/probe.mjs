// Manual tuning helper: plays a deck module as written (its own counts and full days) and reports the checks register.mjs
// makes (sizing, reachability, a winning route for each template).
//   node probe.mjs <deck> [--full 3] [--games 2000] [--seed 11] [--weak]
//                  [--set A=3,B=1] [--minus 1 | --plus 1] [--link A-B,C-D] [--cut A-B] [--write]
// --set overrides copy counts, --minus/--plus move every count down/up (kept within 1..4) before --set applies,
// --link adds and --cut removes links for the trial only, --weak lists places with three links or fewer.
// --write saves the counts, --full and summary into the module and exports the C# deck, if the deck is within 0.5 of 5
// and passes the checks; it refuses with --link or --cut (edit the module's links or cuts by hand first).
import { readFileSync, writeFileSync } from 'node:fs';
const base = new URL('./', import.meta.url).href;
const { loadDeck, parseArgs, sizingProblems, templates, deckFile } = await import(base + 'lib.mjs');
const { createSimulator } = await import(base + 'simulate.mjs');
const { unreachable, winningRoute, rewriteModule } = await import(base + 'balance.mjs');
const { exportDeck } = await import(base + 'export-cs.mjs');

const args = parseArgs();
const name = args._[0];
const mod = await loadDeck(name);
const { meta } = mod;
// --set A=3,B=1 overrides counts; --link A-B,C-D adds links; --cut A-B removes links (trials only).
const set = Object.fromEntries(String(args.set ?? '').split(',').filter(Boolean).map((x) => x.split('=')).map(([k, v]) => [k, Number(v)]));
const pairs = (v) => String(v ?? '').split(',').filter(Boolean).map((x) => x.split('-'));
const add = pairs(args.link), del = pairs(args.cut);
const buildDeck = (c = {}) => {
  let tiles = mod.buildDeck();
  // --minus N takes N copies off every place (not below 1) before --set applies.
  const minus = Number(args.minus ?? 0) - Number(args.plus ?? 0); // --plus N adds N (not above 4)
  const baseCounts = Object.fromEntries(tiles.map((t) => [t.code, Math.min(4, Math.max(1, t.count - minus))]));
  tiles = mod.buildDeck({ ...baseCounts, ...set, ...c });
  const by = new Map(tiles.map((t) => [t.code, t]));
  for (const [a, b] of add) { if (!by.has(a) || !by.has(b)) throw new Error(`unknown ${a}-${b}`); by.get(a).borders.add(b); by.get(b).borders.add(a); }
  for (const [a, b] of del) { by.get(a).borders.delete(b); by.get(b).borders.delete(a); }
  return tiles;
};
const trial = Number(args.minus ?? 0) || Number(args.plus ?? 0) || Object.keys(set).length || add.length || del.length;
const days = meta.tripDays ?? 8;
const full = Number(args.full ?? meta.templateFullDays);
const games = Number(args.games ?? 2000), seed = Number(args.seed ?? 11);
const tiles = buildDeck();
const counts = Object.fromEntries(tiles.map((t) => [t.code, t.count]));
const problems = [...sizingProblems(tiles, days, full, 4)];
const lost = unreachable(tiles);
if (lost.length) problems.push(`unreachable: [${lost}]`);
templates(days, full).forEach((t, i) => {
  if (winningRoute(tiles, days, t) === null) problems.push(`template ${'ABC'[i]} has no winning route`);
});
const deg = tiles.map((t) => t.borders.size);
const weak = tiles.filter((t) => t.borders.size <= 3).map((t) => `${t.code}(${t.borders.size},${t.count})`);
console.log(`${name}: ${tiles.length} places, ${tiles.reduce((a, t) => a + t.count, 0)} copies, full ${full}, degree avg ${(deg.reduce((a, b) => a + b, 0) / deg.length).toFixed(1)} min ${Math.min(...deg)} max ${Math.max(...deg)}`);
if (args.weak) console.log('degree<=3: ' + weak.join(' '));
if (problems.length) console.log('PROBLEMS: ' + problems.join('; '));
const t0 = Date.now();
const sim = createSimulator({ buildDeck, days, games, seed });
const s = sim.stats(full, counts);
console.log(`mean ${s.mean.toFixed(2)} sd ${s.sd.toFixed(2)} mean+sd ${s.meanPlusSd.toFixed(2)} stalled ${s.stalled} undealt ${s.undealt} of ${s.games} (${((Date.now() - t0) / 1000).toFixed(0)} s)`);
if (args.write && (add.length || del.length)) { console.log('trial options given: edit the module, then --write'); process.exit(1); }
if (args.write) {
  if (problems.length || Math.abs(s.meanPlusSd - 5) > 0.5) { console.log('not written: fails checks'); process.exit(1); }
  const summary = `mean + 1 SD of reshuffles before a win is ${s.meanPlusSd.toFixed(1)} (${games.toLocaleString('en-US')} games, seed ${seed}, set-aside-first deal, AM/PM slots)`;
  const file = deckFile(name);
  writeFileSync(file, rewriteModule(readFileSync(file, 'utf8'), counts, { tripDays: days, templateFullDays: full, summary }, mod.cuts));
  await exportDeck(name);
  console.log('written and exported');
}
