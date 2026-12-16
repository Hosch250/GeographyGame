import { useCallback, useState } from "react";
import { useNavigate } from "react-router-dom";
import type { GamesApi } from "../../api/games";
import { ApiError } from "../../api/http";
import type { JoinableGame, Me } from "../../api/types";
import type { LobbyMode } from "../components/ModeTabs";
import { DESTINATIONS, destinationFor, gameRegionFor } from "../destinations";
import { availableRegions } from "../regions";

/** Whether an open game is one the lobby's mode plays: a destination for "trip", a region for "chain". */
export const isModeGame = (game: JoinableGame, mode: LobbyMode) => !!destinationFor(game.region) === (mode === "trip");

export type PendingAction =
  | { kind: "create"; tileSet: number }
  | { kind: "join"; gameId: string }
  | { kind: "quick" };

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
    (tileSet: number) =>
      run({ kind: "create", tileSet }, async (api) => {
        try {
          return (await api.createGame(tileSet)).id;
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
   * Join the most recently active open game of the lobby's mode (a region or a destination); fall through on races;
   * otherwise start one with a random region or destination.
   */
  const quickJoin = useCallback(
    (games: JoinableGame[], mode: LobbyMode) =>
      run({ kind: "quick" }, async (api, me) => {
        const candidates = games
          .filter((game) => isModeGame(game, mode))
          .sort((a, b) => b.lastActiveOn.getTime() - a.lastActiveOn.getTime())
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

        const tileSets = mode === "trip" ? DESTINATIONS.map((d) => d.tileSet) : availableRegions().map((r) => r.tileSet);
        return (await api.createGame(tileSets[Math.floor(Math.random() * tileSets.length)])).id;
      }),
    [run],
  );

  return { pending, error, dismissError: () => setError(undefined), create, join, quickJoin };
}
