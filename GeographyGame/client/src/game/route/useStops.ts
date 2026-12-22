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
  const moved = useContext(MovedStopContext);
  const counting = turn.goalCounting;

  return (i: number) => {
    const tile = route[i];
    const target = turn.canPlaceAt(i);
    const returnable = !!(tile && turn.canPutBack);
    // trails and journeys: the tile in hand dims every slot the server says it can't go in; a previewed discard dims
    // the slots of the wrong kind
    const tripMisfit = !!(
      trip &&
      focus &&
      !tile &&
      (hand && turn.openSlots && turn.myTurn ? !turn.openSlots.includes(i) : !tripKindFits(trip, focus, i))
    );
    return {
      tile,
      target,
      onClick: target ? () => swap(i) : returnable ? () => putBack(i, turn.discardTarget ?? "Discard1") : undefined,
      borders: !!(focus && tile && focus.bordersISOs.includes(tile.iso)),
      misfit: trip ? tripMisfit : !!(focus && slots && !turn.fitsAt(focus, i)),
      label: trip ? (tile ? tripLabel(trip, i) : slotHint(trip, i)) : slots ? slotLabel(slots, i) : `Stop ${i + 1}`,
      locked: !!(trip && weather && trip.slots[i]?.day === weather.day),
      returnable,
      moved: moved === i,
      counts: !!(tile && counting?.includes(tile.iso)),
    };
  };
}
