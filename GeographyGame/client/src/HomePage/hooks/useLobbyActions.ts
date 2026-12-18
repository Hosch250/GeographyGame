import { useCallback, useState } from "react";
import { useNavigate } from "react-router-dom";
import type { GamesApi } from "../../api/games";
import { ApiError } from "../../api/http";
import { GameMode, type JoinableGame, type Me } from "../../api/types";
import { destinationFor, gameRegionFor } from "../destinations";

export type PendingAction =
  | { kind: "create"; tileSet: number }
  | { kind: "join"; gameId: string }
  /** `tileSet` when it was one deck's quick join, not the lobby's. */
  | { kind: "quick"; tileSet?: number };

const QUICK_JOIN_ATTEMPTS = 3;

const ALREADY_IN_GAME = "You are already in the game";
/** Errors meaning the game filled up or started between listing and joining: try another. */
const isStaleGameError = (e: unknown) =>
  e instanceof ApiError &&
  (e.status === 404 || e.message === "Player limit hit" || /already started/i.test(e.message));

const messageOf = (e: unknown) => (e instanceof Error ? e.message : "Something went wrong");

export default function useLobbyActions(
  api: GamesApi | undefined,
  me: Me | undefined,
  onListStale: () => void,
) {
  const navigate = useNavigate();
  const [pending, setPending] = useState<PendingAction>();
  const [error, setError] = useState<string>();

  const run = useCallback(
    async (action: PendingAction, work: (api: GamesApi, me: Me) => Promise<string>) => {
      if (!api || !me || pending) return;
      setPending(action);
      setError(undefined);
      try {
        const gameId = await work(api, me);
        navigate(`/${gameId}`);
      } catch (e) {
        setError(messageOf(e));
        onListStale();
      } finally {
        setPending(undefined);
      }
    },
    [api, me, pending, navigate, onListStale],
  );

  const create = useCallback(
    (tileSet: number, mode: GameMode = GameMode.GrandTour) =>
      run({ kind: "create", tileSet }, async (api) => {
        try {
          return (await api.createGame(tileSet, mode)).id;
        } catch (e) {
          throw new Error(`Couldn't create a ${gameRegionFor(tileSet).name} game: ${messageOf(e)}`);
        }
      }),
    [run],
  );

  /** A destination game is joined from its waiting room, after picking a template: go there without joining. */
  const join = useCallback(
    (gameId: string, tileSet: number) =>
      run({ kind: "join", gameId }, async (api, me) => {
        if (destinationFor(tileSet)) return gameId;
        try {
          return (await api.joinGame(gameId, me.name)).id;
        } catch (e) {
          if (e instanceof ApiError && e.message === ALREADY_IN_GAME) return gameId;
          if (isStaleGameError(e)) throw new Error("That game is no longer open. The list has been refreshed.");
          throw e;
        }
      }),
    [run],
  );

  /**
   * Join one of `games`: Grand Tour games first, then Free play, most recently active first; fall through on races;
   * otherwise start a game of `mode` with a random deck of `createFrom`. `deck` marks a single deck's quick join,
   * for its pending state. The server only lists Grand Tour games the player has a visa for.
   */
  const quickJoin = useCallback(
    (games: JoinableGame[], createFrom: number[], mode: GameMode, deck?: number) =>
      run({ kind: "quick", tileSet: deck }, async (api, me) => {
        const candidates = [...games]
          .sort((a, b) => a.mode - b.mode || b.lastActiveOn.getTime() - a.lastActiveOn.getTime())
          .slice(0, QUICK_JOIN_ATTEMPTS);

        for (const game of candidates) {
          // joining a destination game needs a template, picked in its waiting room
          if (destinationFor(game.region)) return game.id;
          try {
            return (await api.joinGame(game.id, me.name)).id;
          } catch (e) {
            // the list doesn't say which games we're already in; if this is one, go there
            if (e instanceof ApiError && e.message === ALREADY_IN_GAME) return game.id;
            if (!isStaleGameError(e)) throw e;
          }
        }

        if (!createFrom.length) throw new Error("There's no deck you can start a game on yet.");
        return (await api.createGame(createFrom[Math.floor(Math.random() * createFrom.length)], mode)).id;
      }),
    [run],
  );

  return { pending, error, dismissError: () => setError(undefined), create, join, quickJoin };
}
