import { PLACE_HEIGHTS } from "./altitudePlaces";
import { scale, type Stop } from "./climate";

/**
 * The Altitude fill: the land coloured by height and shaded by its slopes, from public/atlas/altitude.png, which
 * tools/atlas-map/build-altitude.mjs bakes in the atlas's projection (transparent over the sea), so it lies exactly
 * under the place outlines. Places too small to show it, drawn as dots, take the colour of their typical height.
 */
export const ALT_IMAGE = "/atlas/altitude.png";

/** Height in metres to colour: keep in step with STOPS in tools/atlas-map/build-altitude.mjs. */
export const ALT_STOPS: Stop[] = [
  [0, "#4f8a55"],
  [200, "#7fa860"],
  [500, "#b8b86e"],
  [1000, "#cfa765"],
  [1500, "#b9844f"],
  [2000, "#9a6a47"],
  [3000, "#7d5a4c"],
  [4000, "#8c7b72"],
  [5000, "#b9aea6"],
  [6000, "#ecebe8"],
];

/** A place's typical height in metres (the median over its land), if the build knows it. */
export const placeHeight = (code: string): number | undefined => PLACE_HEIGHTS[code];
export const altColor = (m: number) => scale(ALT_STOPS, m);
export const fmtM = (m: number) => `${Math.round(m).toLocaleString("en")} m`;
