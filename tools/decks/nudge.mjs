// Tries copy counts near the tuned ones at more games: top-k half days (by links) and top-kf full days get 3 copies.
//   node nudge.mjs --lib --deck tokyo --full 2 --k 6,8 [--kf 0] [--games 2000]
const arg = (name, def) => (process.argv.includes(`--${name}`) ? process.argv[process.argv.indexOf(`--${name}`) + 1] : def);
process.argv.push('--deal', 'aside-first');
const { stats, report } = await import('./simulate.mjs');
const { buildDeck } = await import(`./${arg('deck', 'peru')}.mjs`);
const rank = (size) => buildDeck().filter((t) => t.size === size).sort((a, b) => b.borders.size - a.borders.size || a.code.localeCompare(b.code));
for (const k of arg('k', '0').split(',').map(Number)) {
  for (const kf of arg('kf', '0').split(',').map(Number)) {
    const counts = Object.fromEntries(buildDeck().map((t) => [t.code, 2]));
    rank(0.5).slice(0, k).forEach((t) => (counts[t.code] = 3));
    rank(1).slice(0, kf).forEach((t) => (counts[t.code] = 3));
    process.stdout.write(`k=${k} kf=${kf} `);
    report(stats(Number(arg('full', 3)), counts));
  }
}
