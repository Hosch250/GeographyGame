// Balances destination deck modules (berlin.mjs and the like) and writes their C# decks, offline.
//
//   node balance.mjs berlin [tokyo ./path/to/deck.mjs ...] [--days 8] [--target 5] [--full auto|2..6]
//                   [--candidates 2,3,4,5,6] [--games 2000] [--coarse 300] [--seed 11] [--dry-run] [--no-export]
//
// For each deck:
//   1. For each number of full days per template (--full, or every one of --candidates: up to 6, as many as the
//      deck has full-day tiles for), autotune.mjs binary-searches
//      copy counts at --coarse games until mean + 1 SD of reshuffles before a win (4 players) is near --target.
//   2. With --full auto, it keeps the number of full days whose counts moved least from 2 copies each, among those
//      that reached the target (within 0.5); that is the trip shape the deck's places suit best.
//   3. nudge.mjs replays the levels around the best one at --games games and keeps the closest.
//   4. It checks that all three templates (lib.mjs templates) can be won and every place is reachable, as
//      GeographyGame.Games.Tests/DestinationDeckTests.cs will.
//   5. It writes the copy counts, tripDays, templateFullDays and summary back into the deck module, then runs
//      export-cs.mjs to write GeographyGame.Games/Decks/<ClassName>.cs (and the facts file if details are complete).
//
// --dry-run prints the result and changes no files. --no-export updates the module but not the C#.
import { readFileSync, writeFileSync } from 'node:fs';
import { miss, tune } from './autotune.mjs';
import { exportDeck } from './export-cs.mjs';
import { deckFile, isMain, loadDeck, parseArgs, sizingProblems, templates } from './lib.mjs';
import { nudge } from './nudge.mjs';
import { createSimulator } from './simulate.mjs';

const PLAYERS = 4;

/** A route through the template's slots using at most each place's copies, or null (DestinationDeckTests port). */
export function winningRoute(tiles, days, fullDays, budget = 2e6) {
  const slots = [];
  for (let d = 0; d < days; d++) slots.push(...(fullDays.includes(d) ? ['full'] : ['am', 'pm']));
  const byCode = new Map(tiles.map((t) => [t.code, t]));
  const used = new Map(tiles.map((t) => [t.code, 0]));
  const fits = (t, i) =>
    (slots[i] === 'full' ? t.size === 1 : t.size === 0.5 && (!t.only || t.only === slots[i])) &&
    used.get(t.code) < t.count &&
    !((i === 0 || i === slots.length - 1) && t.code.startsWith('$'));
  const path = [];
  let steps = 0;
  const extend = () => {
    if (path.length === slots.length) return true;
    if (++steps > budget) throw new Error('search budget');
    const next = path.length ? [...byCode.get(path.at(-1)).borders].map((c) => byCode.get(c)) : tiles;
    for (const t of next) {
      if (!fits(t, path.length)) continue;
      used.set(t.code, used.get(t.code) + 1);
      path.push(t.code);
      if (extend()) return true;
      path.pop();
      used.set(t.code, used.get(t.code) - 1);
    }
    return false;
  };
  try {
    return extend() ? path : null;
  } catch {
    return undefined; // too big to settle
  }
}

/** Codes no path from the first place reaches. */
export function unreachable(tiles) {
  const byCode = new Map(tiles.map((t) => [t.code, t]));
  const seen = new Set([tiles[0].code]);
  const queue = [tiles[0].code];
  while (queue.length) for (const b of byCode.get(queue.shift()).borders) if (!seen.has(b)) seen.add(b), queue.push(b);
  return tiles.map((t) => t.code).filter((c) => !seen.has(c));
}

const STR = String.raw`(?:'(?:[^'\\\n]|\\.)*'|"(?:[^"\\\n]|\\.)*"|` + '`(?:[^`\\\\]|\\\\.)*`)';

/** Rewrites copy counts and meta in a deck module's source; every place row and meta key must be found once. */
export function rewriteModule(src, counts, meta) {
  const row = new RegExp(String.raw`(\[\s*(['"])(\$?[^'"]+)\2\s*,\s*${STR}\s*,\s*(?:0\.5|\.5|1)\s*,\s*)(\d+)`, 'g');
  const seen = new Set();
  let out = src.replace(row, (m, head, _q, code, count) => {
    if (!(code in counts)) return m;
    if (seen.has(code)) throw new Error(`Place ${code} appears twice in the module`);
    seen.add(code);
    return head + counts[code];
  });
  const lost = Object.keys(counts).filter((c) => !seen.has(c));
  if (lost.length) throw new Error(`Could not find the rows of [${lost}] in the module; write them as [code, name, size, copies, only?]`);
  const set = (key, value) => {
    const re = new RegExp(String.raw`(\b${key}\s*:\s*)(${STR}|\d+)`);
    if (!re.test(out)) throw new Error(`meta.${key} is missing from the module`);
    out = out.replace(re, (_, head) => head + value);
  };
  set('tripDays', meta.tripDays);
  set('templateFullDays', meta.templateFullDays);
  set('summary', `'${meta.summary.replaceAll('\\', '\\\\').replaceAll("'", "\\'")}'`);
  return out;
}

