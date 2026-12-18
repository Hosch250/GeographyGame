// Cuts links from an over-linked deck until it is hard enough, for balance.mjs.
//
// Copy counts can only make a deck so hard: every place keeps at least one copy, and the sizing rules need a
// minimum number of half-day and full-day tiles. A deck whose places each link to a dozen others (every place links
// to its whole neighbourhood) is still too easy at that floor. Cutting links is the other lever.
//
// cutOrder ranks the deck's links for cutting: repeatedly the link between the two best-connected places, so the
// densest knots (big neighbourhoods, transport hubs) thin out first and lightly linked places are left alone. It
// never cuts a link that would leave a place with fewer than `minDegree` links or split the deck in two.
//
// findCuts binary-searches how many links of that order to cut so that the deck at its hardest copy counts reaches the
// target; balance.mjs then tunes copy counts on the cut deck as usual, settling it on the target. The cuts land in the module's `cuts` export
// (lib.mjs makeDeck), so the C# deck and its tests see the same links.
import { countsAt, rank, screened } from './autotune.mjs';
import { cutLinks } from './lib.mjs';
import { createSimulator } from './simulate.mjs';

/** A buildDeck that applies `cuts` on top of `buildDeck`. */
export const withCuts = (buildDeck, cuts) => (counts) => cutLinks(buildDeck(counts), cuts);

/** The deck's links in the order they would be cut, as [a, b] pairs. */
export function cutOrder(tiles, { minDegree = 3 } = {}) {
  const nbrs = new Map(tiles.map((t) => [t.code, new Set(t.borders)]));
  const edges = [];
  for (const t of tiles) for (const b of t.borders) if (t.code < b) edges.push([t.code, b]);
  const bridges = new Set();
  const key = ([a, b]) => `${a}|${b}`;
  const connectedWithout = (a, b) => {
    const seen = new Set([a]);
    const queue = [a];
    while (queue.length) {
      const x = queue.pop();
      for (const y of nbrs.get(x)) {
        if ((x === a && y === b) || (x === b && y === a) || seen.has(y)) continue;
        if (y === b) return true;
        seen.add(y);
        queue.push(y);
      }
    }
    return false;
  };
  const order = [];
  let left = edges;
  for (;;) {
    let best = null, bestScore = -1;
    for (const e of left) {
      const [a, b] = e;
      const da = nbrs.get(a).size, db = nbrs.get(b).size;
      if (da <= minDegree || db <= minDegree || bridges.has(key(e))) continue;
      const score = da + db;
      if (score > bestScore) (best = e), (bestScore = score);
    }
    if (!best) return order;
    const [a, b] = best;
    // A link that is the only way between two parts of the deck stays one as other links go, so it is never cut.
    if (!connectedWithout(a, b)) {
      bridges.add(key(best));
      continue;
    }
    nbrs.get(a).delete(b);
    nbrs.get(b).delete(a);
    order.push(best);
    left = left.filter((e) => e !== best);
  }
}

/**
 * How many links of cutOrder to cut so the deck at its hardest copy counts reaches the target. Returns { cuts, s } where s
 * is the stats at the chosen cut (null when no cut was needed or none passes `check`). `check(tiles)` returns true
 * when a cut deck is still sound (every place reachable, every template winnable); cutting backs off until it is.
 */
export function findCuts({ buildDeck, full, target, days, players, games, seed, screen = 100, check = () => true, log = () => {} }) {
  const order = cutOrder(buildDeck());
  const evaluate = (k) => {
    const build = withCuts(buildDeck, order.slice(0, k));
    const tiles = build();
    const ladder = rank(tiles);
    // The hardest copy counts the sizing rules allow: if the cut deck reaches the target there, copy tuning can
    // settle it on the target, so no more links are cut than that needs.
    let counts = null;
    for (let level = -ladder.length; !counts && level <= 2 * ladder.length; level++) counts = countsAt(tiles, ladder, level, { days, full, players });
    if (!counts) return null;
    const sim = createSimulator({ buildDeck: build, days, players, games, seed });
    const s = screened(sim, full, counts, target, screen);
    log(`  cut ${k} of ${order.length} cuttable links: mean+sd ${s.meanPlusSd.toFixed(2)} at ${s.games} games`);
    return s;
  };
  let lo = 0, hi = order.length, found = null;
  while (lo <= hi) {
    const mid = Math.floor((lo + hi) / 2);
    const s = evaluate(mid);
    if (s && Number.isFinite(s.meanPlusSd) && s.meanPlusSd >= target) (found = { k: mid, s }), (hi = mid - 1);
    else lo = mid + 1;
  }
  // Too easy even with every cuttable link gone: cut them all, the closest it gets.
  let k = found ? found.k : order.length;
  let s = found ? found.s : null;
  const step = Math.max(1, Math.ceil(order.length / 20));
  while (k > 0 && !check(withCuts(buildDeck, order.slice(0, k))())) {
    k = Math.max(0, k - step);
    s = null;
  }
  return { cuts: order.slice(0, k), s, cuttable: order.length };
}
