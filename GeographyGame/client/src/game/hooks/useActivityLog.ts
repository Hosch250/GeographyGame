import { useCallback, useReducer } from "react";
import type { Game } from "../../api/types";
import { diffGames, type ActivityEvent } from "../activity";

const MAX_EVENTS = 50;

type State = { game: Game | undefined; log: ActivityEvent[]; nextId: number };

function reducer(state: State, next: Game): State {
  const drafts = diffGames(state.game, next);
  if (drafts.length === 0) {
    return { ...state, game: next };
  }

  const added = drafts.map((d, i) => ({ ...d, id: state.nextId + i }));
  return {
    game: next,
    log: [...state.log, ...added].slice(-MAX_EVENTS),
    nextId: state.nextId + added.length,
  };
}

/**
 * Holds the latest game snapshot and the activity log built by diffing successive snapshots.
 * Every snapshot (REST response or SignalR-triggered refetch) goes through `applySnapshot`.
 */
export function useActivityLog() {
  const [state, dispatch] = useReducer(reducer, { game: undefined, log: [], nextId: 1 });
  const applySnapshot = useCallback((game: Game) => dispatch(game), []);
  return { game: state.game, log: state.log, applySnapshot };
}
