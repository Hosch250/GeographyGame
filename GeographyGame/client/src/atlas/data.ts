import { useEffect, useState } from "react";
import { DECK_GEO, type DeckGeo, type Subregion } from "../game/geo/deckGeo";
import { boxOf, centroid, projLL, ringBoxes, smoothPath, unwrapAround, W, type Box, type Pt } from "./geo";
import type { PlaceClimate } from "./climate";
import { placeHolidays, type NationalDay, type PlaceHoliday } from "./holidays/catalog";
import { linkKind, type LinkKind } from "./themes";

/* ---------- files in public/atlas (tools/atlas-map/build-data.mjs) ---------- */

type Shape = { d: string; box: Box };
type OutlinesFile = { W: number; H: number; shapes: Record<string, Shape>; names: Record<string, string> };
type TransportGeo = { area?: Pt[]; at?: Pt; lines?: Pt[][]; hub?: Pt; from?: Pt; skip?: string };
type DeckFile = { id: string; name: string; tileSet: number; facts: string; tiles: { c: string; n: string; k: number }[]; edges: [string, string][] };
type DecksFile = { generatedAt: string; decks: DeckFile[]; transport: Record<string, TransportGeo>; themes: Record<string, string[]>;
  climate: Record<string, PlaceClimate>;
  /** National days, from the Factbook. */
  holidays: Record<string, NationalDay[]>;
};

/* ---------- the index the map works from ---------- */

export type TGeo = {
  kind: LinkKind;
  /** Path for a sea (closed) or a river, road or railway (open lines). */
  d?: string;
  /** Where a route line meets it and where its name goes. */
  anchor: Pt;
  /** The ports a cruise calls at, in order. */
  cruise?: Pt[];
  box: Box;
};

export type Deck = Omit<DeckFile, "tiles"> & {
  tiles: DeckFile["tiles"];
  tile: Record<string, DeckFile["tiles"][number]>;
  adj: Record<string, Set<string>>;
  /** Map position of each place (and each transport link's anchor). */
  pts: Record<string, Pt>;
  /** Subregion key of each place. */
  sub: Record<string, string>;
  subregions: Record<string, Subregion>;
  tgeo: Record<string, TGeo>;
};

export type PlaceInDeck = { d: Deck; sub: string; copies: number };
export type Place = { code: string; name: string; decks: PlaceInDeck[]; themes: string[]; climate?: PlaceClimate; holidays?: PlaceHoliday[] };
export type Link = { d: Deck; c: string; g: TGeo; key: string };

export type Atlas = {
  H: number;
  shapes: Record<string, Shape>;
  decks: Deck[];
  deckById: Record<string, Deck>;
  places: Record<string, Place>;
  links: Link[];
  linkByKey: Record<string, Link>;
  /** Places drawn as a fixed-size dot: their main landmass is too small to see or hover. */
  dots: Set<string>;
  generatedAt: string;
  mainBox(code: string): { box: Box; wrap: boolean; bigDim: number } | null;
  dotPos(code: string): Pt;
};

const isLink = (c: string) => c.startsWith("$");

function buildDeck(f: DeckFile, transport: Record<string, TransportGeo>): Deck {
  const geo: DeckGeo | undefined = DECK_GEO[f.tileSet];
  const d: Deck = { ...f, tile: {}, adj: {}, pts: {}, sub: {}, subregions: geo?.subregions ?? {}, tgeo: {} };
  for (const t of f.tiles) {
    d.tile[t.c] = t;
    d.adj[t.c] = new Set();
    const pl = geo?.places[t.c];
    if (pl && !isLink(t.c)) {
      d.sub[t.c] = pl[1];
      if (pl[2] != null && pl[3] != null) d.pts[t.c] = projLL([pl[2], pl[3]]);
    }
  }
  for (const [a, b] of f.edges) {
    d.adj[a]?.add(b);
    d.adj[b]?.add(a);
  }
  for (const t of f.tiles) {
    if (!isLink(t.c)) continue;
    const g = transport[`${f.id}:${t.c}`] ?? {};
    const ms = [...d.adj[t.c]].filter((c) => d.pts[c]);
    const pts: Pt[] = [];
    let path: string | undefined, anchor: Pt | undefined, cruise: Pt[] | undefined;
    if (g.area) {
      const p = g.area.map(projLL);
      path = smoothPath(p, true);
      anchor = g.at ? projLL(g.at) : centroid(p);
      pts.push(...p);
    }
    if (g.lines) {
      const ls = g.lines.map((l) => l.map(projLL));
      path = ls.map((l) => smoothPath(l, false)).join("");
      const long = ls.reduce((a, b) => (b.length > a.length ? b : a));
      anchor = long[Math.floor(long.length / 2)];
      pts.push(...ls.flat());
    }
    if (g.hub) {
      anchor = projLL(g.hub);
      pts.push(anchor, ...unwrapAround(ms.map((c) => d.pts[c]), anchor[0]));
    }
    if (g.from) {
      // a cruise calls at each place in turn, always sailing to the nearest one not yet visited
      let cur = projLL(g.from);
      const route = [cur];
      const left = ms.filter((c) => c !== g.skip);
      while (left.length) {
        let bi = 0, bd = Infinity;
        left.forEach((c, i) => {
          const [x, y] = unwrapAround([d.pts[c]], cur[0])[0];
          const dd = Math.hypot(x - cur[0], y - cur[1]);
          if (dd < bd) { bd = dd; bi = i; }
        });
        cur = unwrapAround([d.pts[left[bi]]], cur[0])[0];
        route.push(cur);
        left.splice(bi, 1);
      }
      anchor = route[0];
      cruise = route;
      pts.push(...route);
    }
    if (!anchor) {
      anchor = ms.length ? centroid(unwrapAround(ms.map((c) => d.pts[c]), d.pts[ms[0]][0])) : [W / 2, 300];
      pts.push(anchor);
    }
    d.tgeo[t.c] = { kind: linkKind(t.n), d: path, anchor, cruise, box: boxOf(unwrapAround(pts, pts[0][0])) };
    d.pts[t.c] = anchor;
  }
  return d;
}

