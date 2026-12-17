import { useEffect, useMemo, useRef, useState, type PointerEvent } from "react";
import type { Game, Tile } from "../api/types";
import { placeOf } from "../game/destination";
import { gamePlaceInfo } from "../game/geo/geo";
import { useGame } from "../game/hooks/GameSessionContext";
import { deckForTileSet, destinationDeckForTileSet } from "./decks";
import { DestinationPlaceDetails } from "./DestinationPlaceDetails";
import { PlaceDetails } from "./PlaceDetails";
import { usePlaceParam } from "./usePlaceParam";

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

const CLOSE_DRAG = 90;

/**
 * The details sheet in a game, opened by `?place=<code>`: a side panel on desktop that leaves the game playable, a
 * bottom sheet (78% tall) on a phone that closes when dragged down or when the scrim is tapped.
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

  // drag the grab bar down to close the bottom sheet
  const [drag, setDrag] = useState(0);
  const dragStart = useRef<number | null>(null);
  const grabProps = {
    onPointerDown: (e: PointerEvent<HTMLDivElement>) => {
      dragStart.current = e.clientY;
      e.currentTarget.setPointerCapture(e.pointerId);
    },
    onPointerMove: (e: PointerEvent) => {
      if (dragStart.current != null) setDrag(Math.max(0, e.clientY - dragStart.current));
    },
    onPointerUp: () => {
      if (dragStart.current != null && drag > CLOSE_DRAG) setPlace(null);
      dragStart.current = null;
      setDrag(0);
    },
    onPointerCancel: () => {
      dragStart.current = null;
      setDrag(0);
    },
  };

  const destinationDeck = game.destination ? destinationDeckForTileSet(game.tileSet) : undefined;
  if (!place || !connections || (!deck && !destinationDeck)) {
    return null;
  }

  let details;
  if (game.destination && destinationDeck) {
    const destination = game.destination;
    const nameOf = (code: string) => placeOf(destination, code)?.name ?? code;
    const seen = seenTiles(game).find((t) => t.iso === place);
    const tile: Tile = seen ?? { name: nameOf(place), iso: place, countInDeck: 0, bordersISOs: connections.codes };
    const info = gamePlaceInfo(game, tile);
    details = (
      <DestinationPlaceDetails
        deck={destinationDeck}
        deckTitle={destination.title}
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
      <aside className={`pd-bottom ${drag ? "dragging" : ""}`} style={{ transform: drag ? `translateY(${drag}px)` : undefined }}>
        <div className="pd-grab" {...grabProps} aria-hidden="true">
          <i />
        </div>
        {details}
      </aside>
    </>
  );
}
