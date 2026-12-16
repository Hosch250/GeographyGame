import { useCallback, useEffect, useMemo } from "react";
import { gamesApi } from "../api/games";
import { useUser } from "../user/userContext";
import DestinationsSection from "./components/DestinationsSection";
import HowToPlay from "./components/HowToPlay";
import OpenGamesPanel from "./components/OpenGamesPanel";
import StartGameSection from "./components/StartGameSection";
import useJoinableGames from "./hooks/useJoinableGames";
import useLobbyActions from "./hooks/useLobbyActions";
import "./lobby.css";

const TOAST_MS = 5000;

export default function HomePage() {
  const { me } = useUser();
  const userId = me?.userId;
  const api = useMemo(() => (userId ? gamesApi(userId) : undefined), [userId]);
  const { games, loading, error: listError, refresh } = useJoinableGames(api);
  const onListStale = useCallback(() => void refresh(), [refresh]);
  const { pending, error, dismissError, create, join, quickJoin } = useLobbyActions(api, me, onListStale);

  useEffect(() => {
    if (!error) return;
    const timer = setTimeout(dismissError, TOAST_MS);
    return () => clearTimeout(timer);
  }, [error, dismissError]);

  // nothing can be done until we know who the player is, and only one action runs at a time
  const disabled = !me || !!pending;

  return (
    <main className="lobby">
      <div className="lobby-main">
        <h1>Link 10 countries that border each other.</h1>
        <p className="lead">
          Pick a region, draw tiles, swap them into your route and be the first to chain ten neighbours
          together. 2 to 4 players.
        </p>
        <StartGameSection
          disabled={disabled}
          pendingTileSet={pending?.kind === "create" ? pending.tileSet : undefined}
          onCreate={create}
        />
        <DestinationsSection
          disabled={disabled}
          pendingTileSet={pending?.kind === "create" ? pending.tileSet : undefined}
          onCreate={create}
        />
        <HowToPlay />
      </div>
      <OpenGamesPanel
        games={games}
        loading={loading}
        error={listError}
        disabled={disabled}
        pending={pending}
        onRefresh={refresh}
        onJoin={join}
        onQuickJoin={() => quickJoin(games)}
      />
      {error && (
        <div className="toast" role="status" onClick={dismissError}>
          {error}
        </div>
      )}
    </main>
  );
}
