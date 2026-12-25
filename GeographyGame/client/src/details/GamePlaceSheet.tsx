import { useEffect, useMemo, useState, type ReactNode } from "react";
import { deckForTileSet as atlasDeckFor, useAtlas } from "../atlas/data";
import type { Game, Tile } from "../api/types";
import { placeOf } from "../game/destination";
import { gamePlaceInfo, gamePlaceName } from "../game/geo/geo";
import { destinationFor } from "../HomePage/destinations";
import { useGame } from "../game/hooks/GameSessionContext";
import { deckForTileSet, destinationDeckForTileSet } from "./decks";
import { DestinationPlaceDetails } from "./DestinationPlaceDetails";
import { PlaceDetails } from "./PlaceDetails";
import { usePlaceParam } from "./usePlaceParam";
import { draggedHeight, useSheetDrag } from "../ui/useSheetDrag";

/** Every tile this player can see in the game: route, hand, discards, the winner's route and the activity. */
function seenTiles(game: Game): Tile[] {
  const tiles: (Tile | null | undefined)[] = [
    ...(game.me?.tileSet ?? []),
    game.me?.tileInHand,
    ...game.discards.flat(),
    ...(game.winningPlayer?.tileSet ?? []),
    ...game.activity.flatMap((a) => [a.tile, a.swappedOut]),
  ];
  return tiles.filter((t): t is Tile => !!t);
}

/**
 * A place's connections. The facts files don't carry them, so they come from the place's own tile when this game has
 * shown it; otherwise they're pieced together from the tiles that border it, which may miss some.
 */
function connectionsFor(game: Game, code: string): { codes: string[]; partial: boolean } {
  const tiles = seenTiles(game);
  const own = tiles.find((t) => t.iso === code);
  if (own) {
    return { codes: own.bordersISOs, partial: false };
  }
  const codes = [...new Set(tiles.filter((t) => t.bordersISOs.includes(code)).map((t) => t.iso))];
  return { codes, partial: true };
}

/**
 * How many copies of a place the game's deck holds, from its tile when the game has shown it, else from the trip's or
 * route's rules. Null when neither knows: a continent place that hasn't come up yet.
 */
function copiesOf(game: Game, code: string): number | null {
  const seen = seenTiles(game).find((t) => t.iso === code);
  if (seen && seen.countInDeck > 0) return seen.countInDeck;
  const rule = game.destination?.places.find((p) => p.code === code) ?? game.route?.places.find((p) => p.code === code);
  return rule?.copies ?? null;
}

/** The copies bar for a continent place the game hasn't shown yet: the atlas knows each deck's copies. */
function AtlasCopiesBar({ tileSet, code, mine }: { tileSet: number; code: string; mine: Mine }): ReactNode {
  const { atlas } = useAtlas();
  const deck = atlas ? atlasDeckFor(atlas, tileSet) : null;
  const copies = atlas?.places[code]?.decks.find((x) => x.d === deck)?.copies;
  return copies ? <CopiesBar copies={copies} mine={mine} /> : null;
}

/**
 * The place against the viewer's route: how many copies of it are on it, and the stops it links (`noun`: "links", or
 * "borders" on a continent).
 */
type Mine = { onRoute: number; linked: string[]; noun: string };

/** The bar pinned under a game's guidebook: the place's copies in the deck, and how it stands with the viewer's route. */
function CopiesBar({ copies, mine }: { copies: number; mine: Mine }): ReactNode {
  const { onRoute, linked, noun } = mine;
  const parts = [
    onRoute > 0 && `${onRoute} on your route`,
    linked.length ? `${noun} ${linked.length} of your stops: ${linked.join(", ")}` : `${noun} none of your stops`,
  ].filter(Boolean);
  return (
    <div className="pd-copies" role="status" aria-label={`${copies} ${copies === 1 ? "copy" : "copies"} in the deck`}>
      <span className="pd-copies-n">×{copies}</span>
      <span className="pd-copies-text">
        {copies === 1 ? "1 copy in the deck" : `${copies} copies in the deck`}
        <small>{parts.join(" · ")}</small>
      </span>
    </div>
  );
}

/**
 * The details sheet in a game, opened by `?place=<code>`: a side panel on desktop that leaves the game playable, a
 * bottom sheet (78% tall) on a phone that drags up to fill the screen, and closes when dragged down or when the scrim
 * is tapped.
 */
