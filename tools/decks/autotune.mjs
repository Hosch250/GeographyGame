// Finds copy counts that put mean + 1 SD of reshuffles-at-win near 5 for one deck.
//   node autotune.mjs --lib --deck spain [--days-full 2,3] [--games 300]
// Every place starts at 2 copies. Half days are ranked by how many places they link to, and the top k get a third
// copy; k is binary-searched (more copies make the deck easier). Prints the best k for each number of full days,
// as copy counts ready to paste into the deck module.
const arg = (name, def) => (process.argv.includes(`--${name}`) ? process.argv[process.argv.indexOf(`--${name}`) + 1] : def);
process.argv.push('--deal', 'aside-first');
const { stats, report } = await import('./simulate.mjs');
const { buildDeck } = await import(`./${arg('deck', 'peru')}.mjs`);
const target = Number(arg('target', 5));
const halves = buildDeck().filter((t) => t.size === 0.5).sort((a, b) => b.borders.size - a.borders.size || a.code.localeCompare(b.code));
const countsFor = (k) => {
  const counts = {};
  for (const t of buildDeck()) counts[t.code] = 2;
  halves.slice(0, k).forEach((t) => (counts[t.code] = 3));
  return counts;
};
for (const f of arg('days-full', '2,3').split(',').map(Number)) {
  let lo = 0, hi = halves.length, best = null;
  const tried = new Map();
  const at = (k) => {
    if (!tried.has(k)) {
      const s = stats(f, countsFor(k));
      tried.set(k, s);
      process.stdout.write(`  F=${f} k=${k}: mean+sd ${s.meanPlusSd.toFixed(2)} (undealt ${s.undealt})\n`);
    }
    return tried.get(k);
  };
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    const s = at(mid);
    if (!best || Math.abs(s.meanPlusSd - target) < Math.abs(best.s.meanPlusSd - target)) best = { k: mid, s };
    if (Number.isNaN(s.meanPlusSd) || s.meanPlusSd > target) lo = mid + 1;
    else hi = mid - 1;
  }
  console.log(`== full days ${f}: best k=${best.k} (${halves.slice(0, best.k).map((t) => t.code).join(' ')})`);
  report(best.s);
}
