// Plays many bot games with a destination deck under design/half-day-rules.md and reports how many reshuffles it
// takes before someone wins. Balance target (balance.mjs): mean + 1 standard deviation of reshuffles-at-win is about 4.
//
//   node simulate.mjs [--deck peru] [--players 4] [--days 8] [--full 3] [--games 1000] [--seed 1] [--sweep]
//                    [--deal aside-first] [--cap 15]
//
// --deck is a deck module's name in this folder or a path to one.
//
// A route is the trip's slots in order (day 1 AM, day 1 PM, day 2 full, ...). It wins when every slot links to
// the next one and neither end is a transport ("$") tile, as the continent decks win today.
//
// The bots plan: of every winning route that fits their slots, they find the one that keeps the most tiles they
// already hold (forward and backward Viterbi passes over the link graph), then take and keep tiles that bring them
// closer to it. A game still going after 15 reshuffles (--cap) counts as stalled, and so does one where the bots only
// pass tiles to each other through the discards, never drawing, for longer than drawing would take to reach the cap.
//
// As a library: createSimulator({ buildDeck, days, players, games, seed, asideFirst, cap }) gives { stats, report }.
// stats(full, counts) restarts from the seed on every call.
import { isMain, loadDeck, parseArgs, templates as makeTemplates } from './lib.mjs';

