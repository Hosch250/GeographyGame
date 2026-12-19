import { useEffect, useState } from "react";

export type Box = [number, number, number, number];

/** One level of detail: drawn inside its box, less the next finer tier's box (its hole). */
export type Tier = {
  box: Box;
  hole?: Box;
  urban: string;
  water: string;
  park: string;
  reserve: string;
  river: string;
  rail: string;
  roads: { motorway: string; trunk: string; primary: string };
};

export type CityMapFile = {
  deck: string;
  /** x = (lon - lon0) * kx, y = (lat0 - lat) * ky, in map units of 10 m. */
  proj: { lat0: number; lon0: number; kx: number; ky: number };
  /** Everything the map covers, and the city centre it opens on. */
  box: Box;
  core: Box;
  /** Coarse to fine. */
  tiers: Tier[];
  /** The city's limits as lines, over every tier, less where they follow a shore. */
  limits?: string;
};

/** Each map file is fetched once per session. */
const files = new Map<string, Promise<CityMapFile>>();

function loadCityMap(deck: string): Promise<CityMapFile> {
  let p = files.get(deck);
  if (!p) {
    p = fetch(`/city-maps/${encodeURIComponent(deck)}.json`).then((r) => {
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      return r.json() as Promise<CityMapFile>;
    });
    // a failed load is tried again next time
    p.catch(() => files.delete(deck));
    files.set(deck, p);
  }
  return p;
}

/** The deck's city map: undefined while it loads, with `error` if it couldn't be fetched. */
export function useCityMap(deck: string): { map?: CityMapFile; error?: boolean } {
  const [state, setState] = useState<{ deck: string; map?: CityMapFile; error?: boolean }>({ deck });
  useEffect(() => {
    let live = true;
    loadCityMap(deck).then(
      (map) => live && setState({ deck, map }),
      () => live && setState({ deck, error: true }),
    );
    return () => {
      live = false;
    };
  }, [deck]);
  return state.deck === deck ? state : {};
}
