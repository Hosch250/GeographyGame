// Plays bot games with a route deck (a trail or journey, routelib.mjs) and reports how long they take.
//   node simulate.mjs incatrail [--players 4] [--games 1000] [--seed 1] [--cap 400] [--shuffles 15]
//
// The rules are the game's (Game.Turns.cs): routes start empty; a turn is a draw (the deck, or the top of a discard pile
// that isn't blocked by weather) and then a placement in an empty slot the tile fits, or a discard. A weather tile
// drawn from the deck locks its day for everyone until the drawer's next turn, leaves the game, and the drawer draws
// again. At the end of each turn, a pile the turn emptied is dealt a new top tile from the deck. When the
// deck runs out the discard piles (all but their top tiles) are shuffled back in. The first full route wins.
//
// A route that can no longer be finished (the copies of a place it needs are all placed in routes) puts one of its
// tiles back on a discard pile in place of its turn (Game.Turns.cs, ReturnTile).
//
// The bots take a discard tile when it fits their route, and place a tile where it leaves the most options open:
// the sum over empty slots of log(1 + places that could still go there). A game still going after --cap rounds
// (turns per player) counts as stalled, at cap + 1 rounds, and so does one past --shuffles reshuffles (15, as the city
// and country simulator stops); a stalled game counts as shuffles + 1 reshuffles.
//
// It reports rounds before a win and tiles put back per game (balance.mjs balances on the put-backs).
//
// As a library: createRouteSim({ buildDeck, slots, players, games, seed, cap, shuffles }) gives { stats(counts, n), report }.
import { isMain, loadRoute, parseArgs, rules, slotsOf } from './routelib.mjs';

