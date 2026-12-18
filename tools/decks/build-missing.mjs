// Balances and exports every deck module in this folder that has no C# deck yet.
//
//   node build-missing.mjs [deck names ...] [--list] [--no-balance] [--jobs N] [--minutes 5]
//                          [balance.mjs options: --days 8 --target 5 --full auto --screen 100 --no-cut ...]
//
// A deck module is any .mjs file here that exports meta.className and buildDeck (berlin.mjs and the like). If
// GeographyGame.Games/Decks/<className>.cs is missing, the deck goes through balance.mjs, which tunes its copy
// counts, writes them back into the module and writes the .cs. Decks that already have a .cs are left alone.
//
// Decks balance in parallel worker threads, --jobs at a time (default: one fewer than the CPU count). A deck still
// balancing after --minutes (default 5) is stopped and left untouched; its log so far is still printed. Workers only compute: this process writes
// the module and the .cs for each deck that finished, so stopping one never leaves a half-written file.
//
// Deck names on the command line limit the run to those decks. --list only prints which decks would be built. --no-balance exports the module's counts as they are.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { availableParallelism } from 'node:os';
import { fileURLToPath } from 'node:url';
import { isMainThread, parentPort, Worker, workerData } from 'node:worker_threads';
import { balanceDeck, saveBalance } from './balance.mjs';
import { exportDeck } from './export-cs.mjs';
import { isMain, loadDeck, parseArgs } from './lib.mjs';

const here = new URL('./', import.meta.url);
const csFor = (className) => new URL(`../../GeographyGame.Games/Decks/${className}.cs`, import.meta.url);

/** Every deck module here, as { name, className, hasCs }, in file-name order. */
export async function findDecks() {
  const decks = [];
  for (const file of readdirSync(here).filter((f) => f.endsWith('.mjs')).sort()) {
    // Only deck modules are imported. A tool script may import this one (register.mjs does), and importing it from
    // here while this script's top-level await is still running would deadlock the two.
    if (!/^export const meta\b/m.test(readFileSync(new URL(file, here), 'utf8'))) continue;
    const name = file.slice(0, -4);
    const mod = await loadDeck(name).catch(() => null);
    const className = mod?.meta?.className;
    if (!className || typeof mod.buildDeck !== 'function') continue;
    decks.push({ name, className, hasCs: existsSync(csFor(className)) });
  }
  return decks;
}

/** Balances one deck in a worker thread without writing anything; resolves to { result, log } or { error, log }. */
export function balanceInWorker(name, options, minutes) {
  return new Promise((resolve) => {
    const worker = new Worker(fileURLToPath(import.meta.url), { workerData: { name, options } });
    const log = []; // streamed line by line, so a deck that runs out of time still shows how far it got
    let settled = false;
    const finish = (outcome) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      resolve(outcome);
    };
    const timer = setTimeout(() => {
      worker.terminate();
      finish({ error: `stopped after ${minutes} minute${minutes === 1 ? '' : 's'}`, timedOut: true, log });
    }, minutes * 60_000);
    worker.on('message', (m) => (m.line !== undefined ? log.push(m.line) : finish({ ...m, log })));
    worker.once('error', (e) => finish({ error: e.message, log }));
    worker.once('exit', (code) => finish({ error: `worker exited with code ${code}`, log }));
  });
}

if (!isMainThread && workerData?.name) {
  // Worker: balance one deck as a dry run and hand the result to the main thread, which does the writing.
  const log = (line) => parentPort.postMessage({ line });
  try {
    const result = await balanceDeck(workerData.name, { ...workerData.options, dryRun: true, log });
    parentPort.postMessage({ result });
  } catch (e) {
    parentPort.postMessage({ error: e.message });
  }
} else if (isMain(import.meta.url)) {
  const args = parseArgs();
  const decks = await findDecks();
  const missing = decks.filter((d) => !d.hasCs && (!args._.length || args._.includes(d.name)));
  console.log(`${decks.length} deck modules, ${missing.length} without a C# deck${missing.length ? `: ${missing.map((d) => d.name).join(', ')}` : ''}`);
  if (args.list || !missing.length) process.exit(0);

  const failed = [];
  if (args['no-balance']) {
    for (const { name } of missing) {
      try {
        await exportDeck(name);
      } catch (e) {
        console.error(`${name}: ${e.message}`);
        failed.push(name);
      }
    }
  } else {
    const options = {
      days: Number(args.days ?? 8),
      target: Number(args.target ?? 5),
      full: args.full ?? 'auto',
      candidates: !args.candidates || args.candidates === 'auto' ? 'auto' : String(args.candidates).split(',').map(Number),
      games: Number(args.games ?? 2000),
      coarse: Number(args.coarse ?? 300),
      screen: Number(args.screen ?? 100),
      seed: Number(args.seed ?? 11),
      cut: !args['no-cut'],
    };
    const jobs = Math.max(1, Number(args.jobs ?? availableParallelism() - 1));
    const minutes = Number(args.minutes ?? 5);
    console.log(`Balancing ${missing.length} decks, ${jobs} at a time, at most ${minutes} minutes each`);

    const queue = missing.map((d) => d.name);
    let done = 0;
    const runNext = async () => {
      for (let name = queue.shift(); name; name = queue.shift()) {
        const out = await balanceInWorker(name, options, minutes);
        done++;
        for (const line of out.log) console.log(line);
        if (out.error) {
          console.error(`${name}: ${out.error}`);
          failed.push(out.timedOut ? `${name} (timed out)` : name);
        } else {
          try {
            await saveBalance(name, out.result);
            if (out.result.problems.length) failed.push(`${name} (${out.result.problems.length} warnings)`);
          } catch (e) {
            console.error(`${name}: ${e.message}`);
            failed.push(name);
          }
        }
        console.log(`[${done}/${missing.length}] ${name} ${out.error ? 'failed' : 'done'}`);
      }
    };
    await Promise.all(Array.from({ length: Math.min(jobs, missing.length) }, runNext));
  }
  console.log(failed.length ? `Done; check ${failed.join(', ')}` : `Done; built ${missing.length}`);
  process.exit(failed.length ? 1 : 0);
}
