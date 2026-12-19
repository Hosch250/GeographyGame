import { useMemo } from "react";
import type { PinSpot, PinState } from "../../atlas/Pins";
import { useCityMap } from "./city/cityMapFile";
import { CityMapView } from "./city/CityMapView";
import type { PlacePin } from "./useDestinationPins";
import "../../atlas/atlas.css";
import "./cityMap.css";

/**
 * A city destination's own map: OpenStreetMap water, built-up land, parks, major roads, the railways that take a
 * traveller between the deck's places and the city's limits, drawn from /city-maps/<deck>.json
 * (tools/city-maps/build.mjs), with a pin for each place. Small streets are left out, so some pins sit between the roads. It opens on the city centre; day trips further out are a zoom or drag away.
 */

type Props = {
  deck: string;
  pins: PlacePin[] | null;
  pinState: PinState;
  onPin(code: string | null, select: boolean): void;
  className?: string;
};

export function CityMap({ deck, pins, pinState, onPin, className }: Props) {
  const { map, error } = useCityMap(deck);
  const spots = useMemo<PinSpot[] | null>(() => {
    if (!map || !pins) return null;
    const { lat0, lon0, kx, ky } = map.proj;
    return pins.map((p) => ({ code: p.code, name: p.name, icon: p.icon, x: (p.lon - lon0) * kx, y: (lat0 - p.lat) * ky }));
  }, [map, pins]);

  if (!map) {
    return <div className={`game-map-msg ${className ?? ""}`} aria-hidden="true">{error ? "Map unavailable" : ""}</div>;
  }
  return <CityMapView map={map} spots={spots} pinState={pinState} onPin={onPin} className={className} />;
}