export function createRouteSim({ buildDeck, slots, players = 4, games = 1000, seed: startSeed = 1, cap = 80, shuffles: maxShuffles = 15 }) {
  let seed;
  const rand = () => {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const shuffle = (a) => {
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };

  function play(tiles, r) {
    const deck = shuffle(tiles.flatMap((t) => Array.from({ length: t.count }, () => t)));
    const piles = [[], [], []];
    // deal onto every empty pile from the deck, weather going to the bottom (the opening reveal, and the refill at the end
    // of each turn: Game.Seeding.cs RefillDiscards); a pile waits while the deck has no place left
    const refill = () => {
      for (const pile of piles) {
        if (pile.length) continue;
        if (!deck.some((t) => !t.weatherDay)) return;
        while (deck[0].weatherDay) deck.push(deck.shift());
        pile.push(deck.shift());
      }
    };
    refill();
    const routes = Array.from({ length: players }, () => slots.map(() => null));
    let locked = null, lockedBy = null, reshuffles = 0, lifts = 0;
    // places with every copy already placed in some route
    const placed = new Map();
    let gone = new Set();
    const score = (route) => r.options(route, gone).reduce((a, n, i) => a + (route[i] ? 0 : Math.log1p(n)), 0);
    const bestPlacement = (route, tile) => {
      let best = null;
      for (const i of r.openSlots(route, tile, locked, gone)) {
        const next = [...route];
        next[i] = tile;
        const s = score(next) + 2; // filling a slot is progress
        if (!best || s > best.s) best = { i, s };
      }
      return best;
    };
    for (let round = 1; round <= cap; round++) {
      for (let p = 0; p < players; p++) {
        if (lockedBy === p) locked = lockedBy = null;
        const route = routes[p];
        // a route that can no longer be finished (its places' copies are used up elsewhere) puts one tile back on a
        // discard pile, the one that opens the most options, in place of the turn
        if (route.some(Boolean) && !r.completable(route, gone)) {
          let lift = null;
          route.forEach((t, i) => {
            if (!t) return;
            const next = [...route];
            next[i] = null;
            const ok = r.completable(next, gone);
            const s = (ok ? 1000 : 0) + score(next);
            if (!lift || s > lift.s) lift = { i, s };
          });
          const t = route[lift.i];
          route[lift.i] = null;
          placed.set(t.code, placed.get(t.code) - 1);
          gone = new Set([...gone].filter((c) => c !== t.code));
          const empty = piles.findIndex((pile) => !pile.length);
          piles[empty >= 0 ? empty : Math.floor(rand() * 3)].push(t);
          lifts++;
          refill();
          continue;
        }
        let hand = null;
        while (!hand) {
          // a discard that fits beats the deck
          let take = null;
          piles.forEach((pile, k) => {
            const top = pile.at(-1);
            if (!top || r.blocked(route, top, locked, gone)) return;
            const b = bestPlacement(route, top);
            if (b && (!take || b.s > take.s)) take = { k, s: b.s };
          });
          if (take) {
            hand = piles[take.k].pop();
            break;
          }
          if (!deck.length) {
            const pool = piles.flatMap((pile) => pile.splice(0, pile.length - 1));
            if (!pool.length) return { rounds: cap + 1, reshuffles: maxShuffles + 1, stalled: true };
            deck.push(...shuffle(pool));
            if (++reshuffles > maxShuffles) return { rounds: cap + 1, reshuffles: maxShuffles + 1, stalled: true };
          }
          const t = deck.shift();
          if (t.weatherDay) {
            locked = t.weatherDay;
            lockedBy = p;
            continue;
          }
          hand = t;
        }
        const b = bestPlacement(route, hand);
        if (b) {
          route[b.i] = hand;
          if (route.every(Boolean)) return { rounds: round, reshuffles, stalled: false, lifts };
          placed.set(hand.code, (placed.get(hand.code) ?? 0) + 1);
          if (placed.get(hand.code) >= hand.count) gone = new Set([...gone, hand.code]);
        } else {
          const empty = piles.findIndex((pile) => !pile.length);
          piles[empty >= 0 ? empty : Math.floor(rand() * 3)].push(hand);
        }
        // the turn is over: deal onto the piles it emptied
        refill();
      }
    }
    return { rounds: cap + 1, reshuffles: maxShuffles + 1, stalled: true };
  }

  function stats(counts = {}, n = games) {
    seed = startSeed;
    const tiles = buildDeck(counts);
    const r = rules(tiles, slots);
    const results = [];
    for (let g = 0; g < n; g++) results.push(play(tiles, r));
    const xs = results.map((x) => x.rounds);
    const mean = xs.reduce((a, b) => a + b, 0) / xs.length;
    const sd = Math.sqrt(xs.reduce((a, b) => a + (b - mean) ** 2, 0) / xs.length);
    const stats = {
      games: n, mean, sd, meanPlusSd: mean + sd,
      stalled: results.filter((x) => x.stalled).length,
      reshuffles: results.reduce((a, x) => a + x.reshuffles, 0) / n,
      // mean + 1 SD of reshuffles before a win: what balance.mjs tunes to, as the city and country balancer does
      reshufflesSd: Math.sqrt(results.reduce((a, x) => a + x.reshuffles ** 2, 0) / n - (results.reduce((a, x) => a + x.reshuffles, 0) / n) ** 2),
      lifts: results.reduce((a, x) => a + (x.lifts ?? 0), 0) / n,
      total: tiles.reduce((a, t) => a + t.count, 0),
    };
    stats.shuffles = stats.reshuffles + stats.reshufflesSd;
    return stats;
  }

  const report = (s) =>
    console.log(`rounds mean ${s.mean.toFixed(2)} sd ${s.sd.toFixed(2)} mean+sd ${s.meanPlusSd.toFixed(2)} | stalled ${s.stalled} of ${s.games} | reshuffles ${s.reshuffles.toFixed(2)} (mean+sd ${s.shuffles.toFixed(2)}) | tiles put back ${s.lifts.toFixed(2)} a game | ${s.total} tiles`);

  return { stats, report, games };
}

if (isMain(import.meta.url)) {
  const args = parseArgs();
  const mod = await loadRoute(args._[0] ?? 'incatrail');
  const slots = slotsOf(mod);
  const sim = createRouteSim({ buildDeck: mod.buildDeck, slots, players: Number(args.players ?? 4), games: Number(args.games ?? 1000), seed: Number(args.seed ?? 1), cap: Number(args.cap ?? 400), shuffles: Number(args.shuffles ?? 15) });
  const t0 = Date.now();
  sim.report(sim.stats());
  console.log(`${((Date.now() - t0) / 1000).toFixed(1)} s`);
}
