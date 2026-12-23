import { useEffect, useState } from "react";

export type Box = [number, number, number, number];

/** Where a seat's name sits by its dot: above (the default), below, right or left. */
export type LabelSide = "n" | "s" | "e" | "w";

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

/**
 * A history city's plan as it was (tools/city-maps/plans): each kind of shape as one path in map units, rivers by
 * width (map units), labels as points.
 */
export type CityPlan = {
  /** Where the plan hides today's water and draws all its own (empty for most: they sit on today's coasts). */
  extent: string;
  /** Ground that was dry then and is water now (a silted harbour's reverse: a drowned quay, a moved river). */
  land?: string;
  water: string;
  green: string;
  built: string;
  squares: string;
  buildings: string;
  rivers: { w: number; d: string }[];
  canals: string;
  streets: string;
  lanes: string;
  walls: string;
  labels: { x: number; y: number; t: string; k: "quarter" | "street" | "water" | "place" | "seat"; r?: number; s?: LabelSide }[];
  sources?: string;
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
  /**
   * The past's cities: "plan" draws `plan` on parchment, over today's land and water only; "parchment" draws today's
   * map in parchment tones, for a city too little is known about for a plan; "empire" is an empire deck's road map
   * (tools/city-maps/build.mjs --empires): seats, borders and today's coasts.
   */
  style?: "plan" | "parchment" | "empire";
  plan?: CityPlan;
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
