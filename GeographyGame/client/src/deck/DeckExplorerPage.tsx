import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ApiError } from "../api/http";
import { findSiteDeck, getDeck, getSiteDecks, playLink, type DeckView, type SiteDeck } from "../api/decks";
import type { Tile as TileType } from "../api/types";
import { GamePlaceSheet } from "../details/GamePlaceSheet";
import { dayKind } from "../game/destination";
import { gamePlaceInfo, gamePlaceName } from "../game/geo/geo";
import { GameSessionContext, useGame } from "../game/hooks/GameSessionContext";
import { HoverIsoProvider } from "../game/hooks/useHoverIso";
import { useViewState } from "../game/hooks/useViewState";
import { Tile } from "../game/pieces/Tile";
import { Brand } from "../game/primitives/Brand";
import { GlassPanel } from "../game/primitives/GlassPanel";
import { tripKind } from "../game/trip";
import { idleSession } from "../replay/model";
import { deckGame, deckName, deckRules, groupTiles } from "./model";
import "../game/game.css";
import "./deck.css";

/** Every tile in a deck, before or during a game on it: `/deck/<slug>`, or `/deck/<tileSet>` as games link to it. */
export default function DeckExplorerPage() {
  const key = useParams().tileSet ?? "";
  const [site, setSite] = useState<SiteDeck[] | null>(null);
  const [deck, setDeck] = useState<DeckView | null>(null);
  const [error, setError] = useState<ApiError | Error | null>(null);

  useEffect(() => {
    let live = true;
    getSiteDecks().then((d) => live && setSite(d));
    return () => {
      live = false;
    };
  }, []);

  const entry = site ? findSiteDeck(site, key) : undefined;
  // a number is the tile set itself; a name waits for the deck list
  const tileSet = /^\d+$/.test(key) ? Number(key) : entry?.tileSet;
  const unknown = site !== null && tileSet === undefined;

  useEffect(() => {
    if (tileSet === undefined) return;
    let live = true;
    getDeck(tileSet).then(
      (d) => live && setDeck(d),
      (e: Error) => live && setError(e),
    );
    return () => {
      live = false;
    };
  }, [tileSet]);

  if (unknown) {
    return <DeckMessage error={new ApiError(404, "Deck not found")} />;
  }
  if (!deck || deck.tileSet !== tileSet) {
    return <DeckMessage error={error} />;
  }
  return <DeckExplorer deck={deck} site={site ?? []} entry={entry} />;
}

function DeckMessage({ error }: { error: ApiError | Error | null }) {
  return (
    <main className="gg dx-page">
      <GlassPanel className="center-card">
        <Brand />
        <div>
          <h2>{error ? (error instanceof ApiError && error.status === 404 ? "Deck not found" : "Could not load the deck") : "Loading the deck…"}</h2>
          {error && <p>{error instanceof ApiError && error.status === 404 ? "Check the link, or pick a deck on the home page." : error.message}</p>}
        </div>
      </GlassPanel>
    </main>
  );
}

/** The decks a deck sits under and the ones under it, in its era. */
function related(site: SiteDeck[], entry: SiteDeck) {
  const up = entry.parents.map((id) => site.find((d) => d.id === id && d.era === entry.era) ?? site.find((d) => d.id === id));
  const down = site.filter((d) => d.era === entry.era && d.parents.includes(entry.id));
  return [...up, ...down].filter((d): d is SiteDeck => d !== undefined);
}

