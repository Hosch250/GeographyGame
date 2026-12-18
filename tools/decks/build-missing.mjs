// Balances and exports every deck module in this folder that has no C# deck yet.
//
//   node build-missing.mjs [--list] [--no-balance] [balance.mjs options: --days 8 --target 4 --full auto ...]
//
// A deck module is any .mjs file here that exports meta.className and buildDeck (berlin.mjs and the like). If
// GeographyGame.Games/Decks/<className>.cs is missing, the deck goes through balance.mjs, which tunes its copy
// counts, writes them back into the module and writes the .cs. Decks that already have a .cs are left alone.
//
// --list only prints which decks would be built. --no-balance exports the module's counts as they are.
import { existsSync, readdirSync } from 'node:fs';
import { balanceDeck } from './balance.mjs';
import { exportDeck } from './export-cs.mjs';
import { isMain, loadDeck, parseArgs } from './lib.mjs';

const here = new URL('./', import.meta.url);
const csFor = (className) => new URL(`../../GeographyGame.Games/Decks/${className}.cs`, import.meta.url);

/** Every deck module here, as { name, className, hasCs }, in file-name order. */
export async function findDecks() {
  const decks = [];
  for (const file of readdirSync(here).filter((f) => f.endsWith('.mjs')).sort()) {
    const name = file.slice(0, -4);
    // Tool scripts import cleanly (their command lines only run as main); a module without meta is not a deck.
    const mod = await loadDeck(name).catch(() => null);
    const className = mod?.meta?.className;
    if (!className || typeof mod.buildDeck !== 'function') continue;
    decks.push({ name, className, hasCs: existsSync(csFor(className)) });
  }
  return decks;
}

if (isMain(import.meta.url)) {
  const args = parseArgs();
  const decks = await findDecks();
  const missing = decks.filter((d) => !d.hasCs);
  console.log(`${decks.length} deck modules, ${missing.length} without a C# deck${missing.length ? `: ${missing.map((d) => d.name).join(', ')}` : ''}`);
  if (args.list || !missing.length) process.exit(0);

  const failed = [];
  for (const { name } of missing) {
    try {
      if (args['no-balance']) {
        await exportDeck(name);
        continue;
      }
      const r = await balanceDeck(name, {
        days: Number(args.days ?? 8),
        target: Number(args.target ?? 4),
        full: args.full ?? 'auto',
        candidates: String(args.candidates ?? '2,3').split(',').map(Number),
        games: Number(args.games ?? 2000),
        coarse: Number(args.coarse ?? 300),
        seed: Number(args.seed ?? 11),
      });
      if (r.problems.length) failed.push(`${name} (${r.problems.length} warnings)`);
    } catch (e) {
      console.error(`${name}: ${e.message}`);
      failed.push(name);
    }
  }
  console.log(failed.length ? `Done; check ${failed.join(', ')}` : `Done; built ${missing.length}`);
  process.exit(failed.length ? 1 : 0);
}
