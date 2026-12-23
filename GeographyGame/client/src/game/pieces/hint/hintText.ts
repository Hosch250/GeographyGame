import type { Tile } from "../../../api/types";
import { fitsWhere } from "../../destination";
import type { useTurn } from "../../hooks/useTurn";
import { tripKind } from "../../trip";

type Turn = ReturnType<typeof useTurn>;

/** What to do next, in a sentence; `compact` is short enough for the mobile action bar. */
export function instruction(turn: Turn, compact: boolean): string {
  if (turn.finished) {
    return compact ? "Game over" : "The game is over.";
  }
  if (!turn.myTurn) {
    return compact ? "Waiting…" : "Wait for your turn.";
  }
  if (!turn.hand && turn.canPutBack) {
    return compact
      ? "Route can't be finished: draw, or tap a placed tile to put it back"
      : "Your route can no longer be finished. Draw as usual, or click one of your placed tiles to put it back on a pile in place of your turn.";
  }
  if (!turn.hand && turn.canDraw && turn.weather && turn.weather.player === turn.meIndex) {
    // weather is played the moment it's drawn, so the hand is still empty: say so, or the draw looks lost
    const { tile, day } = turn.weather;
    return compact
      ? `You drew ${tile.name}: day ${day} locked. Draw again`
      : `You drew ${tile.name}: it locks day ${day} for everyone until your next turn. Draw again.`;
  }
  if (!turn.hand) {
    return compact ? "Draw from the deck, or tap a discard to look" : "Draw a tile to start your turn.";
  }
  if (turn.trip) {
    return turn.openSlots?.length
      ? compact
        ? "Tap a lit slot (it stays put) or a discard"
        : "Place it in a lit slot, where it stays for good, or discard it onto a pile."
      : compact
        ? "Fits no open slot: discard it"
        : "It fits none of your open slots now. Discard it to end your turn.";
  }
  if (turn.seeding) {
    return compact ? "Tap an empty stop" : "Place it in an empty stop.";
  }
  if (turn.mustDiscard) {
    return compact ? "Discard to end turn" : "Discard to end your turn.";
  }
  if (turn.destination) {
    // a tile always fits some slot, but it may not help: discarding it is the other choice
    return compact ? "Tap a lit slot or a discard" : "Swap it into a lit slot, or discard it onto a pile.";
  }
  return compact ? "Tap a stop to swap" : "Swap into a stop, or discard.";
}

/** What kind of slot a tile takes: the day kind in a city or country game, the slot kind and stage or leg on a trip. */
export function kindOf(turn: Turn, tile: Tile): string | null {
  if (turn.trip) {
    return tripKind(turn.trip, tile);
  }
  return turn.destination ? fitsWhere(turn.destination, tile) : null;
}