function DeckExplorer({ deck, site, entry }: { deck: DeckView; site: SiteDeck[]; entry: SiteDeck | undefined }) {
  const game = useMemo(() => deckGame(deck), [deck]);
  const view = useViewState();
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<string | null>(null);
  const groups = useMemo(() => groupTiles(game, deck.tiles, search), [game, deck.tiles, search]);
  const byIso = useMemo(() => new Map(deck.tiles.map((t) => [t.iso, t])), [deck.tiles]);
  const pick = byIso.get(selected ?? "") ?? null;
  const links = new Set(pick?.bordersISOs ?? []);
  const copies = deck.tiles.reduce((n, t) => n + t.countInDeck, 0);
  const name = deckName(deck);
  const width = view === "mobile" ? 84 : 100;

  useEffect(() => {
    document.title = `${name} deck · Geo.Games`;
  }, [name]);

  const select = (iso: string | null) => {
    setSelected(iso);
    if (iso) document.getElementById(`dx-${iso}`)?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  };

  // back where the player came from (the home page or a game), or home when the explorer was opened on its own
  const back = () => ((window.history.state?.idx ?? 0) > 0 ? navigate(-1) : navigate("/"));

  return (
    <GameSessionContext.Provider value={{ ...idleSession, game }}>
      <HoverIsoProvider>
        <div className="gg dx-page">
          <header className="glass dx-head">
            <div className="dx-top">
              <Brand />
              <button type="button" className="btn" onClick={back}>
                ← Back
              </button>
            </div>
            <h1>{name}: every tile</h1>
            <p className="dx-count">
              {deck.tiles.length} places · {copies} tiles in the deck
            </p>
            {entry && <p className="dx-blurb">{entry.blurb}.</p>}
            <p className="dx-rules">{deckRules(deck)}</p>
            {entry && (
              <nav className="dx-related" aria-label="This deck in the Grand Tour">
                <Link className="btn primary" to={playLink(entry)}>
                  Play this deck
                </Link>
                {related(site, entry).map((d) => (
                  <Link key={d.tileSet} className="chip" to={`/deck/${d.slug}`}>
                    {d.name}
                  </Link>
                ))}
              </nav>
            )}
            <input
              className="field dx-search"
              type="search"
              value={search}
              placeholder="Find a place"
              aria-label="Find a place"
              onChange={(e) => setSearch(e.target.value)}
            />
          </header>

          <main className="dx-main">
            <div className="dx-groups">
              {groups.length === 0 && <p className="dx-none">No place in this deck matches “{search}”.</p>}
              {groups.map((group) => (
                <section key={group.name} className="dx-group" aria-label={group.name}>
                  <h2>
                    <i style={{ background: group.color }} aria-hidden="true" />
                    {group.name} <small>{group.tiles.length}</small>
                  </h2>
                  <ul className="dx-grid">
                    {group.tiles.map((tile) => (
                      <li key={tile.iso} id={`dx-${tile.iso}`} className="dx-tile">
                        <Tile
                          tile={tile}
                          width={width}
                          states={pick ? [tile.iso === pick.iso && "can", links.has(tile.iso) && "borders", tile.iso !== pick.iso && !links.has(tile.iso) && "misfit"] : []}
                          onClick={() => select(tile.iso === selected ? null : tile.iso)}
                        />
                        {tile.countInDeck > 1 && (
                          <span className="dx-copies" title={`${tile.countInDeck} copies in the deck`}>
                            ×{tile.countInDeck}
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>

            <aside className={`glass dx-side ${pick ? "open" : ""}`} aria-live="polite">
              {pick ? <Picked tile={pick} onSelect={select} /> : <p className="dx-hint">Pick a tile to see what it links to.</p>}
            </aside>
          </main>
        </div>
        <GamePlaceSheet view={view} />
      </HoverIsoProvider>
    </GameSessionContext.Provider>
  );
}

/** The picked tile: its kind, its copies and every place it links to, each a button that picks that place. */
function Picked({ tile, onSelect }: { tile: TileType; onSelect(iso: string | null): void }) {
  const game = useGame();
  const info = gamePlaceInfo(game, tile);
  const kind = game.route ? tripKind(game.route, tile) : game.destination ? dayKind(game.destination, tile) : info.subregion.name;
  const names = tile.bordersISOs.map((iso) => ({ iso, name: gamePlaceName(game, iso) })).sort((a, b) => a.name.localeCompare(b.name));
  return (
    <>
      <div className="dx-pick-head">
        <h2>{info.name}</h2>
        <button type="button" className="btn dx-close" aria-label="Clear the pick" onClick={() => onSelect(null)}>
          ✕
        </button>
      </div>
      <p className="dx-kind">
        {kind}
        {kind && " · "}
        {tile.countInDeck === 1 ? "1 copy" : `${tile.countInDeck} copies`}
      </p>
      <h3>Links to {names.length === 1 ? "1 place" : `${names.length} places`}</h3>
      <ul className="dx-links">
        {names.map((n) => (
          <li key={n.iso}>
            <button type="button" className="chip" onClick={() => onSelect(n.iso)}>
              {n.name}
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}
