import { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { gamesApi } from "../api/games";
import { useUser } from "../user/userContext";
import DestinationsSection from "./components/DestinationsSection";
import HowToPlay from "./components/HowToPlay";
import ModeTabs, { type LobbyMode } from "./components/ModeTabs";
import OpenGamesPanel from "./components/OpenGamesPanel";
import StartGameSection from "./components/StartGameSection";
import useJoinableGames from "./hooks/useJoinableGames";
import useLobbyActions from "./hooks/useLobbyActions";
import "./lobby.css";

const TOAST_MS = 5000;
/** The last mode picked on the lobby, so a returning player lands on the game they play. */
const MODE_KEY = "lobby-mode";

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
  const pendingTileSet = pending?.kind === "create" ? pending.tileSet : undefined;

  const [mode, setModeState] = useState<LobbyMode>(() =>
    localStorage.getItem(MODE_KEY) === "trip" ? "trip" : "chain",
  );
  const setMode = useCallback((next: LobbyMode) => {
    setModeState(next);
    localStorage.setItem(MODE_KEY, next);
  }, []);

  return (
    <main className="lobby">
      <div className="lobby-main">
        {mode === "chain" ? (
          <>
            <h1>Link 10 countries that border each other.</h1>
            <p className="lead">
              Pick a region, draw tiles, swap them into your route and be the first to chain ten neighbours
              together. 2 to 4 players.
            </p>
          </>
        ) : (
          <>
            <h1>Plan a trip, one stop at a time.</h1>
            <p className="lead">
              Pick a country or a city and fill every morning, afternoon and full day with stops you can travel
              between. 2 to 4 players.
            </p>
          </>
        )}
        <div className="start-head">
          <ModeTabs mode={mode} onChange={setMode} />
          <Link to="/atlas" className="atlas-link" title="Explore every deck on a map. No account or game needed.">
            🧭 Atlas
          </Link>
        </div>
        {mode === "chain" ? (
          <>
            <StartGameSection disabled={disabled} pendingTileSet={pendingTileSet} onCreate={create} />
            <HowToPlay />
          </>
        ) : (
          <DestinationsSection disabled={disabled} pendingTileSet={pendingTileSet} onCreate={create} />
        )}
      </div>
      <OpenGamesPanel
        games={games}
        loading={loading}
        error={listError}
        disabled={disabled}
        pending={pending}
        onRefresh={refresh}
        onJoin={join}
        mode={mode}
        onQuickJoin={() => quickJoin(games, mode)}
      />
      {error && (
        <div className="toast" role="status" onClick={dismissError}>
          {error}
        </div>
      )}
    </main>
  );
}
