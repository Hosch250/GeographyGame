import { RouteDeckKind, RouteSlotKind, type Route, type RoutePlace, type Tile } from "../api/types";

/**
 * Helpers for trail and journey games: a route of slots that fills as the game goes, grouped into days. Trails climb
 * through stages (start, walks, camps, finish); journeys visit legs (cities) of full or half days with a travel day
 * between them. The server checks every move and sends the open slots; these only decide what to light up and say.
 */

export const isTrail = (route: Route) => route.kind === RouteDeckKind.Trail;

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

/** A journey day's city, "Travel day", or nothing for a trail day. */
export function tripDayName(route: Route, day: TripDayGroup): string {
  if (day.travel) return "Travel day";
  if (!isTrail(route) && day.leg) return route.sections[day.leg - 1];
  return "";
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
  const section = place.section != null ? route.sections[place.section - 1] : isTrail(route) ? "any stage" : "";
  const gateway = place.gateway ? " · gateway" : "";
  return section ? `${kinds} · ${section}${gateway}` : `${kinds}${gateway}`;
}
