import { useCallback } from "react";
import type { DiscardTo, DrawFrom } from "../../api/types";
import { useGame, useGameSessionContext } from "./GameSessionContext";

/** The in-game moves (put back is for trails and journeys only). Errors surface through the game page's snackbar. */
export function useGameActions() {
  const { id } = useGame();
  const { run } = useGameSessionContext();

  return {
    draw: useCallback((from: DrawFrom) => run((api) => api.drawTile(id, from)), [id, run]),
    swap: useCallback((index: number) => run((api) => api.playTile(id, index)), [id, run]),
    discard: useCallback((to: DiscardTo) => run((api) => api.discardTile(id, to)), [id, run]),
    putBack: useCallback(
      (index: number, to: DiscardTo) => run((api) => api.returnTile(id, index, to)),
      [id, run],
    ),
  };
}