function buildAtlas(o: OutlinesFile, f: DecksFile): Atlas {
  const decks = f.decks.map((x) => buildDeck(x, f.transport));
  const places: Record<string, Place> = {};
  for (const d of decks) {
    for (const t of d.tiles) {
      if (isLink(t.c)) continue;
      const p = (places[t.c] ??= { code: t.c, name: t.n, decks: [], themes: f.themes[t.c] ?? ["temperate"] });
      p.decks.push({ d, sub: d.sub[t.c], copies: t.k });
    }
  }
  for (const c of Object.keys(o.shapes)) places[c] ??= { code: c, name: o.names[c] ?? c, decks: [], themes: f.themes[c] ?? ["temperate"] };
  // this year's dates: the moving holidays are worked out each time the atlas loads
  const year = new Date().getFullYear();
  for (const p of Object.values(places)) {
    p.climate = f.climate?.[p.code];
    p.holidays = placeHolidays(p.code, year, f.holidays?.[p.code]);
  }

  const mainBoxes = new Map<string, ReturnType<Atlas["mainBox"]>>();
  // postcard / fly-to box: main landmasses only, unwrapped across the date line
  const mainBox = (code: string) => {
    if (mainBoxes.has(code)) return mainBoxes.get(code)!;
    const s = o.shapes[code];
    let out: ReturnType<Atlas["mainBox"]> = null;
    if (s) {
      const rings = ringBoxes(s.d);
      const big = Math.max(...rings.map((r) => r.a));
      const main = rings.filter((r) => r.a >= big * 0.04);
      const xs = main.map((r) => (r.x0 + r.x1) / 2);
      const wrap = Math.max(...xs) - Math.min(...xs) > W / 2;
      let b: Box = [Infinity, Infinity, -Infinity, -Infinity];
      for (const r of main) {
        const sh = wrap && (r.x0 + r.x1) / 2 < W / 2 ? W : 0;
        b = [Math.min(b[0], r.x0 + sh), Math.min(b[1], r.y0), Math.max(b[2], r.x1 + sh), Math.max(b[3], r.y1)];
      }
      const top = rings.find((r) => r.a === big)!;
      out = { box: b, wrap, bigDim: Math.max(top.x1 - top.x0, top.y1 - top.y0) };
    }
    mainBoxes.set(code, out);
    return out;
  };
  const dotPos = (c: string): Pt => {
    const d = places[c]?.decks[0]?.d;
    if (d?.pts[c]) return d.pts[c];
    const s = o.shapes[c];
    return s ? [(s.box[0] + s.box[2]) / 2, (s.box[1] + s.box[3]) / 2] : [W / 2, 300];
  };
  const dots = new Set(Object.keys(places).filter((c) => {
    const mb = mainBox(c);
    return !mb || mb.bigDim < 4;
  }));
  const links = decks.flatMap((d) => Object.entries(d.tgeo).map(([c, g]) => ({ d, c, g, key: d.id + c })));
  return {
    H: o.H,
    shapes: o.shapes,
    decks,
    deckById: Object.fromEntries(decks.map((d) => [d.id, d])),
    places,
    links,
    linkByKey: Object.fromEntries(links.map((l) => [l.key, l])),
    dots,
    generatedAt: f.generatedAt,
    mainBox,
    dotPos,
  };
}

/* ---------- loading: once per page, shared by every map ---------- */

let loaded: Atlas | null = null;
let loading: Promise<Atlas> | null = null;

async function getJson<T>(url: string): Promise<T> {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  return (await res.json()) as T;
}