export async function balanceDeck(nameOrPath, opts = {}) {
  const { days = 8, target = 5, full = 'auto', candidates = [2, 3, 4, 5, 6], games = 2000, coarse = 300, seed = 11 } = opts;
  const { dryRun = false, noExport = false, log = console.log } = opts;
  const { buildDeck, meta, name } = await loadDeck(nameOrPath);
  if (!meta) throw new Error(`${name}: the module exports no meta`);
  const tiles = buildDeck();
  const fullPlaces = tiles.filter((t) => t.size === 1).length;
  log(`== ${name}: ${tiles.length} places, ${fullPlaces} full, ${tiles.filter((t) => t.only === 'am').length} AM-only, ` +
    `${tiles.filter((t) => t.only === 'pm').length} PM-only; ${days} days, target mean+sd ${target}`);

  // 1–2. Coarse tuning per number of full days.
  const coarseSim = createSimulator({ buildDeck, days, players: PLAYERS, games: coarse, seed });
  const options = full === 'auto' ? candidates : [Number(full)];
  const tuned = [];
  for (const f of options) {
    if (f > 0 && fullPlaces === 0) continue;
    const r = tune({ sim: coarseSim, buildDeck, full: f, target, days, players: PLAYERS });
    log(`  full days ${f}: level ${r.level}, ${r.s ? `mean+sd ${r.s.meanPlusSd.toFixed(2)} at ${coarse} games` : 'no counts fit the sizing rules'}`);
    if (r.s) tuned.push({ full: f, ...r });
  }
  if (!tuned.length) throw new Error(`${name}: no number of full days in [${options}] can be sized for ${PLAYERS} players`);
  const near = tuned.filter((r) => miss(r.s, target) <= 0.5);
  const pick = (near.length ? near : tuned).sort(
    (a, b) => (near.length ? Math.abs(a.level) - Math.abs(b.level) : 0) || miss(a.s, target) - miss(b.s, target),
  )[0];
  const fullDays = pick.full;

  // 3. Settle between neighbouring levels with more games.
  const sim = createSimulator({ buildDeck, days, players: PLAYERS, games, seed });
  const levels = [-2, -1, 0, 1, 2].map((d) => pick.level + d);
  const results = nudge({
    sim, buildDeck, full: fullDays, levels, target, days, players: PLAYERS,
    log: (level, s) => s && log(`  full days ${fullDays} level ${level}: mean+sd ${s.meanPlusSd.toFixed(2)} (mean ${s.mean.toFixed(2)}, sd ${s.sd.toFixed(2)}, stalled ${s.stalled}) at ${games} games`),
  });
  const best = results[0];
  const counts = best.counts;
  const final = buildDeck(counts);
  log(`  chosen: ${fullDays} full days, level ${best.level}`);
  sim.report(best.s, log);

  // 4. The checks the C# tests make.
  const problems = [...sizingProblems(final, days, fullDays, PLAYERS)];
  const lost = unreachable(final);
  if (lost.length) problems.push(`unreachable from ${final[0].code}: [${lost}]`);
  const tpls = templates(days, fullDays);
  tpls.forEach((t, i) => {
    const route = winningRoute(final, days, t);
    if (route === null) problems.push(`template ${'ABC'[i]} (full days ${t}) has no winning route`);
    if (route === undefined) log(`  template ${'ABC'[i]}: route search too big to settle, not checked`);
  });
  if (miss(best.s, target) > 0.5) problems.push(`mean+sd ${best.s.meanPlusSd.toFixed(2)} is more than 0.5 from ${target}; the deck needs more or fewer places or links`);
  for (const p of problems) log(`  WARNING: ${p}`);

  const summary = `mean + 1 SD of reshuffles before a win is ${best.s.meanPlusSd.toFixed(1)} (${games.toLocaleString('en-US')} games, seed ${seed}, set-aside-first deal, AM/PM slots)`;
  const changed = final.filter((t) => t.count !== tiles.find((x) => x.code === t.code).count);
  log(`  copies: ${changed.length ? changed.map((t) => `${t.code} ${tiles.find((x) => x.code === t.code).count}→${t.count}`).join(', ') : 'unchanged'}`);
  log(`  templates: ${tpls.map((t) => `[${t}]`).join(' ')}`);
  const result = { name, days, fullDays, counts, summary, s: best.s, problems };
  if (!dryRun) await saveBalance(nameOrPath, result, { noExport, log });
  return result;
}

/** 5. Writes a balanceDeck result back into the deck module, then exports the C# deck unless noExport. */
export async function saveBalance(nameOrPath, { days, fullDays, counts, summary }, { noExport = false, log = console.log } = {}) {
  const file = deckFile(nameOrPath);
  const src = readFileSync(file, 'utf8');
  writeFileSync(file, rewriteModule(src, counts, { tripDays: days, templateFullDays: fullDays, summary }));
  log(`  wrote ${file}`);
  if (!noExport) await exportDeck(nameOrPath);
}

if (isMain(import.meta.url)) {
  const args = parseArgs();
  if (!args._.length) {
    console.log('usage: node balance.mjs <deck name or path> [...] [--days 8] [--target 5] [--full auto] [--dry-run]');
    process.exit(1);
  }
  let failed = false;
  for (const deck of args._) {
    try {
      const r = await balanceDeck(deck, {
        days: Number(args.days ?? 8),
        target: Number(args.target ?? 5),
        full: args.full ?? 'auto',
        candidates: String(args.candidates ?? '2,3,4,5,6').split(',').map(Number),
        games: Number(args.games ?? 2000),
        coarse: Number(args.coarse ?? 300),
        seed: Number(args.seed ?? 11),
        dryRun: Boolean(args['dry-run']),
        noExport: Boolean(args['no-export']),
      });
      if (r.problems.length) failed = true;
    } catch (e) {
      console.error(`${deck}: ${e.message}`);
      failed = true;
    }
  }
  process.exit(failed ? 1 : 0);
}
