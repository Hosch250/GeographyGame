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
const SNAP_DRAG = 60;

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
  const [drag, setDrag] = useState(0);
  const [full, setFull] = useState(false);
  // a closed sheet opens at its resting height again
  if (!place && full) setFull(false);
  const dragStart = useRef<number | null>(null);
  const endDrag = () => {
    dragStart.current = null;
    setDrag(0);
  };
  const grabProps = {
    onPointerDown: (e: PointerEvent<HTMLDivElement>) => {
      dragStart.current = e.clientY;
      e.currentTarget.setPointerCapture(e.pointerId);
    },
    onPointerMove: (e: PointerEvent) => {
      if (dragStart.current != null) setDrag(e.clientY - dragStart.current);
    },
    onPointerUp: () => {
      if (dragStart.current == null) return;
      if (drag < -SNAP_DRAG) setFull(true);
      else if (full && drag > CLOSE_DRAG * 3) setPlace(null);
      else if (full && drag > SNAP_DRAG) setFull(false);
      else if (!full && drag > CLOSE_DRAG) setPlace(null);
      endDrag();
    },
    onPointerCancel: endDrag,
  };
  // above the sheet's resting height it grows; below it slides down
  const sheetStyle = drag < 0 ? { height: `min(100%, calc(${full ? "100%" : "78%"} + ${-drag}px))` } : drag > 0 ? { transform: `translateY(${drag}px)` } : undefined;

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
      <aside className={`pd-bottom${full ? " full" : ""}${drag ? " dragging" : ""}`} style={sheetStyle}>
        <div className="pd-grab" {...grabProps} onDoubleClick={() => setFull(!full)} aria-hidden="true">
          <i />
        </div>
        {details}
      </aside>
    </>
  );
}