export function loadAtlas(): Promise<Atlas> {
  loading ??= Promise.all([getJson<OutlinesFile>("/atlas/outlines.json"), getJson<DecksFile>("/atlas/decks.json")])
    .then(([o, f]) => (loaded = buildAtlas(o, f)))
    .catch((e) => {
      loading = null; // let a later mount try again
      throw e;
    });
  return loading;
}

/** The atlas data, or null while it loads; `error` is set if it couldn't be fetched. */
export function useAtlas(): { atlas: Atlas | null; error: string | null } {
  const [state, setState] = useState<{ atlas: Atlas | null; error: string | null }>({ atlas: loaded, error: null });
  useEffect(() => {
    if (state.atlas) return;
    let live = true;
    loadAtlas().then(
      (atlas) => live && setState({ atlas, error: null }),
      (e: unknown) => live && setState({ atlas: null, error: e instanceof Error ? e.message : String(e) }),
    );
    return () => {
      live = false;
    };
  }, [state.atlas]);
  return state;
}

/** Deck for a backend TileSet number. */
export const deckForTileSet = (atlas: Atlas, tileSet: number) => atlas.decks.find((d) => d.tileSet === tileSet) ?? null;

/** Bounding box of a deck's places, unwrapped across the date line. */
export function deckBox(d: Deck): Box {
  const xs: number[] = [], ys: number[] = [];
  let ref: number | null = null;
  for (const [c, [x, y]] of Object.entries(d.pts)) {
    if (isLink(c)) continue;
    let xx = x;
    if (ref == null) ref = x;
    else xx += Math.round((ref - x) / W) * W;
    xs.push(xx);
    ys.push(y);
  }
  return [Math.min(...xs) - 30, Math.min(...ys) - 40, Math.max(...xs) + 30, Math.max(...ys) + 40];
}

/** The place and its neighbours in the deck shown, for flying to a place. */
export function placeBox(atlas: Atlas, c: string, deckId: string | null): Box {
  const mb = atlas.mainBox(c);
  const [px, py] = atlas.dotPos(c);
  let b: Box = mb ? [...mb.box] : [px - 20, py - 15, px + 20, py + 15];
  const ref = (b[0] + b[2]) / 2, cy = (b[1] + b[3]) / 2;
  // pull in the neighbours, but not far-off centre points (Russia's, seen from Japan)
  const reach = Math.max(250, 3 * Math.max(b[2] - b[0], b[3] - b[1]));
  for (const x of atlas.places[c]?.decks ?? []) {
    if (deckId && x.d.id !== deckId) continue;
    for (const n of x.d.adj[c]) {
      if (isLink(n) || !x.d.pts[n]) continue;
      let [nx] = x.d.pts[n];
      const ny = x.d.pts[n][1];
      nx += Math.round((ref - nx) / W) * W;
      if (Math.hypot(nx - ref, ny - cy) > reach) continue;
      b = [Math.min(b[0], nx - 8), Math.min(b[1], ny - 8), Math.max(b[2], nx + 8), Math.max(b[3], ny + 8)];
    }
  }
  return b;
}

/** Shortest chain of tiles from `a` to `b`, trying the preferred deck first and keeping the shortest found. */
export function findRoute(atlas: Atlas, a: string, b: string, preferDeck: string | null): { deck: string; path: string[] } | { err: string } {
  const A = atlas.places[a], B = atlas.places[b];
  if (!A || !B) return { err: "Pick both places from the list." };
  const common = A.decks.map((x) => x.d).filter((d) => B.decks.some((y) => y.d === d));
  const order = preferDeck ? [...common.filter((d) => d.id === preferDeck), ...common.filter((d) => d.id !== preferDeck)] : common;
  if (!order.length) return { err: `${A.name} and ${B.name} aren't in the same deck, so no route can join them.` };
  let best: { deck: string; path: string[] } | null = null;
  for (const d of order) {
    const prev: Record<string, string | null> = { [a]: null };
    const q = [a];
    while (q.length) {
      const c = q.shift()!;
      if (c === b) break;
      for (const n of d.adj[c] ?? []) {
        if (n in prev) continue;
        // transport tiles can sit in the middle of a route, so they're only stepping stones
        prev[n] = c;
        q.push(n);
      }
    }
    if (!(b in prev)) continue;
    const path: string[] = [];
    for (let c: string | null = b; c; c = prev[c]) path.unshift(c);
    if (!best || path.length < best.path.length) best = { deck: d.id, path };
  }
  return best ?? { err: "No chain of connections joins them." };
}

/** Atlas deck ids (?deck=) by the backend's TileSet number, for links into the atlas before its data has loaded. */
export const ATLAS_DECK_IDS = ["NorthAmerica", "SouthAmerica", "Europe", "Africa", "Asia", "Oceania"] as const;
