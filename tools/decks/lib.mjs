// Shared pieces for destination decks.
//
// A deck module exports:
//   meta:  { className, title, tripDays, templateFullDays, summary }
//   areas: { neighbourhood: [[code, name, size, copies, only?], ...] }  size 0.5 = half day, 1 = full day;
//          only = 'am' or 'pm' for a half day that fits only that slot (a dawn market, a night show)
//   links: [[a, b], ...]  trips between neighbourhoods, both ways; a neighbourhood name stands for every place in it
//   buildDeck = (counts) => makeDeck(areas, links, counts)
//
// Every place links to the rest of its neighbourhood (except in the `transport` group). Codes starting with "$" are
// transport: they link places but cannot start or end a route.

export function makeDeck(areas, links, counts = {}) {
  const tiles = new Map();
  for (const [area, places] of Object.entries(areas)) {
    for (const [code, name, size, count, only] of places) {
      if (tiles.has(code)) throw new Error(`Duplicate code ${code}`);
      if (size !== 0.5 && size !== 1) throw new Error(`${code} has size ${size}`);
      if (only !== undefined && (size !== 0.5 || (only !== 'am' && only !== 'pm'))) throw new Error(`${code} only=${only}`);
      tiles.set(code, { code, name, size, count: counts[code] ?? count, only, area, borders: new Set() });
    }
  }
  const expand = (x) => (areas[x] ? areas[x].map((p) => p[0]) : [x]);
  const join = (a, b) => {
    if (!tiles.has(a) || !tiles.has(b)) throw new Error(`Unknown code in link ${a}–${b}`);
    if (a === b) return;
    tiles.get(a).borders.add(b);
    tiles.get(b).borders.add(a);
  };
  for (const [area, places] of Object.entries(areas)) {
    if (area === 'transport') continue;
    for (const [a] of places) for (const [b] of places) join(a, b);
  }
  for (const [x, y] of links) for (const a of expand(x)) for (const b of expand(y)) join(a, b);
  return [...tiles.values()];
}

/** Three templates with `full` full days each (0-based day indexes), spread out so full days rarely touch. */
export function templates(days, full) {
  const out = [];
  for (let t = 0; t < 3; t++) {
    const set = new Set();
    for (let k = 0; k < full; k++) {
      let d = Math.floor(((k + 0.5) * days) / full + (t * days) / full / 3) % days;
      while (set.has(d)) d = (d + 1) % days;
      set.add(d);
    }
    out.push([...set].sort((a, b) => a - b));
  }
  return out;
}
