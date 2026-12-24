import { RouteDeckKind, RouteSlotKind, type Route, type RoutePlace, type Tile } from "../api/types";

/**
 * Helpers for trail and journey games: a route of slots that fills as the game goes, grouped into days. Trails climb
 * through stages (start, walks, camps, finish); journeys visit legs (cities) of full or half days with a travel day
 * between them. The server checks every move and sends the open slots; these only decide what to light up and say.
 */

export const isTrail = (route: Route) => route.kind === RouteDeckKind.Trail;

/**
 * A trail stage's colour, by its 1-based number: tile bands and the stage list share it, so a stage reads the same
 * everywhere. Dark enough for the bands' white text; they repeat past eight stages.
 */
const STAGE_COLORS = ["#2f6fa8", "#2e7d6b", "#5d7a2a", "#a35f1a", "#a8443a", "#7a4ea3", "#4a5f80", "#92406e"];
export const stageColor = (stage: number) => STAGE_COLORS[(stage - 1) % STAGE_COLORS.length];

const placesByRoute = new WeakMap<Route, Map<string, RoutePlace>>();

/** A place in the trail or journey by code, or undefined. */
export function tripPlace(route: Route, code: string): RoutePlace | undefined {
  let places = placesByRoute.get(route);
  if (!places) {
    places = new Map(route.places.map((p) => [p.code, p]));
    placesByRoute.set(route, places);
  }
  return places.get(code);
}

export type TripDayGroup = { day: number; first: number; last: number; travel: boolean; leg: number | null };

const groups = new WeakMap<Route, TripDayGroup[]>();

/** The route's slots grouped by day, in order. */
export function tripDayGroups(route: Route): TripDayGroup[] {
  let days = groups.get(route);
  if (!days) {
    days = [];
    route.slots.forEach((slot, i) => {
      const last = days!.at(-1);
      if (last && last.day === slot.day) {
        last.last = i;
      } else {
        days!.push({ day: slot.day, first: i, last: i, travel: slot.kind === RouteSlotKind.Travel, leg: slot.leg });
      }
    });
    groups.set(route, days);
  }
  return days;
}

/**
 * Trails: the stages each slot can still hold, [first, last] (1-based), as the placed tiles bound it. A trail goes
 * forward only, so a slot comes no earlier than the stage of the last staged tile before it and no later than that of
 * the first after it; a filled slot holds its own tile's stage. Tiles of any stage (and transport) bound nothing.
 */
export function trailStageBounds(route: Route, tiles: (Tile | null)[]): [number, number][] {
  const stageAt = (i: number) => (tiles[i] ? (tripPlace(route, tiles[i]!.iso)?.section ?? null) : null);
  const last = route.sections.length;
  const bounds: [number, number][] = [];
  let lo = 1;
  for (let i = 0; i < route.slots.length; i++) {
    const s = stageAt(i);
    if (s != null) lo = s;
    bounds.push([lo, last]);
  }
  let hi = last;
  for (let i = route.slots.length - 1; i >= 0; i--) {
    const s = stageAt(i);
    if (s != null) hi = s;
    bounds[i] = s != null ? [s, s] : [bounds[i][0], Math.min(hi, last)];
  }
  return bounds;
}

/**
 * Trails that split: the branch the route is on, once its placed tiles leave only one (a tile shared by every branch
 * says nothing); null before that, or on a trail that doesn't split.
 */
export function trailBranch(route: Route, tiles: (Tile | null)[]): number | null {
  if (!route.branches?.length) return null;
  let on: number[] | null = null;
  for (const tile of tiles) {
    const b = tile ? tripPlace(route, tile.iso)?.branches : null;
    if (b?.length) on = on ? on.filter((x) => b.includes(x)) : [...b];
  }
  return on?.length === 1 ? on[0] : null;
}

/** A stage's name (1-based): on a branch, that branch's own name for it ("Mawenzi Tarn"); otherwise the trail's. */
export function stageName(route: Route, stage: number, branch: number | null = null): string {
  const own = branch != null ? route.branches?.[branch]?.sections[stage - 1] : undefined;
  return own ?? route.sections[stage - 1];
}

/** "Stage 2" for one stage, "Stages 2–3" for a span; `named` adds the stage's name: "Stage 2 · Up through Texas". */
export function stageSpan(route: Route, first: number, last: number, named = false): string {
  if (first !== last) return `Stages ${first}–${last}`;
  return named ? `Stage ${first} · ${route.sections[first - 1]}` : `Stage ${first}`;
}

/**
 * A journey day's city, "Travel day", or a trail day's stages: those its slots can still hold, given the tiles placed
 * (`bounds` from trailStageBounds), so the stage boundaries show as the route fills.
 */
