// Hand-kept mappings for the few tiles the generic lookups get wrong. Everything else is derived from the deck files.

/** Deck codes that aren't ISO 3166-1 alpha-3, pinned to their Wikidata item. */
export const WIKIDATA_ITEMS = {
  XKX: "Q1246", // Kosovo
  "BQ-BO": "Q25396", // Bonaire
};

/** FIPS 10-4 codes (the World Factbook's file names) that Wikidata doesn't record. */
export const FIPS = {
  DNK: "da",
};

/**
 * Outline sources other than the US-view countries file: another code, the map-units file (which separates
 * overseas territories from the country governing them) and a longitude window to pick one island from a group.
 */
export const OUTLINES = {
  XKX: { code: "KOS" },
  "BQ-BO": { units: true, code: "BES", lonMax: -67 }, // Bonaire, without Sint Eustatius and Saba
  FRA: { units: true }, // metropolitan France, without its overseas departments
  NLD: { units: true }, // the European Netherlands, without the Caribbean islands
  GLP: { units: true },
  MTQ: { units: true },
  GUF: { units: true },
  TKL: { units: true },
};

/**
 * The Wikipedia article behind each transport tile, by tile name. A tile missing here uses its own name as the title;
 * null means there's no article that fits (flight networks, cruises), so the tile gets no summary.
 */
export const TRANSPORT_ARTICLES = {
  "Nile River": "Nile",
  "Danube River": "Danube",
  "Mekong River": "Mekong",
  "Amazon River": "Amazon River",
  "Cape to Cairo Road": "Cape to Cairo Road",
  "Silk Road Highway": "Silk Road",
  "Transcontinental Railroad": "First transcontinental railroad",
  "St. Lawrence Seaway": "St. Lawrence Seaway",
  "Trans-Andean Railway": "Transandine Railway",
  "Interoceanic Highway": "Interoceanic Highway",
  "Low-cost Flights": "Low-cost carrier",
  "Pan-African Flights": null,
  "Gulf Hub Flights": null,
  "Island Hopper Flights": null,
  "Pacific Flights": null,
  "Caribbean Cruise": null,
  "Island Cruise": null,
};

/** Section headings that aren't about the culture itself. */
export const SKIP_SECTIONS = /^(see also|references|notes|footnotes|further reading|external links|bibliography|sources|citations|gallery|literature cited|works cited)$/i;
