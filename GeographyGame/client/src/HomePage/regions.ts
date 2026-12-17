/** One entry per backend `TileSet` value. Set `available: false` to show a region as "Coming soon". */
export type Region = {
  tileSet: number;
  name: string;
  blurb: string;
  color: string;
  cover: string;
  available: boolean;
  /** Countries and sea or transport links in the deck (GeographyGame.Games/Decks), for the lobby's preview. */
  countries: number;
  links: number;
};

export const REGIONS: Region[] = [
  {
    tileSet: 0,
    countries: 41,
    links: 6,
    name: "North America",
    blurb: "Canada to Panama, the Caribbean and the oceans between",
    color: "#e8823a",
    cover: "/north-america-svgs/cover.svg",
    available: true,
  },
  {
    tileSet: 1,
    countries: 15,
    links: 7,
    name: "South America",
    blurb: "Colombia to Tierra del Fuego, plus the Falklands",
    color: "#2f9e72",
    cover: "/region-covers/south-america.svg",
    available: true,
  },
  {
    tileSet: 2,
    countries: 47,
    links: 9,
    name: "Europe",
    blurb: "Iceland to the Urals, the Mediterranean and the North Sea",
    color: "#4f7fd1",
    cover: "/region-covers/europe.svg",
    available: true,
  },
  {
    tileSet: 3,
    countries: 55,
    links: 9,
    name: "Africa",
    blurb: "Morocco to the Cape, Madagascar and the Red Sea",
    color: "#c99a2e",
    cover: "/region-covers/africa.svg",
    available: true,
  },
  {
    tileSet: 4,
    countries: 49,
    links: 12,
    name: "Asia",
    blurb: "Turkey to Japan, Siberia to Indonesia",
    color: "#d65a5a",
    cover: "/region-covers/asia.svg",
    available: true,
  },
  {
    tileSet: 5,
    countries: 24,
    links: 6,
    name: "Oceania",
    blurb: "Australia, New Zealand and the Pacific islands",
    color: "#8a6bd1",
    cover: "/region-covers/oceania.svg",
    available: true,
  },
];

const UNKNOWN_REGION: Region = {
  tileSet: -1,
  name: "Unknown region",
  blurb: "",
  color: "var(--line)",
  cover: "",
  available: false,
  countries: 0,
  links: 0,
};

export const regionFor = (tileSet: number) => REGIONS.find((r) => r.tileSet === tileSet) ?? UNKNOWN_REGION;

export const availableRegions = () => REGIONS.filter((r) => r.available);