export function tripDayName(route: Route, day: TripDayGroup, bounds?: [number, number][]): string {
  if (day.travel) return "Travel day";
  if (!isTrail(route)) return day.leg ? route.sections[day.leg - 1] : "";
  if (!bounds || route.sections.length < 2) return "";
  const span = bounds.slice(day.first, day.last + 1);
  return stageSpan(route, Math.min(...span.map((b) => b[0])), Math.max(...span.map((b) => b[1])));
}

const KIND_NAME: Record<RouteSlotKind, string> = {
  [RouteSlotKind.Start]: "Start",
  [RouteSlotKind.Walk]: "Walk",
  [RouteSlotKind.Camp]: "Camp",
  [RouteSlotKind.Finish]: "Finish",
  [RouteSlotKind.Full]: "Full day",
  [RouteSlotKind.Am]: "AM",
  [RouteSlotKind.Pm]: "PM",
  [RouteSlotKind.Travel]: "Travel",
};

export const kindName = (kind: RouteSlotKind) => KIND_NAME[kind];

/** "Day 2 · Camp", "Day 3 AM · Istanbul", "Day 4 · Travel": a slot in words. */
export function tripLabel(route: Route, index: number): string {
  const slot = route.slots[index];
  if (!slot) {
    return `Stop ${index + 1}`;
  }
  if (isTrail(route) || slot.kind === RouteSlotKind.Travel) {
    return `Day ${slot.day} · ${KIND_NAME[slot.kind]}`;
  }
  const leg = slot.leg ? route.sections[slot.leg - 1] : "";
  const half = slot.kind === RouteSlotKind.Full ? "" : ` ${KIND_NAME[slot.kind]}`;
  return `Day ${slot.day}${half}${leg ? ` · ${leg}` : ""}`;
}

/** "2 Camp", "3 AM", "4 ✈": compact labels for pills and list rows. */
export function tripShort(route: Route, index: number): string {
  const slot = route.slots[index];
  if (!slot) {
    return `${index + 1}`;
  }
  switch (slot.kind) {
    case RouteSlotKind.Full:
      return `${slot.day}`;
    case RouteSlotKind.Travel:
      return `${slot.day} ✈`;
    default:
      return `${slot.day} ${KIND_NAME[slot.kind]}`;
  }
}

/** The slot's empty-state text: its kind, and "gateway" where it hands over to a travel day. */
export function slotHint(route: Route, index: number): string {
  const slot = route.slots[index];
  return slot.gateway ? `${KIND_NAME[slot.kind]} · gateway` : KIND_NAME[slot.kind];
}

/**
 * Whether the tile is the right kind for the slot: its kind, its leg on a journey, a gateway where one is needed.
 * Links and stage order aren't checked here (the server's open slots cover them for the tile in hand).
 */
export function tripKindFits(route: Route, tile: Tile, index: number): boolean {
  const place = tripPlace(route, tile.iso);
  const slot = route.slots[index];
  if (!place || !slot) {
    return true;
  }
  if (!place.fits.includes(slot.kind)) {
    return false;
  }
  if (slot.kind === RouteSlotKind.Travel) {
    return true;
  }
  if (slot.leg != null && place.section != null && !isTrail(route) && place.section !== slot.leg) {
    return false;
  }
  return !slot.gateway || place.gateway;
}

/** What a tile is, in words: "Camp · First camp", "Half day · Istanbul", "Travel", "Any stage". */
export function tripKind(route: Route, tile: Tile): string {
  const place = tripPlace(route, tile.iso);
  if (!place) {
    return "";
  }
  if (place.weatherDay != null) {
    return `Weather · locks day ${place.weatherDay}`;
  }
  const kinds = place.fits.includes(RouteSlotKind.Am) && place.fits.includes(RouteSlotKind.Pm)
    ? "Half day"
    : place.fits.map((k) => KIND_NAME[k]).join(" or ");
  // a place on one branch of a trail that splits goes by that branch's stage name and says which branch it is
  const own = place.branches?.length === 1 ? place.branches[0] : null;
  const side = own != null && route.branches?.[own] ? ` · ${route.branches[own].name}` : "";
  const section =
    place.section != null
      ? isTrail(route) && route.sections.length > 1
        ? `stage ${place.section}, ${stageName(route, place.section, own)}${side}`
        : route.sections[place.section - 1]
      : isTrail(route)
        ? "any stage"
        : "";
  const gateway = place.gateway ? " · gateway" : "";
  return section ? `${kinds} · ${section}${gateway}` : `${kinds}${gateway}`;
}
