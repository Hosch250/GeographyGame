import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import * as signalR from "@microsoft/signalr";
import { gameApi, type GameApi as Api } from "../../api/gameApi";
import { ApiError, apiServer } from "../../api/http";
import type { Game } from "../../api/types";
import { useUser } from "../../user/userContext";
import { describeActivity } from "../activity";

export type LoadError = { status: number; message: string };

/**
 * Loads a game, keeps it current through the SignalR "UpdateGame" notification, and runs player actions.
 * Responses are numbered so a slow, older response never overwrites a newer snapshot.
 */
export function useGameSession(gameId: string) {
  const userId = useUser().me?.userId;
  const api = useMemo(() => (userId ? gameApi(userId) : undefined), [userId]);
  const [game, setGame] = useState<Game>();
  // the server sends the activity with every snapshot, filtered for this player
  const log = useMemo(() => (game ? describeActivity(game) : []), [game]);
  const [loadError, setLoadError] = useState<LoadError>();
  const [actionError, setActionError] = useState<string>();
  const [busy, setBusy] = useState(false);

  const issued = useRef(0);
  const applied = useRef(0);

  const track = useCallback(
    async (request: Promise<Game>) => {
      const ticket = ++issued.current;
      const result = await request;
      if (ticket > applied.current) {
        applied.current = ticket;
        setGame(result);
      }
      return result;
    },
    [],
  );

  const refresh = useCallback(async () => {
    if (!api) {
      return;
    }
    try {
      await track(api.getGame(gameId));
      setLoadError(undefined);
    } catch (error) {
      if (error instanceof ApiError) {
        setLoadError({ status: error.status, message: error.message });
      } else {
        console.error(error);
      }
    }
  }, [api, gameId, track]);

  useEffect(() => {
    // fetch on mount and whenever the game id or user changes; the result arrives asynchronously
    // eslint-disable-next-line react-hooks/set-state-in-effect
    refresh();
  }, [refresh]);

  useEffect(() => {
    const connection = new signalR.HubConnectionBuilder()
      .withUrl(`${apiServer}/gameHub`)
      .withAutomaticReconnect()
      .configureLogging(signalR.LogLevel.Warning)
      .build();

    connection.on("UpdateGame", () => refresh());
    connection.onreconnected(() => {
      connection.send("JoinGame", gameId).catch(() => {});
      refresh();
    });

    const started = connection
      .start()
      .then(() => connection.send("JoinGame", gameId))
      .catch((error) => {
        // stopping during start (React StrictMode remount) rejects here; nothing to report
        if (connection.state !== signalR.HubConnectionState.Disconnected) {
          console.error("Live updates unavailable", error);
        }
      });

    return () => {
      started.finally(() => connection.stop());
    };
  }, [gameId, refresh]);

  /** Runs one player action; rule errors are shown to the player, a 409 race refetches the game. */
  const run = useCallback(
    async (action: (api: Api) => Promise<Game>): Promise<Game | undefined> => {
      if (!api || busy) {
        return undefined;
      }
      setBusy(true);
      try {
        return await track(action(api));
      } catch (error) {
        if (error instanceof ApiError) {
          setActionError(error.message);
          if (error.status === 409) {
            refresh();
          }
        } else {
          setActionError("Could not reach the server. Check your connection and try again.");
        }
        return undefined;
      } finally {
        setBusy(false);
      }
    },
    [api, busy, refresh, track],
  );

  return {
    game,
    log,
    loadError,
    actionError,
    clearActionError: useCallback(() => setActionError(undefined), []),
    busy,
    run,
  };
}

export type GameSession = ReturnType<typeof useGameSession>;
