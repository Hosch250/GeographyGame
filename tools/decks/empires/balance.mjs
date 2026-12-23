// Gives an empire deck's provinces the copies that make it play like a continent, then writes its C# deck.
//   node balance.mjs greece431 [byz1025 ...] [--games 2000] [--seed 11] [--dry-run]
//
// The measure is the continents' own (../continent.mjs, ../simulate.mjs with 5 days and no full days): mean + 1 SD
// of reshuffles before a win with 4 players. Today's continents sit at 1.0-1.6, with South America and Oceania, the
// smallest, up to 5. An empire with few provinces and one copy each leaves a 10-place route scarce, so games stall.
//
// The targets are the city decks' (../retune.mjs): a mean of 0.75 reshuffles, mean + 1 SD near 1.6, under 0.5% of
// games stalled. Provinces are ranked by how many neighbours they have. Level k > 0 gives the top k one more copy (then
// a second more, up to 3), level k < 0 takes the bottom |k| down one (not below 1); seas and rivers keep theirs. The
// level is binary-searched on the mean and stalls, its neighbours played at full length, and the closest one's copies
// go into the module's province rows; then export-cs.mjs runs.
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { createSimulator } from '../simulate.mjs';
import { makeEmpire } from './empirelib.mjs';
import { exportEmpire } from './export-cs.mjs';
import { score, TARGET } from '../retune.mjs';

const MAX = 3;

export async function balanceEmpire(name, { games = 2000, coarse = 300, seed = 11, log = console.log } = {}) {
  const file = fileURLToPath(new URL(`./${name}.mjs`, import.meta.url));
  const mod = await import(pathToFileURL(file).href);
  const base = makeEmpire(mod);
  const own = new Map(base.map((t) => [t.code, t.count]));
  const provinces = new Set(mod.provinces.map(([code]) => code));
  const ranked = base.filter((t) => provinces.has(t.code)).sort((a, b) => b.borders.size - a.borders.size || a.code.localeCompare(b.code));
  const n = ranked.length;

  // level k > 0: the top k provinces one copy more (then a second, up to MAX); k < 0: the bottom |k| one fewer (not below 1)
  const countsAt = (level) => {
    const counts = Object.fromEntries(own);
    ranked.forEach((t, i) => {
      let c = own.get(t.code);
      if (level > i) c += Math.ceil((level - i) / n);
      if (level < 0 && i >= n + level) c -= 1;
      counts[t.code] = Math.max(1, Math.min(MAX, c));
    });
    return counts;
  };
  const buildDeck = (counts) => base.map((t) => ({ ...t, size: 0.5, count: counts?.[t.code] ?? t.count, borders: new Set(t.borders) }));
  const quick = createSimulator({ buildDeck, days: 5, games: coarse, seed });
  const sim = createSimulator({ buildDeck, days: 5, games, seed });
  const rate = (s) => s.stalled / s.games;
  const tooHard = (s) => rate(s) >= TARGET.stall || s.mean > TARGET.mean;
  const fmt = (s) => `mean ${s.mean.toFixed(2)}, mean+sd ${s.meanPlusSd.toFixed(2)}, stalled ${s.stalled}/${s.games}, deck ${s.total}`;

  const tried = new Map();
  const at = (level) => tried.get(level) ?? tried.set(level, quick.stats(0, countsAt(level))).get(level);
  const top = Math.max(0, ...ranked.map((t) => (MAX - own.get(t.code)) * n));
  let lo = -n, hi = top;
  while (lo <= hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (tooHard(at(mid))) lo = mid + 1;
    else hi = mid - 1;
  }
  const start = [...tried].sort((a, b) => score(a[1]) - score(b[1]))[0][0];
  let best = null;
  for (const d of [-2, -1, 0, 1, 2]) {
    const level = start + d;
    if (level < -n || level > top) continue;
    const s = sim.stats(0, countsAt(level));
    log(`  ${name} level ${level}: ${fmt(s)}`);
    if (!best || score(s) < score(best.s)) best = { level, s };
  }
  const { s, level } = best;
  const counts = countsAt(level);
  const ok = rate(s) < TARGET.stall && Math.abs(s.mean - TARGET.mean) <= 0.15;
  const summary = `mean + 1 SD of reshuffles before a win is ${s.meanPlusSd.toFixed(1)} (mean ${s.mean.toFixed(2)}), ${s.stalled} of ${s.games} stalled (continent measure: 5 days, no full days, seed ${seed}, 4 players)`;
  return { file, counts, summary, ok, level, s };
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
      games: Number(args.games ?? 2000), seed: Number(args.seed ?? 11),
    });
    console.log(`${name}: level ${r.level}${r.ok ? '' : ' (target not reached)'}: ${r.summary}`);
    if (args['dry-run']) continue;
    saveEmpire(r.file, r.counts, r.summary);
    await exportEmpire(name);
  }
}
