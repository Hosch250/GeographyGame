/** Shapes of /country-facts/<deck>.json, built by tools/country-facts. */

export type Deck = "africa" | "asia" | "europe" | "north-america" | "oceania" | "south-america";

export type Source = { label: string; url: string };
/** `source` indexes the tile's `sources`. */
export type Figure = { value: number; year: number | null; source: number };
export type Goods = { items: { name: string; share?: number }[]; year: number | null; source: number };
/** A Civilopedia-style entry. Flight and cruise tiles have no article, so their source is null. */
export type Blurb = { text: string; source: number | null };

export type ClimateSeries = { tempC: number[]; rainMm: number[] };
export type Climate = {
  /** Weather-station normals: the main figures. */
  station: ClimateSeries | null;
  /** ERA5 reanalysis over the country. */
  model: ClimateSeries | null;
  period: string;
  source: number;
};

export type Text = { text: string; source: number };
export type Point = { name: string; metres: number };
export type Rank = { rank: number; of: number };

/** The almanac side of a country tile: flag, capital, land, people and history. */
export type Profile = {
  nameOrigin: Text | null;
  /** image: "/flags/DEU.png", 320px wide. */
  flag: { image: string; source: number } | null;
  /** name can list several ("Pretoria (administrative capital); …"). */
  capital: { name: string; note: string | null; source: number } | null;
  /** Up to 5, largest first. */
  cities: { items: { name: string; population: number; capital?: true }[]; year: number | null; source: number } | null;
  /** sq km. */
  area: Figure | null;
  /** People per sq km, worked out from population and area, so it has no source of its own. */
  density: { value: number; year: number | null } | null;
  elevation: { highest: Point | null; lowest: Point | null; source: number } | null;
  /** share is % of people, when given. */
  languages: Goods | null;
  currency: { items: { name: string; code: string | null }[]; source: number } | null;
  /** "+49". */
  callingCode: { value: string; source: number } | null;
  /** ".de". */
  webDomain: { value: string; source: number } | null;
  climateSummary: Text | null;
  terrain: Text | null;
  /** "None (overseas territory of the UK)." for territories. */
  independence: Text | null;
  nationalHoliday: Text | null;
  /** capital: "UTC+1". */
  timeZones: { capital: string; count: number | null; note: string | null; source: number } | null;
  /** `negligible` when the place has no significant natural resources; `items` is then empty. */
  resources: { items: string[]; negligible?: true; source: number } | null;
  /** Current US$. */
  gdpPerPerson: Figure | null;
  /** Years. */
  lifeExpectancy: Figure | null;
  /** % of people. */
  urbanShare: Figure | null;
  /** Ranks among the deck's country tiles. */
  deckRanks: {
    area: Rank | null;
    population: Rank | null;
    similarArea: { code: string; name: string } | null;
  };
};

export type CountryFacts = {
  name: string;
  transport?: undefined;
  article: { title: string; url: string } | null;
  /** SVG path data for viewBox="0 0 100 100". */
  outline: string | null;
  population: Figure | null;
  exports: Figure | null;
  imports: Figure | null;
  exportGoods: Goods | null;
  importGoods: Goods | null;
  culture: { summary: string | null; sections: { title: string; url: string }[]; source: number } | null;
  climate?: Climate | null;
  blurb?: Blurb | null;
  profile?: Profile;
  sources: Source[];
};

export type TransportFacts = {
  name: string;
  transport: true;
  about: { summary: string; source: number } | null;
  article: { title: string; url: string } | null;
  blurb?: Blurb | null;
  sources: Source[];
};

/** /destination-facts/<deck>.json: a destination deck's places, written by hand in tools/decks/details. */
export type DestinationFacts = {
  deck: string;
  title: string;
  /** `at` is [latitude, longitude], where the place's pin goes on the destination map; transport has none. */
  tiles: Record<string, DestinationPlaceFacts>;
};

/**
 * A place in a destination facts file. History decks (tools/decks/then-facts.mjs) also say where the place is today,
 * where its story comes from, and what is still argued over.
 */
export type DestinationPlaceFacts = {
  name: string;
  icon: string;
  blurb: string;
  at?: [number, number];
  today?: string;
  src?: string;
  debated?: string;
};

export type DeckFacts = {
  deck: string;
  generatedAt: string;
  tiles: Record<string, CountryFacts | TransportFacts>;
};