export function createSimulator({ buildDeck, days = 8, players = 4, games = 1000, seed: startSeed = 1, asideFirst = true, cap: maxReshuffles = 15 }) {
  const templates = (full) => makeTemplates(days, full);
  let seed;
  function rand() {
    // mulberry32
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }
  function shuffle(a) {
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
  
  function slotsFor(template) {
    const slots = [];
    for (let d = 0; d < days; d++) {
      if (template.includes(d)) slots.push('full');
      else slots.push('am', 'pm');
    }
    return slots;
  }
  
  /** A full tile fits a full slot; a half tile fits an AM or PM slot unless it is marked for the other one. */
  function fits(tile, slot) {
    return slot === 'full' ? tile.size === 1 : tile.size === 0.5 && (!tile.only || tile.only === slot);
  }
  
  function prepare(tiles) {
    tiles.forEach((t, i) => (t.id = i));
    const byCode = new Map(tiles.map((t) => [t.code, t]));
    for (const t of tiles) {
      t.link = t.code.startsWith('$');
      t.nbrs = Int32Array.from([...t.borders].filter((b) => byCode.has(b)).map((b) => byCode.get(b).id));
      t.nbrSet = new Set(t.nbrs);
    }
    return tiles;
  }
  
  function play(tiles, full) {
    const n = tiles.length;
    const NEG = -1e9;
    const linked = (a, b) => a.nbrSet.has(b.id);
  
    let deck = shuffle(tiles.flatMap((t) => Array(t.count).fill(t)));
    const tpls = templates(full);
    const routes = [];
    const routeSlots = [];
    const aside = [];
    for (let p = 0; p < players; p++) {
      const slots = slotsFor(tpls[Math.floor(rand() * 3)]);
      routeSlots.push(slots);
      const route = [];
      for (const slot of slots) {
        let t;
        // --deal aside-first: a set-aside tile that fits this slot is used before drawing again.
        const k = asideFirst ? aside.findIndex((a) => fits(a, slot)) : -1;
        if (k >= 0) t = aside.splice(k, 1)[0];
        else while ((t = deck.pop()) && !fits(t, slot)) aside.push(t);
        if (!t) return { result: 'undealt' };
        route.push(t);
      }
      routes.push(route);
    }
    deck = shuffle(deck.concat(aside));
    if (deck.length < 4) return { result: 'undealt' };
    const discards = [[deck.pop()], [deck.pop()], [deck.pop()]];
  
    const wins = (r) => {
      if (r[0].link || r[r.length - 1].link) return false;
      for (let i = 1; i < r.length; i++) if (!linked(r[i - 1], r[i])) return false;
      return true;
    };
  
    // fb[i][t]: most held tiles a winning route through tile t at slot i keeps, not counting slot i itself.
    function plan(r, slots, me) {
      const L = r.length;
      // A tile can be planned for a slot only if the player holds it there or a copy is still out of everyone's routes.
      const free = new Int32Array(n);
      for (const t of tiles) free[t.id] = t.count;
      for (const route of routes) for (const t of route) free[t.id]--;
      const allowed = (i, t) =>
        fits(t, slots[i]) && !((i === 0 || i === L - 1) && t.link) && (r[i].id === t.id || free[t.id] > 0);
      const F = new Array(L), B = new Array(L);
      for (let i = 0; i < L; i++) {
        const f = new Float64Array(n).fill(NEG);
        for (const t of tiles) {
          if (!allowed(i, t)) continue;
          if (i === 0) { f[t.id] = 0; continue; }
          const prev = F[i - 1], held = r[i - 1].id;
          let best = NEG;
          for (const u of t.nbrs) {
            const w = prev[u] + (held === u ? 1 : 0);
            if (w > best) best = w;
          }
          f[t.id] = best;
        }
        F[i] = f;
      }
      for (let i = L - 1; i >= 0; i--) {
        const b = new Float64Array(n).fill(NEG);
        for (const t of tiles) {
          if (!allowed(i, t)) continue;
          if (i === L - 1) { b[t.id] = 0; continue; }
          const next = B[i + 1], held = r[i + 1].id;
          let best = NEG;
          for (const u of t.nbrs) {
            const w = next[u] + (held === u ? 1 : 0);
            if (w > best) best = w;
          }
          b[t.id] = best;
        }
        B[i] = b;
      }
      const fb = new Array(L), maxFb = new Array(L);
      for (let i = 0; i < L; i++) {
        const row = new Float64Array(n);
        let m = NEG;
        for (let t = 0; t < n; t++) {
          row[t] = F[i][t] + B[i][t];
          if (row[t] > m) m = row[t];
        }
        fb[i] = row;
        maxFb[i] = m;
      }
      return { fb, maxFb };
    }
  
    // Value of putting `tile` in slot i: the best plan's kept-tile count, with local links as a tie-break.
    function bestPlacement(route, slots, p, tile) {
      let best = { gain: 0, index: -1 };
      for (let i = 0; i < route.length; i++) {
        if (!fits(tile, slots[i])) continue;
        const withNew = Math.max(p.maxFb[i], p.fb[i][tile.id] + 1);
        const withOld = Math.max(p.maxFb[i], p.fb[i][route[i].id] + 1);
        const localLinks = (t) =>
          (i > 0 && linked(route[i - 1], t) ? 1 : 0) + (i < route.length - 1 && linked(t, route[i + 1]) ? 1 : 0);
        const gain = withNew - withOld + (localLinks(tile) - localLinks(route[i])) / 10;
        if (gain > best.gain) best = { gain, index: i };
      }
      return best;
    }
  
    let reshuffles = 0;
    let turns = 0;
    // A game drawing every turn passes the reshuffle cap within (cap + 1) decks of turns. Bots can also trade tiles
    // through the discards without drawing, so reshuffles never grow: a game that has gone that many turns, or that
    // has gone a whole deck's worth of turns without anyone drawing, is stalled too. Stalled games are by far the
    // slowest to play, so they are cut off as soon as they are known to be stuck.
    const inPlay = tiles.reduce((a, t) => a + t.count, 0) - players * routeSlots[0].length;
    const maxTurns = (maxReshuffles + 1) * Math.max(inPlay, 1);
    const maxDry = Math.max(inPlay, 4 * players);
    let sinceDraw = 0;
    for (let p = 0; ; p = (p + 1) % players, turns++) {
      if (turns > maxTurns || sinceDraw > maxDry) return { result: 'stalled', reshuffles, turns };
      const route = routes[p];
      const slots = routeSlots[p];
      const pl = plan(route, slots, p);
  
      // Take a discard top if it moves the plan forward; otherwise draw blind.
      let bestPile = -1;
      let bestGain = 0.5;
      discards.forEach((pile, k) => {
        if (!pile.length) return;
        const { gain } = bestPlacement(route, slots, pl, pile[pile.length - 1]);
        if (gain > bestGain) { bestGain = gain; bestPile = k; }
      });
      let tile;
      if (bestPile >= 0) {
        tile = discards[bestPile].pop();
        sinceDraw++;
      } else {
        sinceDraw = 0;
        if (!deck.length) {
          deck = shuffle(discards.flatMap((pile) => pile.splice(0, pile.length - 1)));
          reshuffles++;
          if (!deck.length) return { result: 'dry', reshuffles, turns };
          if (reshuffles > maxReshuffles) return { result: 'stalled', reshuffles, turns };
        }
        tile = deck.pop();
      }
  
      const { gain, index } = bestPlacement(route, slots, pl, tile);
      let out = tile;
      if (index >= 0 && gain > 0) {
        out = route[index];
        route[index] = tile;
      }
      discards[Math.floor(rand() * 3)].push(out);
  
      if (wins(route)) return { result: 'won', reshuffles, turns };
    }
  }
  
  /** Stats over `n` games (default: the simulator's games); the first n games are the same for any n. */
  // stopStalls ends the sample early once that many games have stalled: the deck is clearly too hard by then, and
  // stalled games are by far the slowest to play. The stats then cover only the games played.
  function stats(full, counts, n = games, { stopStalls = Infinity } = {}) {
    seed = startSeed; // every count vector sees the same games, so comparisons are fair
    const tiles = prepare(buildDeck(counts));
    const results = [];
    let stalls = 0;
    for (let g = 0; g < n && stalls < stopStalls; g++) {
      const r = play(tiles, full);
      if (r.result === 'stalled') stalls++;
      results.push(r);
    }
    n = results.length;
    const won = results.filter((r) => r.result === 'won');
    // Stalled and dry games count as cap + 1 reshuffles, so they still widen the spread rather than vanish.
    const xs = results.filter((r) => r.result !== 'undealt').map((r) => (r.result === 'won' ? r.reshuffles : maxReshuffles + 1));
    const mean = xs.reduce((a, b) => a + b, 0) / xs.length;
    const sd = Math.sqrt(xs.reduce((a, b) => a + (b - mean) ** 2, 0) / xs.length);
    const sorted = [...xs].sort((a, b) => a - b);
    const count = (k) => results.filter((r) => r.result === k).length;
    const fullTiles = tiles.filter((t) => t.size === 1).reduce((a, t) => a + t.count, 0);
    const total = tiles.reduce((a, t) => a + t.count, 0);
    return {
      full, games: n, mean, sd, meanPlusSd: mean + sd,
      p50: sorted[Math.floor(0.5 * sorted.length)], p84: sorted[Math.floor(0.8413 * sorted.length)],
      within5: won.filter((r) => r.reshuffles <= 5).length / results.length,
      turns: won.reduce((a, r) => a + r.turns, 0) / won.length,
      stalled: count('stalled'), dry: count('dry'), undealt: count('undealt'), total, fullTiles,
    };
  }
  
  function report(s, log = console.log) {
    const slots = 2 * days - s.full;
    log(
      `full ${s.full} (${slots} slots) | deck ${s.total}, ${s.fullTiles} full (${Math.round((100 * s.fullTiles) / s.total)}%)` +
        ` | reshuffles mean ${s.mean.toFixed(2)} sd ${s.sd.toFixed(2)} mean+sd ${s.meanPlusSd.toFixed(2)}` +
        ` median ${s.p50} p84 ${s.p84} | won by 5: ${(100 * s.within5).toFixed(0)}% | turns ${s.turns.toFixed(0)}` +
        ` | stalled ${s.stalled} dry ${s.dry} undealt ${s.undealt} of ${s.games}`,
    );
  }

  return { stats, report, games, days, players };
}

if (isMain(import.meta.url)) {
  const args = parseArgs();
  const { buildDeck, meta } = await loadDeck(args.deck ?? 'peru');
  const days = Number(args.days ?? meta?.tripDays ?? 8);
  const { stats, report } = createSimulator({
    buildDeck, days, players: Number(args.players ?? 4), games: Number(args.games ?? 1000), seed: Number(args.seed ?? 1),
    asideFirst: args.deal === 'aside-first', cap: Number(args.cap ?? 15),
  });
  if (args.sweep) for (let f = 0; f <= days; f++) report(stats(f));
  else report(stats(Number(args.full ?? meta?.templateFullDays ?? 3)));
}
