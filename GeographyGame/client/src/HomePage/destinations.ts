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
  /** Places in the deck, and full days in each of its 8-day templates (tools/decks/<id>.mjs). */
  places: number;
  fullDays: number;
  /** Six of its best-known places, icon first, for the lobby's preview; the first icon stands for the deck. */
  highlights: [icon: string, name: string][];
};

export const DESTINATIONS: Destination[] = [
  {
    id: "peru",
    tileSet: 6,
    name: "Peru",
    kind: "Country",
    region: 1,
    blurb: "Lima, the Sacred Valley, Machu Picchu and the Amazon",
    places: 39,
    fullDays: 3,
    highlights: [
      ["⛰️", "Machu Picchu"],
      ["🌈", "Rainbow Mountain"],
      ["🛶", "Lake Titicaca"],
      ["🦅", "Colca Canyon"],
      ["🛩️", "Nazca Lines"],
      ["🦜", "Tambopata"],
    ],
  },
  {
    id: "spain",
    tileSet: 7,
    name: "Spain",
    kind: "Country",
    region: 2,
    blurb: "Madrid, Barcelona, Andalusia and the islands",
    places: 69,
    fullDays: 3,
    highlights: [
      ["⛪", "Sagrada Família"],
      ["🏰", "Alhambra"],
      ["🖼️", "Prado Museum"],
      ["🕌", "Córdoba Mezquita"],
      ["🍢", "San Sebastián"],
      ["🏝️", "Mallorca"],
    ],
  },
  {
    id: "iceland",
    tileSet: 17,
    name: "Iceland",
    kind: "Country",
    region: 2,
    blurb: "The Ring Road, glaciers, geysers and black-sand beaches",
    places: 61,
    fullDays: 3,
    highlights: [
      ["💨", "Geysir"],
      ["🧊", "Jökulsárlón"],
      ["🌌", "Northern lights"],
      ["♨️", "Blue Lagoon"],
      ["💦", "Skógafoss"],
      ["🐦", "Westman puffins"],
    ],
  },
  {
    id: "morocco",
    tileSet: 15,
    name: "Morocco",
    kind: "Country",
    region: 3,
    blurb: "Marrakech, Fes, the Atlas and the Sahara",
    places: 57,
    fullDays: 3,
    highlights: [
      ["🐪", "Erg Chebbi"],
      ["🐍", "Jemaa el-Fnaa"],
      ["🔵", "Chefchaouen"],
      ["🏰", "Aït Benhaddou"],
      ["🏘️", "Fes medina"],
      ["💙", "Jardin Majorelle"],
    ],
  },
  {
    id: "northindia",
    tileSet: 16,
    name: "North India",
    kind: "Country",
    region: 4,
    blurb: "The Golden Triangle, Rajasthan, the Ganges and Punjab",
    places: 52,
    fullDays: 3,
    highlights: [
      ["🕌", "Taj Mahal"],
      ["🪔", "Varanasi ghats"],
      ["🐅", "Ranthambore"],
      ["🛕", "Golden Temple"],
      ["🪟", "Hawa Mahal"],
      ["🏰", "Jaisalmer Fort"],
    ],
  },
  {
    id: "vietnam",
    tileSet: 18,
    name: "Vietnam",
    kind: "Country",
    region: 4,
    blurb: "Hanoi to the Mekong down the Reunification Express",
    places: 57,
    fullDays: 3,
    highlights: [
      ["🛳️", "Ha Long Bay"],
      ["🏮", "Hoi An"],
      ["🍜", "Hanoi Old Quarter"],
      ["🕳️", "Phong Nha"],
      ["🌾", "Sapa"],
      ["🛶", "Mekong Delta"],
    ],
  },
  {
    id: "indonesia",
    tileSet: 8,
    name: "Indonesia",
    kind: "Country",
    region: 4,
    blurb: "Java, Bali, Komodo and Sumatra",
    places: 60,
    fullDays: 3,
    highlights: [
      ["🛕", "Borobudur"],
      ["🦎", "Komodo"],
      ["🐒", "Ubud"],
      ["🔥", "Ijen Crater"],
      ["🌄", "Mount Bromo"],
      ["🐡", "Raja Ampat"],
    ],
  },
  {
    id: "newzealand",
    tileSet: 14,
    name: "New Zealand",
    kind: "Country",
    region: 5,
    blurb: "Two islands joined by the Interislander ferry",
    places: 61,
    fullDays: 3,
    highlights: [
      ["🏡", "Hobbiton"],
      ["🛳️", "Milford Sound"],
      ["✨", "Waitomo caves"],
      ["🪢", "Kawarau bungy"],
      ["🌋", "Tongariro"],
      ["🐋", "Kaikōura"],
    ],
  },
  {
    id: "losangeles",
    tileSet: 9,
    name: "Los Angeles",
    kind: "City",
    region: 0,
    blurb: "Beaches, museums, studios and theme parks",
    places: 62,
    fullDays: 2,
    highlights: [
      ["⭐", "Walk of Fame"],
      ["🔭", "Griffith Observatory"],
      ["🎢", "Universal Studios"],
      ["🎡", "Santa Monica Pier"],
      ["🏰", "Disneyland"],
      ["🌵", "Joshua Tree"],
    ],
  },
  {
    id: "mexicocity",
    tileSet: 23,
    name: "Mexico City",
    kind: "City",
    region: 0,
    blurb: "The Centro, Coyoacán, Teotihuacan and beyond",
    places: 46,
    fullDays: 2,
    highlights: [
      ["🔺", "Teotihuacán"],
      ["💙", "Frida Kahlo Museum"],
      ["🛶", "Xochimilco"],
      ["🗿", "Anthropology Museum"],
      ["🦋", "Monarch butterflies"],
      ["🤼", "Lucha libre"],
    ],
  },
  {
    id: "cusco",
    tileSet: 10,
    name: "Cusco",
    kind: "City",
    region: 1,
    blurb: "The old Inca capital, the Sacred Valley and Machu Picchu",
    places: 48,
    fullDays: 3,
    highlights: [
      ["⛰️", "Machu Picchu"],
      ["🗿", "Sacsayhuamán"],
      ["☀️", "Qorikancha"],
      ["🧂", "Maras salt pans"],
      ["🌈", "Rainbow Mountain"],
      ["🦙", "Awana Kancha"],
    ],
  },
  {
    id: "berlin",
    tileSet: 12,
    name: "Berlin",
    kind: "City",
    region: 2,
    blurb: "Museum Island, the Wall and the Spree",
    places: 63,
    fullDays: 2,
    highlights: [
      ["🏛️", "Brandenburg Gate"],
      ["🎨", "East Side Gallery"],
      ["🔮", "Reichstag dome"],
      ["👑", "Neues Museum"],
      ["🏰", "Potsdam"],
      ["⛪", "Dresden"],
    ],
  },
  {
    id: "rome",
    tileSet: 21,
    name: "Rome",
    kind: "City",
    region: 2,
    blurb: "The Colosseum, the Vatican and trains to Florence and Naples",
    places: 45,
    fullDays: 2,
    highlights: [
      ["🏟️", "Colosseum"],
      ["⛪", "St Peter's"],
      ["🎨", "Sistine Chapel"],
      ["🪙", "Trevi Fountain"],
      ["🌋", "Pompeii"],
      ["🍋", "Amalfi Coast"],
    ],
  },
  {
    id: "istanbul",
    tileSet: 19,
    name: "Istanbul",
    kind: "City",
    region: 2,
    blurb: "Europe and Asia across the Bosphorus",
    places: 51,
    fullDays: 2,
    highlights: [
      ["🕌", "Hagia Sophia"],
      ["👑", "Topkapı Palace"],
      ["🛍️", "Grand Bazaar"],
      ["🏛️", "Basilica Cistern"],
      ["🗼", "Galata Tower"],
      ["🎈", "Cappadocia"],
    ],
  },
  {
    id: "cairo",
    tileSet: 20,
    name: "Cairo",
    kind: "City",
    region: 3,
    blurb: "Giza, Islamic Cairo and the sleeper to Luxor and Aswan",
    places: 43,
    fullDays: 2,
    highlights: [
      ["🔺", "Pyramids of Giza"],
      ["🦁", "Great Sphinx"],
      ["🏮", "Khan el-Khalili"],
      ["🏛️", "Grand Egyptian Museum"],
      ["🗿", "Abu Simbel"],
      ["⛵", "Felucca on the Nile"],
    ],
  },
  {
    id: "nairobi",
    tileSet: 13,
    name: "Nairobi",
    kind: "City",
    region: 3,
    blurb: "Nairobi National Park, the Maasai Mara and the Madaraka Express",
    places: 48,
    fullDays: 2,
    highlights: [
      ["🦒", "Nairobi National Park"],
      ["🐘", "Elephant orphanage"],
      ["🦁", "Maasai Mara"],
      ["🦩", "Lake Nakuru"],
      ["🐆", "Safari Walk"],
      ["🏖️", "Diani Beach"],
    ],
  },
  {
    id: "capetown",
    tileSet: 24,
    name: "Cape Town",
    kind: "City",
    region: 3,
    blurb: "Table Mountain, the Cape Peninsula and the Winelands",
    places: 41,
    fullDays: 2,
    highlights: [
      ["🚡", "Table Mountain"],
      ["🐧", "Boulders penguins"],
      ["⛓️", "Robben Island"],
      ["🍇", "Stellenbosch"],
      ["🗼", "Cape Point"],
      ["🦈", "Shark cage diving"],
    ],
  },
  {
    id: "tokyo",
    tileSet: 11,
    name: "Tokyo",
    kind: "City",
    region: 4,
    blurb: "The Yamanote loop, old Edo and day trips out",
    places: 60,
    fullDays: 2,
    highlights: [
      ["⛩️", "Sensō-ji"],
      ["🚦", "Shibuya Crossing"],
      ["🗻", "Mount Fuji"],
      ["🍣", "Tsukiji"],
      ["🎮", "Akihabara"],
      ["🐱", "Ghibli Museum"],
    ],
  },
  {
    id: "sydney",
    tileSet: 22,
    name: "Sydney",
    kind: "City",
    region: 5,
    blurb: "Harbour ferries, beaches and the Blue Mountains",
    places: 46,
    fullDays: 2,
    highlights: [
      ["🎭", "Opera House"],
      ["🌉", "Harbour Bridge"],
      ["🏄", "Bondi Beach"],
      ["⛰️", "Blue Mountains"],
      ["🦒", "Taronga Zoo"],
      ["🐋", "Whale watching"],
    ],
  },
];

export const destinationColor = (d: Destination) =>
  REGIONS.find((r) => r.tileSet === d.region)?.color ?? "var(--line)";

export const destinationRegionName = (d: Destination) =>
  REGIONS.find((r) => r.tileSet === d.region)?.name ?? "";

export const destinationFor = (tileSet: number) =>
  DESTINATIONS.find((d) => d.tileSet === tileSet);

/**
 * `regionFor` that also knows destinations: a destination's name and blurb on its continent's colour and art.
 * For labelling games (open games, errors); the region tiles themselves stay continents.
 */
export function gameRegionFor(tileSet: number): Region {
  const destination = destinationFor(tileSet);
  if (!destination) return regionFor(tileSet);
  return {
    ...regionFor(destination.region),
    tileSet,
    name: destination.name,
    blurb: destination.blurb,
    available: true,
  };
}
