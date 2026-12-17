import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { deckForTileSet, useAtlas } from "../../atlas/data";
import { MapView, type MapHandle } from "../../atlas/MapView";
import { shownMode, useMapMode } from "../hooks/useMapMode";
import { sameTarget, type Target } from "../../atlas/target";
import "../../atlas/atlas.css";
import { usePlaceParam } from "../../details";
import { useGame } from "../hooks/GameSessionContext";
import { useHoverIsoState } from "../hooks/useHoverIso";

/**
 * The atlas map behind the game panels, in place of the old placeholder. It shows the game's deck; the viewer's route
 * places get gold rings; hovering a tile lights up its country (and hovering a country lights up its tiles); clicking
 * a place opens the same details sheet as the tile ⓘ, through ?place=.
 * Without a tile set (the game is still loading) it shows the whole world.
 * A destination game (`country`) frames and lights up the destination's country instead: its tile codes are not
 * country codes, so tiles and the map don't highlight each other.
 */
export function GameMap({ tileSet, route, country }: { tileSet?: number; route?: string[]; country?: string }) {
  const { atlas } = useAtlas();
  const { hoverIso, setHoverIso } = useHoverIsoState();
  const [place, setPlace] = usePlaceParam();
  const [hover, setHover] = useState<Target | null>(null);
  const mapRef = useRef<MapHandle>(null);
  const { mode: savedMode, month } = useMapMode();
  const mode = shownMode(savedMode, !!country);

  useEffect(() => {
    if (atlas && country) {
      mapRef.current?.showPlace(country);
    }
  }, [atlas, country]);

  const deck = atlas && tileSet != null ? deckForTileSet(atlas, tileSet) : null;
  const ext: Target | null = hoverIso && atlas && (hoverIso.startsWith("$") ? deck?.tile[hoverIso] : atlas.places[hoverIso])
    ? hoverIso.startsWith("$") ? { t: "link", d: deck!.id, c: hoverIso } : { t: "place", c: hoverIso }
    : null;
  // a destination place's code can match a country's ("CAN" is Canberra in Sydney), so it never selects on the map
  const selected: Target | null = place && atlas && !country ? (place.startsWith("$") ? (deck?.tile[place] ? { t: "link", d: deck.id, c: place } : null) : atlas.places[place] ? { t: "place", c: place } : null) : null;
  const rings = useMemo(() => route?.filter((c) => !c.startsWith("$")), [route]);

  const onHover = useCallback(
    (t: Target | null) => {
      setHover((h) => (sameTarget(h, t) ? h : t));
      const iso = t?.c ?? null;
      if (!country && iso !== hoverIso) setHoverIso(iso);
    },
    [country, hoverIso, setHoverIso],
  );
  const onLeave = useCallback(() => {
    setHover(null);
    if (!country) setHoverIso(null);
  }, [country, setHoverIso]);
  const onSelect = useCallback(
    (t: Target | null) => {
      // only places and links in this game's deck have details
      if (!t) return;
      if (t.t === "link" || atlas?.places[t.c]?.decks.some((x) => x.d === deck)) setPlace(t.c);
    },
    [atlas, deck, setPlace],
  );

  if (!atlas) {
    return <div className="game-map-msg" aria-hidden="true" />;
  }
  if (country) {
    return (
      <MapView
        ref={mapRef}
        className="game-map"
        atlas={atlas}
        deck={null}
        mode={mode}
        month={month}
        hover={hover}
        selected={atlas.places[country] ? { t: "place", c: country } : null}
        placeMaxK={6}
        onHover={onHover}
        onLeave={onLeave}
      />
    );
  }
  return (
    <MapView
      className="game-map"
      atlas={atlas}
      deck={deck}
      mode={mode}
      month={month}
      hover={hover ?? ext}
      selected={selected}
      rings={rings}
      placeMaxK={6}
      onHover={onHover}
      onLeave={onLeave}
      onSelect={tileSet != null ? onSelect : undefined}
    />
  );
}

/** The map for a game screen: the game's deck, with the viewer's route ringed. Needs the game session. */
export function GameBackdrop() {
  const game = useGame();
  const route = useMemo(() => (game.me?.tileSet ?? []).flatMap((t) => (t ? [t.iso] : [])), [game.me]);
  if (game.destination) {
    return <GameMap tileSet={game.tileSet} country={game.destination.country} />;
  }
  return <GameMap tileSet={game.tileSet} route={route} />;
}
