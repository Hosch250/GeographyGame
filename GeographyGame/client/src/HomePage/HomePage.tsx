import { useCallback, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { gamesApi } from "../api/games";
import { GameMode } from "../api/types";
import { Toast } from "../ui/Toast";
import { useUser } from "../user/userContext";
import GamesStrip from "./components/GamesStrip";
import HomeHeading from "./components/HomeHeading";
import OpenGamesPanel from "./components/OpenGamesPanel";
import useJoinableGames from "./hooks/useJoinableGames";
import useLobbyActions from "./hooks/useLobbyActions";
import type { Era, Tour, TourMode } from "./tour/model";
import TourBar from "./tour/TourBar";
import TourPanel from "./tour/TourPanel";
import { CONTINENT_LOOKS } from "./tour/tourDecks";
import TourView from "./tour/TourView";
import useTour from "./tour/useTour";
import "./lobby.css";
import "./tour/tour.css";

const TOAST_MS = 5000;

/**
 * Which era, level and deck the tour shows, starting from the address: ?era=, ?at= and ?fresh=. With no deck in the
 * address, it opens on a continent picked at random, and each era opens on its world with one of its tops picked.
 */
function useTourNav(nowTour: Tour | undefined, thenTour: Tour | undefined) {
  const [params] = useSearchParams();
  const [era, setEra] = useState<Era>(() => (params.get("era") === "then" ? "then" : "now"));
  const [at, setAt] = useState(() => params.get("at") ?? "world");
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
  const onEra = useCallback(
    (next: Era) => {
      setEra(next);
      setAt("world");
      setFresh(new Set());
      const tops = (next === "then" ? thenTour : nowTour)?.continents ?? [];
      setSelected(next === "now" ? home : (tops[Math.floor(Math.random() * tops.length)]?.id ?? home));
    },
    [thenTour, nowTour, home],
  );
  return { era, onEra, at, onAt, selected, setSelected, fresh, home };
}

/**
 * The home page: the Grand Tour tree, every time. Free play is one tap away and uses the same tree with every deck
 * open, and Then swaps today's tree for the past's. A visa card's "See the tour" lands here with
 * ?at=<level>&fresh=<decks> (and &era=then for the past), and the new decks pulse.
 */
export default function HomePage() {
  const { me } = useUser();
  const userId = me?.userId;
  const api = useMemo(() => (userId ? gamesApi(userId) : undefined), [userId]);
  const { games, loading, error: listError, refresh } = useJoinableGames(api);
  const { tour: nowTour, thenTour, error: tourError, refresh: refreshTour } = useTour(userId);
  const onListStale = useCallback(() => {
    void refresh();
    void refreshTour();
  }, [refresh, refreshTour]);
  const { pending, error, dismissError, create, join, quickJoin } = useLobbyActions(api, me, onListStale);

  // nothing can be done until we know who the player is, and only one action runs at a time
  const disabled = !me || !!pending;

  const [mode, setMode] = useState<TourMode>("tour");
  const { era, onEra, at, onAt, selected, setSelected, fresh, home } = useTourNav(nowTour, thenTour);
  // the past shows once the server sends it; until then the page stays on today's tree
  const tour = era === "then" && thenTour ? thenTour : nowTour;

  // a level or deck from the address that the tree doesn't have falls back to the world
  const level = tour && at !== "world" && !tour.byId[at] ? "world" : at;
  const pick = tour?.byId[selected] ? selected : (tour?.byId[home] ? home : (tour?.continents[0]?.id ?? home));
  const node = tour?.byId[pick];
  const gameMode = mode === "free" ? GameMode.FreePlay : GameMode.GrandTour;
  const tileSet = node?.tileSet ?? undefined;
  const deckGames = games.filter((g) => g.region === tileSet && g.mode === gameMode);

  // what the lobby-wide quick join may start when nothing is open: any built deck in Free play, a deck with a visa in Grand Tour
  const playable = tour
    ? tour.nodes.filter((n) => n.tileSet !== null && (mode === "free" || n.visa || n.played > 0)).map((n) => n.tileSet!)
    : [];
  const quickJoinAny = () => quickJoin(games, playable, gameMode);

  return (
    <main id="main" className="lobby lobby-tour">
      <div className="lobby-main">
        <HomeHeading mode={mode} era={tour?.era} />
        <GamesStrip
          openCount={games.length}
          loading={loading}
          disabled={disabled || !tour || (loading && !games.length)}
          pending={pending?.kind === "quick" && pending.tileSet === undefined}
          onQuickJoin={quickJoinAny}
        />
        <section className="tour" aria-label={mode === "tour" ? "Grand Tour" : "Free play"}>
          <TourBar tour={tour} mode={mode} onMode={setMode} era={tour?.era ?? "now"} onEra={thenTour ? onEra : undefined} />
          {/* a tree from earlier (or a new player's) still shows, but its stamps and visas may be out of date */}
          {tour && node && tourError && (
            <p className="tour-error" role="alert">
              Couldn't load the game: {tourError}
            </p>
          )}
          {tour && node ? (
            <TourView
              key={tour.era}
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
              {tourError ? `Couldn't load the game: ${tourError}` : "Loading the game…"}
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
        onQuickJoin={quickJoinAny}
      />
      <Toast message={error} onDismiss={dismissError} tone="error" ms={TOAST_MS} />
    </main>
  );
}
