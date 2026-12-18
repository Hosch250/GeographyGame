import { useCallback, useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { gamesApi } from "../api/games";
import { GameMode } from "../api/types";
import FeedbackLink from "../feedback/FeedbackLink";
import { useUser } from "../user/userContext";
import OpenGamesPanel from "./components/OpenGamesPanel";
import useJoinableGames from "./hooks/useJoinableGames";
import useLobbyActions from "./hooks/useLobbyActions";
import type { TourMode } from "./tour/model";
import TourBar from "./tour/TourBar";
import TourPanel from "./tour/TourPanel";
import { CONTINENT_LOOKS } from "./tour/tourDecks";
import TourView from "./tour/TourView";
import useTour from "./tour/useTour";
import "./lobby.css";
import "./tour/tour.css";

const TOAST_MS = 5000;

const HEADINGS: Record<TourMode, { title: string; lead: string }> = {
  tour: {
    title: "The Grand Tour.",
    lead: "Win a game on a deck to earn visas for the decks inside it: Europe opens Spain, Iceland, Berlin and Rome. Every game you finish stamps your passport. 2 to 4 players.",
  },
  free: {
    title: "Free play.",
    lead: "Every deck is open and anyone can join. Free play games don't earn passport stamps, visas or achievements. 2 to 4 players.",
  },
};

/**
 * The home page: the Grand Tour tree, every time. Free play is one tap away and uses the same tree with every deck
 * open. A visa card's "See the tour" lands here with ?at=<level>&fresh=<decks>, and the new decks pulse.
 */
export default function HomePage() {
  const { me } = useUser();
  const userId = me?.userId;
  const api = useMemo(() => (userId ? gamesApi(userId) : undefined), [userId]);
  const { games, loading, error: listError, refresh } = useJoinableGames(api);
  const { tour, error: tourError, refresh: refreshTour } = useTour(userId);
  const onListStale = useCallback(() => {
    void refresh();
    void refreshTour();
  }, [refresh, refreshTour]);
  const { pending, error, dismissError, create, join, quickJoin } = useLobbyActions(api, me, onListStale);

  useEffect(() => {
    if (!error) return;
    const timer = setTimeout(dismissError, TOAST_MS);
    return () => clearTimeout(timer);
  }, [error, dismissError]);

  // nothing can be done until we know who the player is, and only one action runs at a time
  const disabled = !me || !!pending;

  const [params] = useSearchParams();
  const [mode, setMode] = useState<TourMode>("tour");
  const [at, setAt] = useState(() => params.get("at") ?? "world");
  // with no deck in the address, the tour opens on a continent picked at random
  const [home] = useState(() => {
    const continents = Object.keys(CONTINENT_LOOKS);
    return continents[Math.floor(Math.random() * continents.length)];
  });
  const [selected, setSelected] = useState(() => params.get("at") ?? home);
  const [fresh, setFresh] = useState(() => new Set((params.get("fresh") ?? "").split(",").filter(Boolean)));
  const onAt = useCallback((next: string) => {
    setAt(next);
    setFresh(new Set());
  }, []);

  // a level or deck from the address that the tree doesn't have falls back to the world
  const level = tour && at !== "world" && !tour.byId[at] ? "world" : at;
  const pick = tour?.byId[selected] ? selected : home;
  const node = tour?.byId[pick];
  const gameMode = mode === "free" ? GameMode.FreePlay : GameMode.GrandTour;
  const tileSet = node?.tileSet ?? undefined;
  const deckGames = games.filter((g) => g.region === tileSet && g.mode === gameMode);

  // what the lobby-wide quick join may start when nothing is open: any built deck in Free play, a deck with a visa in Grand Tour
  const playable = tour
    ? tour.nodes.filter((n) => n.tileSet !== null && (mode === "free" || n.visa || n.played > 0)).map((n) => n.tileSet!)
    : [];

  return (
    <main className="lobby lobby-tour">
      <div className="lobby-main">
        <div className="start-head">
          <h1>{HEADINGS[mode].title}</h1>
          <div className="start-links">
            <Link to="/atlas" className="atlas-link" title="Explore every deck on a map. No account or game needed.">
              🧭 Atlas
            </Link>
            <FeedbackLink className="atlas-link" />
          </div>
        </div>
        <p className="lead">{HEADINGS[mode].lead}</p>
        <section className="tour" aria-label={mode === "tour" ? "Grand Tour" : "Free play"}>
          <TourBar tour={tour} mode={mode} onMode={setMode} />
          {tour && node ? (
            <TourView
              tour={tour}
              mode={mode}
              at={level}
              selected={pick}
              fresh={fresh}
              onAt={onAt}
              onSelect={setSelected}
              panel={
                <TourPanel
                  tour={tour}
                  mode={mode}
                  id={pick}
                  openCount={deckGames.length}
                  disabled={disabled}
                  creating={pending?.kind === "create" && pending.tileSet === tileSet}
                  joining={pending?.kind === "quick" && pending.tileSet === tileSet}
                  onPlay={() => tileSet !== undefined && create(tileSet, gameMode)}
                  onQuickJoin={() => tileSet !== undefined && quickJoin(deckGames, [tileSet], gameMode, tileSet)}
                />
              }
            />
          ) : (
            <p className="tour-error" role={tourError ? "alert" : undefined}>
              {tourError ? `Couldn't load the Grand Tour: ${tourError}` : "Loading the Grand Tour…"}
            </p>
          )}
        </section>
      </div>
      <OpenGamesPanel
        games={games}
        loading={loading}
        error={listError}
        disabled={disabled || !tour}
        pending={pending}
        onRefresh={refresh}
        onJoin={join}
        onQuickJoin={() => quickJoin(games, playable, gameMode)}
      />
      {error && (
        <div className="toast" role="status" onClick={dismissError}>
          {error}
        </div>
      )}
    </main>
  );
}
