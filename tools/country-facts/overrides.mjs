// Hand-kept mappings for the few tiles the generic lookups get wrong. Everything else is derived from the deck files, except the blurbs, which are written in blurbs/<deck>.json.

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
  "Trans-Europ Express": "Trans Europ Express",
  "Trans-Andean Railway": "Transandine Railway",
  "Interoceanic Highway": "Interoceanic Highway",
  "Low-cost Flights": "Low-cost carrier",
  "Pan-African Flights": null,
  "Gulf Hub Flights": null,
  "Island Hopper Flights": null,
  "Pacific Flights": null,
};

/** Section headings that aren't about the culture itself. */
export const SKIP_SECTIONS = /^(see also|references|notes|footnotes|further reading|external links|bibliography|sources|citations|gallery|literature cited|works cited)$/i;

/**
 * Which of Wikidata's currencies to show, in order, by ISO code or English name. Wikidata also lists currencies that
 * are only accepted, or no longer used, and returns them in no fixed order, so every place with more than one is listed.
 * Places not listed here show every currency that has an ISO code.
 */
export const CURRENCIES = {
  FRA: ["EUR", "XPF"], // the CFP franc is used in French Polynesia, New Caledonia and Wallis and Futuna
  LSO: ["LSL", "ZAR"], // the loti, pegged to the rand, which also circulates
  NAM: ["NAD", "ZAR"], // the Namibian dollar, pegged to the rand, which also circulates
  PAN: ["PAB", "USD"], // the balboa, alongside the US dollar
  ZWE: ["ZWG", "USD"], // Zimbabwe Gold since 2024; the US dollar is also legal tender. Wikidata lists ten.
  "BQ-BO": ["USD"], // the US dollar replaced the Netherlands Antillean guilder in 2011
  SLV: ["USD"], // Bitcoin stopped being required legal tender in 2025
  COK: ["NZD", "Cook Islands dollar"], // the New Zealand dollar, with local notes and coins
  KIR: ["AUD", "Kiribati dollar"], // the Australian dollar, with local coins
  TUV: ["AUD", "Tuvaluan dollar"], // the Australian dollar, with local coins
};

/** Elevation points the Factbook's text can't be parsed into a clean name. */
export const ELEVATION_OVERRIDES = {
  MSR: { highest: { name: "Soufrière Hills (before the 1995 eruption)", metres: 915 } },
  NLD: { highest: { name: "Mount Scenery, Saba", metres: 862 } },
};

/** Largest cities where the Factbook's figure is old or counts a whole island group, so it was more than the territory's population. */
export const CITIES = {
  SPM: {
    items: [{ name: "Saint-Pierre", population: 5223, capital: true }], year: 2022,
    source: ["Wikipedia, “Saint-Pierre, Saint Pierre and Miquelon”", "https://en.wikipedia.org/wiki/Saint-Pierre,_Saint_Pierre_and_Miquelon"],
  },
  ASM: {
    items: [{ name: "Pago Pago (greater area)", population: 15000, capital: true }], year: 2010,
    source: ["Wikipedia, “Pago Pago, American Samoa”", "https://en.wikipedia.org/wiki/Pago_Pago,_American_Samoa"],
  },
  MNP: {
    items: [{ name: "Saipan", population: 43385, capital: true }], year: 2020,
    source: ["Wikipedia, “Saipan”", "https://en.wikipedia.org/wiki/Saipan"],
  },
};

/** Natural resources the Factbook describes in a sentence, shortened to the resource. */
export const RESOURCE_NAMES = {
  "Coastal climate and soils allow for important tea and citrus growth": "Soils for tea and citrus",
};
