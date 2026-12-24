// Shared pieces for route decks: trails and journeys, the fill-as-you-go decks (design/trail-mockup.html and
// design/journey-mockup.html, tile lists in design/deck-tiles/).
//
// Routes start empty and fill during the game. Each turn a player draws (the deck or a discard pile), then either
// places the tile in an empty slot it fits or discards it. A placed tile stays put, so it has to link to the tiles
// already on either side of it, and a placement is allowed only if the route can still be finished. The first full
// route wins. Weather tiles ("~" codes) are played as soon as they are drawn: each locks one day of every route until
// the drawer's next turn, and the drawer draws again.
//
// A trail module exports:
//   meta:      { className, title, kind: 'trail', country, summary }
//   days:      ['S W C', 'W C', ...]  each day's slots: S trailhead (start), W walk, C camp, F finish
//   stages:    [[stageName, [[code, name, kind, copies, tracks?], ...]], ...]  kind: start | walk | camp | finish;
//              tracks: space-separated track names ('classic salkantay'), default 'main'
//   anyStage:  [[code, name, kind, copies], ...]  fit any stage and link to every place of their neighbouring kind
//   transport: [[code, name, copies, tracks?, stage?], ...]  "$" walk tiles; with a stage name they run there and link
//              like its places, and without one they have no stage and link along their tracks anywhere
//   weather:   [[code, name, day, copies], ...]  day: the 1-based day the tile locks
//   links:     [[a, b], ...]  extra links; cuts: [[a, b], ...] links to drop
//   buildDeck = (counts) => makeTrail(module, counts)
// Two places link when they share a track and their stages are the same or next to each other. A route goes forward
// only: a place can't sit before one from an earlier stage.
//
// A journey module exports:
//   meta:    { className, title, kind: 'journey', countries: ['TUR', ...], summary }
//   legs:    [{ name, days, full: [0-based days of the leg that are full days], places: [[code, name, size, copies,
//            only?, gateway?], ...] }, ...]  size 0.5 or 1; only 'am' | 'pm' | null; gateway true for an airport,
//            station or port
//   travel:  [[code, name, from, to, copies], ...]  full-day "$" tiles joining a gateway of one leg to one of the next
//   weather: [[code, name, day, copies], ...]
//   links / cuts as for trails
//   buildDeck = (counts) => makeJourney(module, counts)
// Each leg is a city: its places all link to each other. A travel day sits between legs; the slot before it and the
// slot after it need gateways, and the travel tile links only its two gateways, so it must be the right pair.
import { basename, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

export const SLOT = { S: 'start', W: 'walk', C: 'camp', F: 'finish' };

/** A trail's deck: tiles { code, name, kinds, stage (null for any stage), tracks, count, borders, weatherDay }. */
export function makeTrail(mod, counts = {}) {
  const tiles = new Map();
  const add = (t) => {
    if (tiles.has(t.code)) throw new Error(`Duplicate code ${t.code}`);
    tiles.set(t.code, { ...t, count: counts[t.code] ?? t.count, borders: new Set() });
  };
  mod.stages.forEach(([, places], i) => {
    for (const [code, name, kind, count, tracks = 'main'] of places) {
      if (!['start', 'walk', 'camp', 'finish'].includes(kind)) throw new Error(`${code} kind ${kind}`);
      add({ code, name, kinds: [kind], stage: i + 1, tracks: new Set(tracks.split(' ')), count });
    }
  });
  for (const [code, name, kind, count] of mod.anyStage ?? []) add({ code, name, kinds: [kind], stage: null, tracks: null, count, any: true });
  for (const [code, name, count, tracks = 'main', where = null] of mod.transport ?? []) {
    if (!code.startsWith('$')) throw new Error(`transport ${code} needs a $ code`);
    // a transport tile runs in one stage (named) and links like a place there; without one it links along its tracks anywhere
    const stage = where === null ? null : mod.stages.findIndex(([n]) => n === where) + 1;
    if (stage === 0) throw new Error(`transport ${code}: no stage ${where}`);
    add({ code, name, kinds: ['walk'], stage, tracks: new Set(tracks.split(' ')), count });
  }
  for (const [code, name, day, count = 1] of mod.weather ?? []) {
    if (!code.startsWith('~')) throw new Error(`weather ${code} needs a ~ code`);
    tiles.set(code, { code, name, kinds: [], stage: null, count: counts[code] ?? count, borders: new Set(), weatherDay: day });
  }
  const list = [...tiles.values()];
  const join = (a, b) => {
    if (a === b) return;
    tiles.get(a).borders.add(b);
    tiles.get(b).borders.add(a);
  };
  const places = list.filter((t) => !t.weatherDay);
  const share = (a, b) => a.tracks.has('all') || b.tracks.has('all') || [...a.tracks].some((x) => b.tracks.has(x));
  for (const a of places) {
    for (const b of places) {
      if (a.code >= b.code) continue;
      if (a.any || b.any) {
        join(a.code, b.code);
        continue;
      }
      if (!share(a, b)) continue;
      if (a.stage !== null && b.stage !== null && Math.abs(a.stage - b.stage) > 1) continue;
      join(a.code, b.code);
    }
  }
  for (const [a, b] of mod.links ?? []) {
    if (!tiles.has(a) || !tiles.has(b)) throw new Error(`Unknown code in link ${a}–${b}`);
    join(a, b);
  }
  for (const [a, b] of mod.cuts ?? []) {
    if (!tiles.has(a) || !tiles.has(b)) throw new Error(`Unknown code in cut ${a}–${b}`);
    tiles.get(a).borders.delete(b);
    tiles.get(b).borders.delete(a);
  }
  return list;
}

/** A trail's slots in order: { day (1-based), kind, leg: null, gateway: false }. */
export function trailSlots(mod) {
  const slots = [];
  mod.days.forEach((d, i) => {
    for (const k of d.trim().split(/\s+/)) {
      if (!SLOT[k]) throw new Error(`day ${i + 1}: slot ${k}`);
      slots.push({ day: i + 1, kind: SLOT[k], leg: null, gateway: false });
    }
  });
  if (slots[0].kind !== 'start' || slots.at(-1).kind !== 'finish') throw new Error('a trail starts on a trailhead and ends at the finish');
  return slots;
}

/** A journey's deck: tiles { code, name, kinds, leg, gateway, count, borders, weatherDay }. */
export function makeJourney(mod, counts = {}) {
  const tiles = new Map();
  const add = (t) => {
    if (tiles.has(t.code)) throw new Error(`Duplicate code ${t.code}`);
    tiles.set(t.code, { ...t, count: counts[t.code] ?? t.count, borders: new Set() });
  };
  mod.legs.forEach((leg, i) => {
    for (const [code, name, size, count, only = null, gateway = false] of leg.places) {
      if (size !== 0.5 && size !== 1) throw new Error(`${code} size ${size}`);
      if (only && (size !== 0.5 || !['am', 'pm'].includes(only))) throw new Error(`${code} only ${only}`);
      if (gateway && size !== 0.5) throw new Error(`${code}: a gateway is a half day`);
      const kinds = size === 1 ? ['full'] : only ? [only] : ['am', 'pm'];
      add({ code, name, kinds, leg: i + 1, gateway, count, size, only });
    }
  });
  const legOf = (code) => tiles.get(code)?.leg;
  for (const [code, name, from, to, count] of mod.travel) {
    if (!code.startsWith('$')) throw new Error(`travel ${code} needs a $ code`);
    const a = legOf(from), b = legOf(to);
    if (!a || !b || b !== a + 1) throw new Error(`travel ${code}: ${from} → ${to} must join one leg to the next`);
    if (!tiles.get(from).gateway || !tiles.get(to).gateway) throw new Error(`travel ${code}: ${from} and ${to} must be gateways`);
    add({ code, name, kinds: ['travel'], leg: a, gateway: false, count, from, to });
  }
  for (const [code, name, day, count = 1] of mod.weather ?? []) {
    if (!code.startsWith('~')) throw new Error(`weather ${code} needs a ~ code`);
    tiles.set(code, { code, name, kinds: [], leg: null, count: counts[code] ?? count, borders: new Set(), weatherDay: day });
  }
  const join = (a, b) => {
    if (a === b) return;
    tiles.get(a).borders.add(b);
    tiles.get(b).borders.add(a);
  };
  const list = [...tiles.values()];
  for (const a of list) for (const b of list) if (!a.weatherDay && !b.weatherDay && a.kinds[0] !== 'travel' && b.kinds[0] !== 'travel' && a.leg === b.leg) join(a.code, b.code);
  for (const t of list) if (t.kinds[0] === 'travel') join(t.code, t.from), join(t.code, t.to);
  for (const [a, b] of mod.links ?? []) {
    if (!tiles.has(a) || !tiles.has(b)) throw new Error(`Unknown code in link ${a}–${b}`);
    join(a, b);
  }
  for (const [a, b] of mod.cuts ?? []) {
    tiles.get(a).borders.delete(b);
    tiles.get(b).borders.delete(a);
  }
  return list;
}

/** A journey's slots in order: each leg's days (full or AM + PM), then a travel day before the next leg. */
export function journeySlots(mod) {
  const slots = [];
  let day = 0;
  mod.legs.forEach((leg, i) => {
    for (let d = 0; d < leg.days; d++) {
      day++;
      if (leg.full.includes(d)) slots.push({ day, kind: 'full', leg: i + 1, gateway: false });
      else slots.push({ day, kind: 'am', leg: i + 1, gateway: false }, { day, kind: 'pm', leg: i + 1, gateway: false });
    }
    if (i < mod.legs.length - 1) {
      const last = slots.at(-1);
      if (last.kind === 'full') throw new Error(`leg ${leg.name} must end on a split day (its last slot needs a gateway)`);
      last.gateway = true;
      day++;
      slots.push({ day, kind: 'travel', leg: i + 1, gateway: false });
      if (mod.legs[i + 1].full.includes(0)) throw new Error(`leg ${mod.legs[i + 1].name} must start on a split day`);
    }
    if (i > 0) slots.find((s) => s.leg === i + 1 && s.kind !== 'travel').gateway = true;
  });
  return slots;
}

export const isTrail = (mod) => mod.meta.kind === 'trail';
export const slotsOf = (mod) => (isTrail(mod) ? trailSlots(mod) : journeySlots(mod));
export const tripDays = (slots) => slots.at(-1).day;

/** Whether the tile's kind (and leg, and gateway need) fits the slot, ignoring links and stage order. */
export function kindFits(tile, slot) {
  if (!tile.kinds.includes(slot.kind)) return false;
  if (slot.leg !== null && tile.leg !== slot.leg) return false;
  return !slot.gateway || tile.gateway;
}

/**
 * The rules engine for one deck, shared by the simulator and the checks (the game's C# port is RouteDeck.cs and Game.Rules.cs):
 * fits(route, tile, i, lockedDay) and completable(route), where route is an array of tiles or null.
 */
export function rules(tiles, slots) {
  const places = tiles.filter((t) => !t.weatherDay);
  const linked = (a, b) => a.borders.has(b.code);
  const stageOk = (route, i, tile) => {
    if (tile.stage === null || tile.stage === undefined) return true;
    for (let j = i - 1; j >= 0; j--) if (route[j] && route[j].stage != null) { if (route[j].stage > tile.stage) return false; break; }
    for (let j = i + 1; j < route.length; j++) if (route[j] && route[j].stage != null) { if (route[j].stage < tile.stage) return false; break; }
    return true;
  };
  const rawFits = (route, tile, i) =>
    !route[i] && kindFits(tile, slots[i]) &&
    (!route[i - 1] || linked(tile, route[i - 1])) && (!route[i + 1] || linked(tile, route[i + 1])) && stageOk(route, i, tile);

  /**
   * Whether every empty slot can still be filled, ignoring copies: a pass over the slots keeping, for each slot, the
   * (tile, last stage) pairs that can stand there after a valid start. Filled slots keep only their own tile. Places in
   * `gone` (every copy already placed in some route) can't fill an empty slot.
   */
  function completable(route, gone = null) {
    let states = new Map([['', { tile: null, stage: 0 }]]);
    for (let i = 0; i < slots.length; i++) {
      const next = new Map();
      const options = route[i] ? [route[i]] : places.filter((t) => kindFits(t, slots[i]) && !gone?.has(t.code));
      for (const { tile: prev, stage } of states.values()) {
        for (const t of options) {
          if (prev && !linked(prev, t)) continue;
          const s = t.stage ?? stage;
          if (t.stage != null && t.stage < stage) continue;
          // a later filled slot caps the stage
          next.set(`${t.code}|${s}`, { tile: t, stage: s });
        }
      }
      if (!next.size) return false;
      // drop states whose stage is already past the next filled stage
      const cap = route.slice(i + 1).find((x) => x && x.stage != null)?.stage ?? Infinity;
      states = new Map([...next].filter(([, v]) => v.stage <= cap));
      if (!states.size) return false;
    }
    return true;
  }

  function fits(route, tile, i, lockedDay = null, gone = null) {
    if (lockedDay !== null && slots[i].day === lockedDay) return false;
    if (!rawFits(route, tile, i)) return false;
    const next = [...route];
    next[i] = tile;
    return completable(next, gone);
  }

  /** Slots the tile can go in now. */
  const openSlots = (route, tile, lockedDay = null, gone = null) => slots.map((_, i) => i).filter((i) => fits(route, tile, i, lockedDay, gone));

  /** A tile on a discard pile that only fits the locked day can't be taken until the weather clears. */
  const blocked = (route, tile, lockedDay, gone = null) =>
    lockedDay !== null && openSlots(route, tile, lockedDay, gone).length === 0 && openSlots(route, tile, null, gone).length > 0;

  /** For each empty slot, how many distinct places could still stand there in some finished route. */
  function options(route, gone = null) {
    const fwd = [];
    let states = new Map([['', { tile: null, stage: 0 }]]);
    for (let i = 0; i < slots.length; i++) {
      const next = new Map();
      const opts = route[i] ? [route[i]] : places.filter((t) => kindFits(t, slots[i]) && !gone?.has(t.code));
      for (const { tile: prev, stage } of states.values()) {
        for (const t of opts) {
          if (prev && !linked(prev, t)) continue;
          if (t.stage != null && t.stage < stage) continue;
          const s = t.stage ?? stage;
          next.set(`${t.code}|${s}`, { tile: t, stage: s });
        }
      }
      const cap = route.slice(i + 1).find((x) => x && x.stage != null)?.stage ?? Infinity;
      states = new Map([...next].filter(([, v]) => v.stage <= cap));
      fwd.push(states);
    }
    // backward pass: keep states that can reach the end
    const alive = new Array(slots.length);
    alive[slots.length - 1] = new Set(fwd.at(-1).keys());
    for (let i = slots.length - 2; i >= 0; i--) {
      const keep = new Set();
      for (const [k, { tile, stage }] of fwd[i]) {
        for (const k2 of alive[i + 1]) {
          const n = fwd[i + 1].get(k2);
          if (linked(tile, n.tile) && (n.tile.stage == null ? n.stage === stage : n.tile.stage >= stage)) { keep.add(k); break; }
        }
      }
      alive[i] = keep;
    }
    return alive.map((set, i) => (route[i] ? 0 : new Set([...set].map((k) => k.split('|')[0])).size));
  }

  return { fits, openSlots, completable, blocked, options, places };
}

/** Checks the game's tests make: the empty route can be finished and every place can stand in some finished route. */
export function deckProblems(tiles, slots) {
  const r = rules(tiles, slots);
  const problems = [];
  const empty = slots.map(() => null);
  if (!r.completable(empty)) return ['the empty route cannot be finished'];
  const opts = new Set();
  // every place that can stand in some finished route
  for (let i = 0; i < slots.length; i++) for (const t of r.places) if (r.fits(empty, t, i)) opts.add(t.code);
  const dead = r.places.filter((t) => !opts.has(t.code)).map((t) => t.code);
  if (dead.length) problems.push(`never playable: [${dead}]`);
  return problems;
}

/** A route module's file: a bare name is tools/decks/routes/<name>.mjs. */
export function routeFile(nameOrPath) {
  if (/^[\w-]+$/.test(nameOrPath)) return fileURLToPath(new URL(`./${nameOrPath}.mjs`, import.meta.url));
  return resolve(nameOrPath);
}

/** The tiles with the links between each pair in `cuts` taken out. */
export function withCuts(tiles, cuts) {
  if (!cuts.length) return tiles;
  const byCode = new Map(tiles.map((t) => [t.code, { ...t, borders: new Set(t.borders) }]));
  for (const [a, b] of cuts) {
    if (!byCode.has(a) || !byCode.has(b)) throw new Error(`Unknown code in cut ${a}–${b}`);
    byCode.get(a).borders.delete(b);
    byCode.get(b).borders.delete(a);
  }
  return [...byCode.values()];
}

export async function loadRoute(nameOrPath) {
  const file = routeFile(nameOrPath);
  const mod = await import(`${pathToFileURL(file).href}?t=${Date.now()}`);
  // a module's `cuts` export (pairs of codes, written by balance.mjs) takes those links out of every deck it builds
  const cuts = mod.cuts ?? [];
  const buildDeck = (counts) => withCuts(mod.buildDeck(counts), cuts);
  return { ...mod, buildDeck, cuts, file, name: basename(file, '.mjs') };
}

export { isMain, parseArgs } from '../lib.mjs';
