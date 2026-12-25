import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { deckForTileSet, useAtlas, type Atlas, type Deck } from "../../atlas/data";
import { MapView, type MapHandle } from "../../atlas/MapView";
import { shownMode, useMapMode } from "../hooks/useMapMode";
import { sameTarget, type Target } from "../../atlas/target";
import "../../atlas/atlas.css";
import { usePlaceParam } from "../../details";
import { useGame } from "../hooks/GameSessionContext";
import { useHoverIsoState } from "../hooks/useHoverIso";
import { boxOf, projLL, type Pt } from "../../atlas/geo";
import type { PinSpot, PinState } from "../../atlas/Pins";
import { CityMap } from "./CityMap";
import { EMPIRES } from "../geo/empires";
import { useDestinationPins, type PlacePin } from "./useDestinationPins";

/** The points without far-off outliers (the Canary Islands, seen from Madrid), for framing: they're a pan away. */
function mainCluster(pts: Pt[]): Pt[] {
  const mid = (vs: number[]) => [...vs].sort((a, b) => a - b)[Math.floor(vs.length / 2)];
  const cx = mid(pts.map((p) => p[0])), cy = mid(pts.map((p) => p[1]));
  const d = pts.map(([x, y]) => Math.hypot(x - cx, y - cy));
  const reach = 3 * Math.max(mid(d), 1);
  const near = pts.filter((_, i) => d[i] <= reach);
  return near.length ? near : pts;
}

/** The place or link a code names, if it's in the atlas (a link only in this deck). */
function targetIn(atlas: Atlas | null | undefined, deck: Deck | null, code: string | null): Target | null {
  if (!code || !atlas) return null;
  if (code.startsWith("$")) return deck?.tile[code] ? { t: "link", d: deck.id, c: code } : null;
  return atlas.places[code] ? { t: "place", c: code } : null;
}

/** An empire deck has a road map of its own, with a seat for each province. */
function useEmpirePins(tileSet: number | undefined) {
  const empire = tileSet != null ? EMPIRES.find((e) => e.tileSet === tileSet) : undefined;
  const empirePins = useMemo<PlacePin[] | null>(
    () => (empire ? Object.entries(empire.provinces).map(([code, [name, , lon, lat]]) => ({ code, name, icon: "", lat, lon })) : null),
    [empire],
  );
  return { empire, empirePins };
}

/** Hovering a pin lights its tiles; clicking one opens its details. */
function usePinHandler(setPlace: (code: string) => void, setHoverIso: (code: string | null) => void) {
  // a pin hover sets the shared hover only when it changes, so moving over the map doesn't clear a tile's
  const lastPin = useRef<string | null>(null);
  return useCallback(
    (code: string | null, select: boolean) => {
      if (select) {
        if (code) setPlace(code);
        return;
      }
      if (code === lastPin.current) return;
      lastPin.current = code;
      setHoverIso(code);
    },
    [setPlace, setHoverIso],
  );
}

/**
 * The atlas map behind the game panels. It shows the game's deck; the viewer's route
 * places get gold rings; hovering a tile lights up its country (and hovering a country lights up its tiles); clicking
 * a place opens the same details sheet as the tile ⓘ, through ?place=.
 * Without a tile set (the game is still loading) it shows the whole world.
 * A destination game (`country`) shows a pin for each place in the deck instead; hovering a pin lights up its tiles
 * and the other way round, and clicking one opens its details. A country deck frames the pins on the atlas with the
 * country lit up; a city deck has its own street map (CityMap), and so does an empire deck (its road map). Destination codes can match country codes ("CAN" is
 * Canberra in Sydney), so they never light up a country.
 */
export function GameMap({ tileSet, route, held, country }: { tileSet?: number; route?: string[]; held?: string | null; country?: string }) {
  const { atlas } = useAtlas();
  const { hoverIso, setHoverIso } = useHoverIsoState();
  const [place, setPlace] = usePlaceParam();
  const [hover, setHover] = useState<Target | null>(null);
  const mapRef = useRef<MapHandle>(null);
  const { mode: savedMode, month } = useMapMode();
  const mode = shownMode(savedMode, !!country);
  const { destination, pins } = useDestinationPins(country ? tileSet : undefined);
  const { empire, empirePins } = useEmpirePins(tileSet);
  const spots = useMemo<PinSpot[] | undefined>(
    () => pins?.map((p) => { const [x, y] = projLL([p.lon, p.lat]); return { code: p.code, name: p.name, icon: p.icon, x, y }; }),
    [pins],
  );

  useEffect(() => {
    if (!atlas || !country || destination?.kind === "City") return;
    if (spots?.length) mapRef.current?.flyTo(boxOf(mainCluster(spots.map((p) => [p.x, p.y])), 6), { maxK: 12 });
    else mapRef.current?.showPlace(country);
  }, [atlas, country, destination, spots]);

  const deck = atlas && tileSet != null ? deckForTileSet(atlas, tileSet) : null;
  const ext = targetIn(atlas, deck, hoverIso);
  // a destination place's code can match a country's ("CAN" is Canberra in Sydney), so it never selects on the map
  const selected = country ? null : targetIn(atlas, deck, place);
  const rings = useMemo(() => route?.filter((c) => !c.startsWith("$")), [route]);
  const pinState = useMemo<PinState>(
    () => ({ route: new Set(rings), hover: hoverIso, held, selected: country ? place : null }),
    [rings, hoverIso, held, country, place],
  );
  const onPin = usePinHandler(setPlace, setHoverIso);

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

  if (destination?.kind === "City") {
    return <CityMap className="game-map" deck={destination.id} pins={pins} pinState={pinState} onPin={onPin} />;
  }
  if (empire) {
    return <CityMap className="game-map" deck={empire.id} pins={empirePins} pinState={pinState} onPin={onPin} />;
  }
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
        pins={spots}
        pinState={pinState}
        onPin={onPin}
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
      held={held}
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
  // only the viewer's own tile in hand: the deck's top tile stays hidden
  const held = game.me?.tileInHand?.iso ?? null;
  if (game.destination) {
    return <GameMap tileSet={game.tileSet} route={route} held={held} country={game.destination.country} />;
  }
  if (game.route) {
    return <GameMap tileSet={game.tileSet} route={route} held={held} country={game.route.countries[0]} />;
  }
  return <GameMap tileSet={game.tileSet} route={route} held={held} />;
}
