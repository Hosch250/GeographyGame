// Shared piece for empire decks (export-cs.mjs explains the module format).

/** An empire module's tiles { code, name, count, borders }, with every border listed on both tiles. */
export function makeEmpire(mod) {
  const tiles = new Map();
  const add = (code, name, count) => {
    if (tiles.has(code)) throw new Error(`Duplicate code ${code}`);
    tiles.set(code, { code, name, count, borders: new Set() });
  };
  for (const [code, name, count] of mod.links) add(code, name, count);
  for (const [code, name, count] of mod.provinces) add(code, name, count);
  const join = (a, b) => {
    if (!tiles.has(a) || !tiles.has(b)) throw new Error(`Unknown code in ${a}-${b}`);
    if (a === b) throw new Error(`${a} borders itself`);
    tiles.get(a).borders.add(b);
    tiles.get(b).borders.add(a);
  };
  for (const [a, b] of mod.borders) join(a, b);
  for (const [code, , , on] of mod.links) for (const p of on) join(code, p);
  return [...tiles.values()];
}

/** Turns "AAA-BBB CCC-DDD" into [[a, b], ...]. */
export const pairs = (s) => s.trim().split(/\s+/).map((p) => p.split('-'));
