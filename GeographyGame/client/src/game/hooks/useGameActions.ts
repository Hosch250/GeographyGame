import { useCallback } from "react";
import type { DiscardTo, DrawFrom } from "../../api/types";
import { useGame, useGameSessionContext } from "./GameSessionContext";

/** The three in-game moves. Errors surface through the game page's snackbar. */
export function useGameActions() {
  const { id } = useGame();
  const { run } = useGameSessionContext();

  return {
    draw: useCallback((from: DrawFrom) => run((api) => api.drawTile(id, from)), [id, run]),
    swap: useCallback((index: number) => run((api) => api.playTile(id, index)), [id, run]),
    discard: useCallback((to: DiscardTo) => run((api) => api.discardTile(id, to)), [id, run]),
  };
}
