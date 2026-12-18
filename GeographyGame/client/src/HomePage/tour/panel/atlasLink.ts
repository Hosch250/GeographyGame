import type { Destination } from "../../destinations";
import type { Region } from "../../regions";

/** The atlas deck (public/atlas/decks.json) for each continent's TileSet: the continent's details page. */
const ATLAS_DECKS = ["NorthAmerica", "SouthAmerica", "Europe", "Africa", "Asia", "Oceania"];

/** The deck's details page: a continent's atlas deck, or a country picked out on its continent's; null for the rest. */
export function atlasLink(continent: Region | undefined, destination: Destination | undefined): string | null {
  if (continent) return `/atlas?deck=${ATLAS_DECKS[continent.tileSet]}`;
  if (destination?.kind === "Country" && destination.country) {
    return `/atlas?deck=${ATLAS_DECKS[destination.region]}&place=${destination.country}`;
  }
  return null;
}
