import type { FillMode } from "./MapView";

/** The ways the map can fill places, as the atlas's Layers menu and the game's Map menu list them. */
export const FILL_MODES: { k: FillMode; label: string; title: string }[] = [
  { k: "land", label: "Landscape", title: "Fill by landscape theme" },
  { k: "alt", label: "Altitude", title: "Height of the land, shaded by its slopes" },
  { k: "region", label: "Tile colours", title: "Fill by deck subregion, as on the tiles" },
  { k: "temp", label: "Temperature", title: "Average temperature in a month you pick" },
  { k: "rain", label: "Rainfall", title: "Average rain in a month you pick" },
  { k: "zone", label: "Climate zones", title: "Climate zone from the monthly temperature and rain" },
  { k: "holiday", label: "Holidays", title: "Each place's biggest festivals and its national day, in a month you pick" },
];

export const isFillMode = (k: unknown): k is FillMode => FILL_MODES.some((m) => m.k === k);
