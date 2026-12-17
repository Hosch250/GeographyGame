import { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { gamesApi } from "../api/games";
import FeedbackLink from "../feedback/FeedbackLink";
import { useUser } from "../user/userContext";
import DeckList from "./components/DeckList";
import DeckPreview from "./components/DeckPreview";
import { deckForTileSet, deckTileSet, visibleDeckGroups } from "./decks";
import OpenGamesPanel from "./components/OpenGamesPanel";
import useJoinableGames from "./hooks/useJoinableGames";
import useLobbyActions, { scopeTileSets, type DeckScope } from "./hooks/useLobbyActions";
import "./lobby.css";

const TOAST_MS = 5000;
/** The last game type picked on the lobby, so a returning player lands on the game they play. */
const SCOPE_KEY = "lobby-mode";
/** The last deck looked at, so the preview opens on it again. */
const DECK_KEY = "lobby-deck";

const readScope = (): DeckScope => {
  const stored = localStorage.getItem(SCOPE_KEY);
  return stored === "chain" || stored === "trip" ? stored : "all";
};

const HEADINGS: Record<DeckScope, { title: string; lead: string }> = {
  all: {
    title: "Pick a deck.",
    lead: "Chain ten neighbouring countries across a continent, or plan an eight-day trip through a country or a city. 2 to 4 players.",
  },
  chain: {
    title: "Link 10 countries that border each other.",
    lead: "Pick a region, draw tiles, swap them into your route and be the first to chain ten neighbours together. 2 to 4 players.",
  },
  trip: {
    title: "Plan a trip, one stop at a time.",
    lead: "Pick a country or a city and fill every morning, afternoon and full day with stops you can travel between. 2 to 4 players.",
  },
};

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

  const [scope, setScopeState] = useState<DeckScope>(readScope);
  const setScope = useCallback((next: DeckScope) => {
    setScopeState(next);
    localStorage.setItem(SCOPE_KEY, next);
  }, []);

  const [query, setQuery] = useState("");
  const [picked, setPicked] = useState(() => Number(localStorage.getItem(DECK_KEY) ?? NaN));
  // on a phone the preview covers the list once a deck is picked
  const [previewing, setPreviewing] = useState(false);
  const pick = useCallback((tileSet: number) => {
    setPicked(tileSet);
    setPreviewing(true);
    localStorage.setItem(DECK_KEY, String(tileSet));
  }, []);

  const openCounts = useMemo(() => {
    const counts = new Map<number, number>();
    for (const game of games) counts.set(game.region, (counts.get(game.region) ?? 0) + 1);
    return counts;
  }, [games]);

  // the picked deck while the filters still list it, otherwise the first deck they do
  const visible = visibleDeckGroups(scope, query).flatMap((group) => group.decks);
  const deck = visible.find((d) => deckTileSet(d) === picked) ?? visible[0] ?? deckForTileSet(picked);
  const tileSet = deck ? deckTileSet(deck) : undefined;

  return (
    <main className="lobby">
      <div className="lobby-main">
        <div className="start-head">
          <h1>{HEADINGS[scope].title}</h1>
          <div className="start-links">
            <Link to="/atlas" className="atlas-link" title="Explore every deck on a map. No account or game needed.">
              🧭 Atlas
            </Link>
            <FeedbackLink className="atlas-link" />
          </div>
        </div>
        <p className="lead">{HEADINGS[scope].lead}</p>
        <div className={`deck-browser${previewing ? " previewing" : ""}`}>
          <DeckList
            scope={scope}
            onScopeChange={setScope}
            query={query}
            onQueryChange={setQuery}
            selected={tileSet}
            onSelect={pick}
            openCounts={openCounts}
          />
          {deck && tileSet !== undefined && (
            <DeckPreview
              deck={deck}
              openCount={openCounts.get(tileSet) ?? 0}
              disabled={disabled}
              creating={pending?.kind === "create" && pending.tileSet === tileSet}
              joining={pending?.kind === "quick" && pending.tileSet === tileSet}
              onCreate={() => create(tileSet)}
              onQuickJoin={() => quickJoin(games, [tileSet], tileSet)}
              onBack={() => setPreviewing(false)}
            />
          )}
        </div>
      </div>
      <OpenGamesPanel
        games={games}
        loading={loading}
        error={listError}
        disabled={disabled}
        pending={pending}
        onRefresh={refresh}
        onJoin={join}
        scope={scope}
        onQuickJoin={() => quickJoin(games, scopeTileSets(scope))}
      />
      {error && (
        <div className="toast" role="status" onClick={dismissError}>
          {error}
        </div>
      )}
    </main>
  );
}
