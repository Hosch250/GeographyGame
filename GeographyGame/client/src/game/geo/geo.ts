import type { Game, Tile } from "../../api/types";
import { dayKind, placeOf } from "../destination";
import { isTrail, stageColor, stageName, tripPlace } from "../trip";
import { RouteSlotKind } from "../../api/types";
import { DECK_GEO, LINK_SUBREGION, type DeckGeo, type LonLat, type Subregion } from "./deckGeo";

/** Transport tiles ("$" codes) link countries but cannot start or end a winning route. */
export const isTransport = (iso: string) => iso.startsWith("$");

const UNKNOWN_SUBREGION: Subregion = { name: "", color: "#8fa3bd" };

/** Name, subregion and kind of a place in a deck. Falls back to the tile's own name when the deck has no entry. */
export function placeInfo(tileSet: number, tile: Tile) {
  const geo = DECK_GEO[tileSet];
  const place = geo?.places[tile.iso];
  const transport = isTransport(tile.iso);
  const subregion = transport ? LINK_SUBREGION : ((place && geo.subregions[place[1]]) ?? UNKNOWN_SUBREGION);
  // transport links count the countries they reach; places count every border, links included
  const borders = transport ? tile.bordersISOs.filter((iso) => !isTransport(iso)).length : tile.bordersISOs.length;
  return { name: place?.[0] ?? tile.name, subregion, transport, borders };
}

/** A place's name in a deck, for neighbour lists (bordersISOs only carry codes). */
export const placeName = (tileSet: number, iso: string) => DECK_GEO[tileSet]?.places[iso]?.[0] ?? iso;

/** Band colours for destination tiles, by the kind of day they take. */
const DAY_COLORS: Record<string, string> = {
  "Full day": "#9c4fb8",
  "Half day": "#3f9a8a",
  "Morning only": "#d9892a",
  "Afternoon only": "#6b7fd6",
};

/**
 * `placeInfo` for any game. A destination deck has no map data, so its "subregion" band says what kind of day the
 * place takes (full, half, morning or afternoon only), and it counts every link.
 */
/** Band colours for trail and journey tiles, by the kind of slot they take. */
const TRIP_COLORS: Partial<Record<RouteSlotKind, string>> = {
  [RouteSlotKind.Start]: "#3f9a8a",
  [RouteSlotKind.Walk]: "#6b8f3a",
  [RouteSlotKind.Camp]: "#d9892a",
  [RouteSlotKind.Finish]: "#c0504d",
  [RouteSlotKind.Full]: "#9c4fb8",
  [RouteSlotKind.Am]: "#3f9a8a",
  [RouteSlotKind.Travel]: "#6b7fd6",
};

/**
 * `gamePlaceInfo` for a trail or journey: the band names the stage or city, in that stage's or city's colour (the slot
 * kind is in words wherever the tile is described). Places of any stage or city take the slot kind's colour.
 */
function tripPlaceInfo(game: Game, tile: Tile) {
  const route = game.route!;
  const place = tripPlace(route, tile.iso);
  const transport = isTransport(tile.iso);
  const kind = place?.fits[0];
  const name = !place
    ? ""
    : place.weatherDay != null
      ? "Weather"
      : place.section != null
        ? // a trail's stages go in order: the band numbers them
          isTrail(route) && route.sections.length > 1
          ? `${place.section} · ${stageName(route, place.section, place.branches?.length === 1 ? place.branches[0] : null)}`
          : route.sections[place.section - 1]
        : transport
          ? isTrail(route) ? "Transport · any stage" : "Travel day"
          : isTrail(route)
            ? "Any stage"
            : "";
  const subregion: Subregion = transport
    ? { ...LINK_SUBREGION, name }
    : place?.section != null && route.sections.length > 1
      ? { name, color: stageColor(place.section) }
      : { name, color: (kind != null && TRIP_COLORS[kind]) || UNKNOWN_SUBREGION.color };
  return { name: tile.name, subregion, transport, borders: tile.bordersISOs.length };
}

export function gamePlaceInfo(game: Game, tile: Tile) {
  if (game.route) {
    return tripPlaceInfo(game, tile);
  }
  const destination = game.destination;
  if (!destination) {
    return placeInfo(game.tileSet, tile);
  }
  const transport = isTransport(tile.iso);
  const kind = dayKind(destination, tile);
  const subregion: Subregion = transport
    ? { ...LINK_SUBREGION, name: kind === "Full day" ? "Full-day transport" : "Transport" }
    : { name: kind, color: DAY_COLORS[kind] ?? UNKNOWN_SUBREGION.color };
  const borders = transport ? tile.bordersISOs.filter((iso) => !isTransport(iso)).length : tile.bordersISOs.length;
  return { name: tile.name, subregion, transport, borders };
}

/** `placeName` for any game. */
export const gamePlaceName = (game: Game, iso: string) =>
  game.route
    ? (tripPlace(game.route, iso)?.name ?? iso)
    : game.destination ? (placeOf(game.destination, iso)?.name ?? iso) : placeName(game.tileSet, iso);

/* ---------- locator maps ---------- */

