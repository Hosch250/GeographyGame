import { createContext, useContext } from "react";
import type { Tile } from "../../api/types";
import type { TileState } from "../pieces/Tile";
import { slotLabel } from "../destination";
import { useGameActions } from "../hooks/useGameActions";
import { usePeek } from "../hooks/usePeek";
import { useTurn } from "../hooks/useTurn";
import { slotHint, tripKindFits, tripLabel } from "../trip";

/** One route position as the route's variants draw it. */
export type StopView = {
  tile: Tile | null;
  target: boolean;
  onClick?: () => void;
  /** Borders the tile in hand or the previewed discard. */
  borders: boolean;
  /** Destination games: the tile in hand or the previewed discard can't go in this slot. */
  misfit: boolean;
  /** "Day 3 AM", or "Stop 4" in a continent game. */
  label: string;
  /** Trails and journeys: the slot's day is locked by the weather. */
  locked: boolean;
  /** Trails and journeys: the route is stuck and this placed tile can go back on a pile. */
  returnable: boolean;
  /** A replay: the move being shown just placed this tile. */
  moved: boolean;
  /** Goal games: the tile counts toward your goal. */
  counts: boolean;
};

/** A replay: the stop the move being shown just placed a tile in, on the route drawn inside it. */
export const MovedStopContext = createContext<number | null>(null);

type Turn = ReturnType<typeof useTurn>;

/**
 * Trails and journeys: the empty slots a tile could go in now, as the server worked them out: the tile in hand's, or a
 * previewed discard's (by its pile). Null when the server hasn't said (another player's turn, a replay, a continent or
 * destination game).
 */
export function tripOpenSlots(turn: Turn, tile: Tile, pile: number | null): number[] | null {
  if (!turn.trip) return null;
  if (pile != null) return turn.pileOpenSlots?.[pile] ?? null;
  return tile === turn.hand && turn.myTurn ? turn.openSlots : null;
}

/**
 * Whether a tile's link to the placed stop at `i` is any use. On a trail or journey a tile only goes in an empty slot,
 * so the link counts only when one of the empty slots beside the stop is open to it (not filled, of the right kind, in
 * stage order, and leaving the route finishable). Elsewhere any link counts: tiles swap into filled stops.
 */
export function linkCounts(turn: Turn, tile: Tile, i: number, open: number[] | null): boolean {
  const stop = turn.route[i];
  if (!stop || !tile.bordersISOs.includes(stop.iso)) return false;
  if (!turn.trip) return true;
  return !!open && (open.includes(i - 1) || open.includes(i + 1));
}

/** The Tile states a stop shows. */
export const stopStates = (s: StopView): (TileState | false)[] => [
  s.target && "target",
  s.borders && "borders",
  s.misfit && "misfit",
  s.locked && "locked",
  s.returnable && "can",
  s.moved && "moved",
  s.counts && "goal",
];

/**
 * How each route position looks and what clicking it does: the tile you hold, or the discard top you are previewing,
 * lights up the stops it borders and dims the slots it can't fill.
 */
export function useStops(): (i: number) => StopView {
  const turn = useTurn();
  const { swap, putBack } = useGameActions();
  const { route, hand, slots, trip, weather } = turn;
  const { peek } = usePeek();
  const focus = hand ?? peek?.tile ?? null;
  const focusOpen = focus ? tripOpenSlots(turn, focus, hand ? null : (peek?.pile ?? null)) : null;
  const moved = useContext(MovedStopContext);
  const counting = turn.goalCounting;

  return (i: number) => {
    const tile = route[i];
    const target = turn.suggestAt(i);
    const placeable = turn.canPlaceAt(i);
    const returnable = !!(tile && turn.canPutBack);
    // trails and journeys: the tile in hand or a previewed discard dims every slot the server says it can't go in;
    // without the server's word, the slots of the wrong kind
    const tripMisfit = !!(trip && focus && !tile && (focusOpen ? !focusOpen.includes(i) : !tripKindFits(trip, focus, i)));
    return {
      tile,
      target,
      onClick: placeable ? () => swap(i) : returnable ? () => putBack(i, turn.discardTarget ?? "Discard1") : undefined,
      borders: !!(focus && linkCounts(turn, focus, i, focusOpen)),
      misfit: trip ? tripMisfit : !!(focus && slots && !turn.fitsAt(focus, i)),
      label: trip ? (tile ? tripLabel(trip, i) : slotHint(trip, i)) : slots ? slotLabel(slots, i) : `Stop ${i + 1}`,
      locked: !!(trip && weather && trip.slots[i]?.day === weather.day),
      returnable,
      moved: moved === i,
      counts: !!(tile && counting?.includes(tile.iso)),
    };
  };
}