export function GamePlaceSheet({ view }: { view: "mobile" | "half" | "desktop" }) {
  const game = useGame();
  const [place, setPlace] = usePlaceParam();
  const deck = deckForTileSet(game.tileSet);
  const mobile = view === "mobile";

  const routeIsos = useMemo(() => (game.me?.tileSet ?? []).flatMap((t) => (t ? [t.iso] : [])), [game.me]);
  const connections = useMemo(() => (place ? connectionsFor(game, place) : null), [game, place]);

  useEffect(() => {
    if (!place) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPlace(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [place, setPlace]);

  // drag the grab bar up to fill the screen, down to shrink back, or further down to close
  const [full, setFull] = useState(false);
  // a closed sheet opens at its resting height again
  if (!place && full) setFull(false);
  const { offset, dragging, handle } = useSheetDrag({
    stops: ["closed", "open", "full"] as const,
    stop: full ? "full" : "open",
    onStop: (s) => (s === "closed" ? setPlace(null) : setFull(s === "full")),
    onTap: () => setFull(!full),
    label: full ? "Shrink the guidebook" : "Expand the guidebook",
  });

  // a history deck's trail or empire has history entries in a facts file too (tools/decks/then-facts.mjs), and so do
  // today's trails and journeys (tools/decks/routes/route-facts.mjs)
  const history = destinationFor(game.tileSet)?.year != null;
  const destinationDeck = game.destination || game.route || history ? destinationDeckForTileSet(game.tileSet) : undefined;
  if (!place || !connections || (!deck && !destinationDeck)) {
    return null;
  }

  const copies = copiesOf(game, place);
  // the stops it links, either way round: an unseen place's own links may be missing, but each stop's tile has its own
  const stops = (game.me?.tileSet ?? []).filter((t): t is Tile => !!t && t.iso !== place);
  const linked = [...new Set(stops.filter((t) => connections.codes.includes(t.iso) || t.bordersISOs.includes(place)).map((t) => gamePlaceInfo(game, t).name))];
  const mine: Mine = {
    onRoute: routeIsos.filter((c) => c === place).length,
    linked,
    noun: game.destination || game.route || history ? "links" : "borders",
  };
  const bar =
    copies != null ? <CopiesBar copies={copies} mine={mine} />
    : deck ? <AtlasCopiesBar tileSet={game.tileSet} code={place} mine={mine} />
    : undefined;

  let details;
  if (destinationDeck) {
    const destination = game.destination;
    const nameOf = (code: string) => (destination ? (placeOf(destination, code)?.name ?? code) : gamePlaceName(game, code));
    const seen = seenTiles(game).find((t) => t.iso === place);
    const tile: Tile = seen ?? { name: nameOf(place), iso: place, countInDeck: 0, bordersISOs: connections.codes };
    const info = gamePlaceInfo(game, tile);
    details = (
      <DestinationPlaceDetails
        deck={destinationDeck}
        deckTitle={destination?.title ?? game.route?.title ?? destinationFor(game.tileSet)!.name}
        code={place}
        name={info.name}
        kicker={info.transport ? "Transport link" : info.subregion.name}
        color={info.subregion.color}
        icon={seen?.icon}
        routeIsos={routeIsos}
        onClose={() => setPlace(null)}
        onSelectPlace={(code) => setPlace(code)}
        connections={connections.codes}
        connectionsNote={connections.partial ? "This place hasn't come up in the game yet, so only the places seen so far that link to it are listed." : undefined}
        nameOf={nameOf}
        bar={bar}
      />
    );
  } else if (deck) {
    details = (
      <PlaceDetails
        deck={deck}
        code={place}
        routeIsos={routeIsos}
        onClose={() => setPlace(null)}
        onSelectPlace={(code) => setPlace(code)}
        connections={connections.codes}
        connectionsNote={connections.partial ? "This place hasn't come up in the game yet, so only the places seen so far that border it are listed." : undefined}
        bar={bar}
      />
    );
  }

  if (!mobile) {
    return <aside className={`pd-panel ${view}`}>{details}</aside>;
  }

  return (
    <>
      <div className="pd-scrim" onClick={() => setPlace(null)} />
      <aside className={`pd-bottom${full ? " full" : ""}${dragging ? " dragging" : ""}`} style={dragging ? { height: draggedHeight(full ? "100%" : "78%", offset) } : undefined}>
        <div className="pd-grab" {...handle}>
          <i />
        </div>
        {details}
      </aside>
    </>
  );
}