type Projection = {
  project(p: LonLat): [number, number];
  path: string;
  /** Full view: the outline plus every place, padded. */
  view: Box;
  /** Size of the full view, for stroke and pin scaling. */
  size: number;
};
type Box = { x: number; y: number; w: number; h: number };

const ringsPath = (rings: [number, number][][]) =>
  rings.map((ring) => "M" + ring.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join("L") + "Z").join("");

const projections = new Map<number, Projection | null>();

/** Equirectangular, with longitude scaled by the cosine of the outline's mean latitude so shapes aren't stretched. */
function projectionFor(tileSet: number): Projection | null {
  if (projections.has(tileSet)) {
    return projections.get(tileSet)!;
  }
  const geo: DeckGeo | undefined = DECK_GEO[tileSet];
  if (!geo) {
    projections.set(tileSet, null);
    return null;
  }

  const wrap = (lon: number) => (geo.wrapBelow != null && lon < geo.wrapBelow ? lon + 360 : lon);
  const all = geo.outline.flat();
  const k = Math.cos(((all.reduce((s, p) => s + p[1], 0) / all.length) * Math.PI) / 180);
  const project = ([lon, lat]: LonLat): [number, number] => [wrap(lon) * k, -lat];

  const shapes = geo.outline.map((ring) => ring.map(project));
  const points = [
    ...shapes.flat(),
    ...Object.values(geo.places).flatMap((p) => (p[2] != null && p[3] != null ? [project([p[2], p[3]])] : [])),
  ];
  const xs = points.map((p) => p[0]);
  const ys = points.map((p) => p[1]);
  const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  const pad = Math.max(x1 - x0, y1 - y0) * 0.05;
  const view = { x: x0 - pad, y: y0 - pad, w: x1 - x0 + 2 * pad, h: y1 - y0 + 2 * pad };

  const path = ringsPath(shapes);
  const projection = { project, path, view, size: Math.max(view.w, view.h) };
  projections.set(tileSet, projection);
  return projection;
}

/**
 * A small sea (the part inside the view) would be a speck on the whole-continent map, so zoom in on it, keeping some
 * coast around it for context. Oceans fill much of the view and stay unzoomed.
 */
function zoomTo(view: Box, points: [number, number][]): Box {
  const size = Math.max(view.w, view.h);
  const xs = points.map((p) => Math.min(Math.max(p[0], view.x), view.x + view.w));
  const ys = points.map((p) => Math.min(Math.max(p[1], view.y), view.y + view.h));
  const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  if (Math.max(x1 - x0, y1 - y0) > size * 0.55) {
    return view;
  }
  const side = Math.max(x1 - x0, y1 - y0, size * 0.1) * 1.7;
  return { x: (x0 + x1 - side * 1.3) / 2, y: (y0 + y1 - side) / 2, w: side * 1.3, h: side };
}

export type LocatorShape = {
  viewBox: string;
  path: string;
  stroke: number;
  /** The place itself (one pin), or every place a transport link reaches (dots). */
  pins: { x: number; y: number; r: number }[];
  dots: { x: number; y: number; r: number }[];
  /** A sea or ocean tile's outline; `over` means draw it over the land instead of masking it with the land. */
  water?: { path: string; over: boolean };
  /** The view, for sizing the water's land mask. */
  box: Box;
};

/** Everything needed to draw a tile's locator map, or null when the deck has no map data. */
export function locatorFor(tileSet: number, tile: Tile): LocatorShape | null {
  const projection = projectionFor(tileSet);
  const geo = DECK_GEO[tileSet];
  if (!projection || !geo) {
    return null;
  }

  const place = geo.places[tile.iso];
  const frame = place && geo.subregions[place[1]]?.frame;
  let view = projection.view;
  if (frame) {
    const [a, b] = [projection.project([frame[0], frame[3]]), projection.project([frame[2], frame[1]])];
    view = { x: a[0], y: a[1], w: b[0] - a[0], h: b[1] - a[1] };
  }
  const waterOf = geo.waters?.[tile.iso];
  const waterRings = waterOf?.rings.map((ring) => ring.map(projection.project));
  const water = waterOf && waterRings && { path: ringsPath(waterRings), over: !!waterOf.over };
  if (waterRings) {
    view = zoomTo(view, waterRings.flat());
  }
  const size = Math.max(view.w, view.h);
  const r = size * 0.05;

  const pointOf = (iso: string) => {
    const p = geo.places[iso];
    return p && p[2] != null && p[3] != null ? projection.project([p[2], p[3]]) : null;
  };

  const own = isTransport(tile.iso) ? null : pointOf(tile.iso);
  const pins = own ? [{ x: own[0], y: own[1], r }] : [];
  const dots = isTransport(tile.iso) && !water
    ? tile.bordersISOs.flatMap((iso) => {
        const p = pointOf(iso);
        return p ? [{ x: p[0], y: p[1], r: r * 0.6 }] : [];
      })
    : [];

  return { viewBox: `${view.x} ${view.y} ${view.w} ${view.h}`, path: projection.path, stroke: size * 0.007, pins, dots, water, box: view };
}
