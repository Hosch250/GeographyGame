// Gives an empire deck's provinces the copies that make it play like a continent, then writes its C# deck.
//   node balance.mjs greece431 [byz1025 ...] [--target 1.6] [--stall 0.01] [--games 1000] [--seed 11] [--dry-run]
//
// The measure is the continents' own (../continent.mjs, ../simulate.mjs with 5 days and no full days): mean + 1 SD
// of reshuffles before a win with 4 players. Today's continents sit at 1.0-1.6, with South America and Oceania, the
// smallest, up to 5. An empire with few provinces and one copy each leaves a 10-place route scarce, so games stall.
//
// Provinces are ranked by how many neighbours they have. Level k gives the top k one more copy (then a second more,
// up to 3); seas and rivers keep theirs. The balancer takes the lowest level whose mean + SD is at most --target with
// at most --stall of the games stalled, writes the copies into the module's province rows and runs export-cs.mjs.
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { createSimulator } from '../simulate.mjs';
import { makeEmpire } from './empirelib.mjs';
import { exportEmpire } from './export-cs.mjs';

const MAX = 3;

export async function balanceEmpire(name, { target = 1.6, stall = 0.01, games = 1000, seed = 11, log = console.log } = {}) {
  const file = fileURLToPath(new URL(`./${name}.mjs`, import.meta.url));
  const mod = await import(pathToFileURL(file).href);
  const base = makeEmpire(mod);
  const own = new Map(base.map((t) => [t.code, t.count]));
  const provinces = new Set(mod.provinces.map(([code]) => code));
  const ranked = base.filter((t) => provinces.has(t.code)).sort((a, b) => b.borders.size - a.borders.size || a.code.localeCompare(b.code));
  const n = ranked.length;

  const countsAt = (level) => {
    const counts = Object.fromEntries(own);
    ranked.forEach((t, i) => {
      const extra = Math.floor(level / n) + (i < level % n ? 1 : 0);
      counts[t.code] = Math.min(MAX, own.get(t.code) + extra);
    });
    return counts;
  };
  const buildDeck = (counts) => base.map((t) => ({ ...t, size: 0.5, count: counts?.[t.code] ?? t.count, borders: new Set(t.borders) }));
  const sim = createSimulator({ buildDeck, days: 5, games, seed });
  const cache = new Map();
  const at = (level) => {
    if (!cache.has(level)) {
      const s = sim.stats(0, countsAt(level));
      log(`  ${name} level ${level}: mean+sd ${s.meanPlusSd.toFixed(2)}, stalled ${s.stalled}/${s.games}, deck ${s.total}`);
      cache.set(level, s);
    }
    return cache.get(level);
  };
  const ok = (s) => s.meanPlusSd <= target && s.stalled <= stall * s.games;

  // the highest level that changes anything: every province at MAX
  const top = Math.max(0, ...ranked.map((t) => (MAX - own.get(t.code)) * n));
  let lo = 0, hi = top, best = null;
  if (ok(at(0))) best = 0;
  else if (!ok(at(top))) best = top;
  else {
    while (lo < hi) {
      const mid = Math.floor((lo + hi) / 2);
      if (ok(at(mid))) hi = mid;
      else lo = mid + 1;
    }
    best = lo;
  }
  const s = at(best);
  const counts = countsAt(best);
  const summary = `mean + 1 SD of reshuffles before a win is ${s.meanPlusSd.toFixed(1)}, ${s.stalled} of ${s.games} stalled (continent measure: 5 days, no full days, seed ${seed}, 4 players)`;
  return { file, counts, summary, ok: ok(s), level: best };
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
      target: Number(args.target ?? 1.6), stall: Number(args.stall ?? 0.01),
      games: Number(args.games ?? 1000), seed: Number(args.seed ?? 11),
    });
    console.log(`${name}: level ${r.level}${r.ok ? '' : ' (target not reached)'}: ${r.summary}`);
    if (args['dry-run']) continue;
    saveEmpire(r.file, r.counts, r.summary);
    await exportEmpire(name);
  }
}
