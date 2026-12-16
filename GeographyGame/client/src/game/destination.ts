import { DaySlot, type Destination, type DestinationPlace, type Game, type Tile } from "../api/types";

/**
 * Helpers for destination games (design/half-day-rules.md): a route is a trip of days, each a full day (one slot) or a
 * split day (an AM slot then a PM slot). The server checks every move; these only decide what to light up and say.
 */

export const templateLetter = (template: number) => String.fromCharCode(65 + template);

const placesByDeck = new WeakMap<Destination, Map<string, DestinationPlace>>();

/** A place in the deck by code, or undefined. */
export function placeOf(destination: Destination, code: string): DestinationPlace | undefined {
  let places = placesByDeck.get(destination);
  if (!places) {
    places = new Map(destination.places.map((p) => [p.code, p]));
    placesByDeck.set(destination, places);
  }
  return places.get(code);
}

/** The route's slots in play order for a template: day 1 AM, day 1 PM, day 2 full, ... */
export function slotsFor(destination: Destination, template: number): DaySlot[] {
  const full = destination.templates[template] ?? [];
  return Array.from({ length: destination.tripDays }, (_, day) => (full.includes(day) ? [DaySlot.Full] : [DaySlot.Am, DaySlot.Pm])).flat();
}

/** Full tiles go in full days; half tiles go in AM or PM slots they are not barred from. */
export function fits(destination: Destination, tile: Tile, slot: DaySlot): boolean {
  const place = placeOf(destination, tile.iso);
  if (!place) {
    return true;
  }
  if (slot === DaySlot.Full) {
    return place.fullDay;
  }
  return !place.fullDay && (place.only == null || place.only === slot);
}

export type TripDay = { day: number; full: boolean; first: number; last: number };

/** Groups route positions into days: a full day is one position, a split day two (AM, PM). */
export function tripDays(slots: DaySlot[]): TripDay[] {
  const days: TripDay[] = [];
  for (let i = 0; i < slots.length; i++) {
    if (slots[i] === DaySlot.Full) {
      days.push({ day: days.length + 1, full: true, first: i, last: i });
    } else if (slots[i] === DaySlot.Am) {
      days.push({ day: days.length + 1, full: false, first: i, last: i + 1 });
      i++;
    }
  }
  return days;
}

const SLOT_SHORT: Record<DaySlot, string> = { [DaySlot.Full]: "", [DaySlot.Am]: " AM", [DaySlot.Pm]: " PM" };

/** "Day 3 PM" or "Day 4" for a route position. */
export function slotLabel(slots: DaySlot[], index: number): string {
  const day = tripDays(slots).find((d) => index >= d.first && index <= d.last);
  return day ? `Day ${day.day}${SLOT_SHORT[slots[index]]}` : `Stop ${index + 1}`;
}

/** "1 AM", "1 PM", "2": compact labels for pills and list rows. */
export function slotShort(slots: DaySlot[], index: number): string {
  const day = tripDays(slots).find((d) => index >= d.first && index <= d.last);
  return day ? `${day.day}${SLOT_SHORT[slots[index]]}` : `${index + 1}`;
}

/** What kind of day a tile takes, in words: "Full day", "Half day", "Morning only" or "Afternoon only". */
export function dayKind(destination: Destination, tile: Tile): string {
  const place = placeOf(destination, tile.iso);
  if (!place) {
    return "";
  }
  if (place.fullDay) {
    return "Full day";
  }
  return place.only === DaySlot.Am ? "Morning only" : place.only === DaySlot.Pm ? "Afternoon only" : "Half day";
}

/** Where a tile can go, as a hint: "replaces a full day", "fits a morning or afternoon", "fits a morning". */
export function fitsWhere(destination: Destination, tile: Tile): string {
  const place = placeOf(destination, tile.iso);
  if (!place) {
    return "";
  }
  if (place.fullDay) {
    return "fits a full day";
  }
  return place.only === DaySlot.Am ? "fits a morning" : place.only === DaySlot.Pm ? "fits an afternoon" : "fits a morning or afternoon";
}

/** The slots the viewer's own route uses: from the server once the game starts, or from their template before it. */
export function mySlots(game: Game): DaySlot[] | null {
  if (!game.destination) {
    return null;
  }
  if (game.me?.slots) {
    return game.me.slots;
  }
  const me = game.players.find((p) => p.isMe);
  return slotsFor(game.destination, me?.template ?? 0);
}
