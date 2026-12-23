import { useEffect, useMemo, useState } from "react";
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
