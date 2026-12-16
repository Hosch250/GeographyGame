import { REGIONS, regionFor, type Region } from "./regions";

/**
 * Destination decks (tools/decks/*.mjs, exported to GeographyGame.Games/Decks), played over a trip of days.
 * `tileSet` is the backend's TileSet value; `region` is the `TileSet` of the continent they sit in, for colour and art.
 */
export type Destination = {
  id: string;
  tileSet: number;
  name: string;
  kind: "Country" | "City";
  region: number;
  blurb: string;
};

export const DESTINATIONS: Destination[] = [
  { id: "peru", tileSet: 6, name: "Peru", kind: "Country", region: 1, blurb: "Lima, the Sacred Valley, Machu Picchu and the Amazon" },
  { id: "spain", tileSet: 7, name: "Spain", kind: "Country", region: 2, blurb: "Madrid, Barcelona, Andalusia and the islands" },
  { id: "iceland", tileSet: 17, name: "Iceland", kind: "Country", region: 2, blurb: "The Ring Road, glaciers, geysers and black-sand beaches" },
  { id: "morocco", tileSet: 15, name: "Morocco", kind: "Country", region: 3, blurb: "Marrakech, Fes, the Atlas and the Sahara" },
  { id: "northindia", tileSet: 16, name: "North India", kind: "Country", region: 4, blurb: "The Golden Triangle, Rajasthan, the Ganges and Punjab" },
  { id: "vietnam", tileSet: 18, name: "Vietnam", kind: "Country", region: 4, blurb: "Hanoi to the Mekong down the Reunification Express" },
  { id: "indonesia", tileSet: 8, name: "Indonesia", kind: "Country", region: 4, blurb: "Java, Bali, Komodo and Sumatra" },
  { id: "newzealand", tileSet: 14, name: "New Zealand", kind: "Country", region: 5, blurb: "Two islands joined by the Interislander ferry" },
  { id: "losangeles", tileSet: 9, name: "Los Angeles", kind: "City", region: 0, blurb: "Beaches, museums, studios and theme parks" },
  { id: "mexicocity", tileSet: 23, name: "Mexico City", kind: "City", region: 0, blurb: "The Centro, Coyoacán, Teotihuacan and beyond" },
  { id: "cusco", tileSet: 10, name: "Cusco", kind: "City", region: 1, blurb: "The old Inca capital, the Sacred Valley and Machu Picchu" },
  { id: "berlin", tileSet: 12, name: "Berlin", kind: "City", region: 2, blurb: "Museum Island, the Wall and the Spree" },
  { id: "rome", tileSet: 21, name: "Rome", kind: "City", region: 2, blurb: "The Colosseum, the Vatican and trains to Florence and Naples" },
  { id: "istanbul", tileSet: 19, name: "Istanbul", kind: "City", region: 2, blurb: "Europe and Asia across the Bosphorus" },
  { id: "cairo", tileSet: 20, name: "Cairo", kind: "City", region: 3, blurb: "Giza, Islamic Cairo and the sleeper to Luxor and Aswan" },
  { id: "nairobi", tileSet: 13, name: "Nairobi", kind: "City", region: 3, blurb: "Nairobi National Park, the Maasai Mara and the Madaraka Express" },
  { id: "capetown", tileSet: 24, name: "Cape Town", kind: "City", region: 3, blurb: "Table Mountain, the Cape Peninsula and the Winelands" },
  { id: "tokyo", tileSet: 11, name: "Tokyo", kind: "City", region: 4, blurb: "The Yamanote loop, old Edo and day trips out" },
  { id: "sydney", tileSet: 22, name: "Sydney", kind: "City", region: 5, blurb: "Harbour ferries, beaches and the Blue Mountains" },
];

export const destinationColor = (d: Destination) => REGIONS.find((r) => r.tileSet === d.region)?.color ?? "var(--line)";

export const destinationRegionName = (d: Destination) => REGIONS.find((r) => r.tileSet === d.region)?.name ?? "";

export const destinationFor = (tileSet: number) => DESTINATIONS.find((d) => d.tileSet === tileSet);

/**
 * `regionFor` that also knows destinations: a destination's name and blurb on its continent's colour and art.
 * For labelling games (open games, errors); the region tiles themselves stay continents.
 */
export function gameRegionFor(tileSet: number): Region {
  const destination = destinationFor(tileSet);
  if (!destination) return regionFor(tileSet);
  return { ...regionFor(destination.region), tileSet, name: destination.name, blurb: destination.blurb, available: true };
}
