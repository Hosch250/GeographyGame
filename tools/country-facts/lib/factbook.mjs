import { getJson } from "./http.mjs";
import { parseAmount, parseCount, parseGoods } from "./parse.mjs";
import { stripHtml } from "./wikipedia.mjs";

// The CIA World Factbook, read from the public-domain factbook.json mirror, which keeps one JSON file per country
// named by its FIPS 10-4 code (e.g. central-america-n-caribbean/do.json for Dominica).
const REPO = "factbook/factbook.json";
const RAW = `https://raw.githubusercontent.com/${REPO}/master/`;

let paths = null;

async function pathFor(fips) {
  if (!paths) {
    const tree = await getJson(`https://api.github.com/repos/${REPO}/git/trees/master?recursive=1`);
    paths = new Map(
      tree.tree
        .filter((t) => /^[a-z-]+\/[a-z]{2}\.json$/.test(t.path))
        .map((t) => [t.path.slice(-7, -5), t.path]),
    );
  }
  return paths.get(fips.toLowerCase()) ?? null;
}

const text = (node) => (node?.text ? stripHtml(node.text) : null);

/** The newest of a set of yearly entries such as { "Exports 2024": {text}, "Exports 2023": {text} }. */
function newestYearly(node) {
  if (!node) return null;
  if (node.text) return parseAmount(stripHtml(node.text));
  const entries = Object.entries(node)
    .map(([key, v]) => ({ year: Number(/(\d{4})/.exec(key)?.[1]), amount: v?.text ? parseAmount(stripHtml(v.text)) : null }))
    .filter((e) => e.year && e.amount)
    .sort((a, b) => b.year - a.year);
  return entries[0] ? { value: entries[0].amount.value, year: entries[0].amount.year ?? entries[0].year } : null;
}

/** Population, trade totals and top commodities for one country, or null if the Factbook has no entry for it. */
export async function factbookFacts(fips) {
  if (!fips) return null;
  const path = await pathFor(fips);
  if (!path) return null;
  const json = await getJson(RAW + path);
  if (!json) return null;
  const economy = json.Economy ?? {};
  const pop = json["People and Society"]?.Population;
  return {
    url: `https://github.com/${REPO}/blob/master/${path}`,
    population: parseCount(text(pop?.total) ?? text(pop)),
    exports: newestYearly(economy.Exports),
    imports: newestYearly(economy.Imports),
    exportGoods: parseGoods(text(economy["Exports - commodities"])),
    importGoods: parseGoods(text(economy["Imports - commodities"])),
    profile: profileFields(json),
  };
}

/** The raw Factbook text behind the profile fields; lib/profile.mjs parses it. */
function profileFields(json) {
  const geo = json.Geography ?? {};
  const gov = json.Government ?? {};
  const people = json["People and Society"] ?? {};
  const capital = gov.Capital ?? {};
  const langs = people.Languages;
  return {
    etymology: text(gov["Country name"]?.etymology),
    capital: text(capital.name),
    capitalNote: typeof capital.note === "string" ? stripHtml(capital.note) : text(capital.note),
    timeDifference: text(capital["time difference"]),
    timeZoneNote: text(capital["time zone note"]),
    cities: text(people["Major urban areas - population"]),
    area: text(geo.Area?.["total "] ?? geo.Area?.total),
    highest: text(geo.Elevation?.["highest point"]),
    lowest: text(geo.Elevation?.["lowest point"]),
    climate: text(geo.Climate),
    terrain: text(geo.Terrain),
    resources: text(geo["Natural resources"]),
    languages: text(langs?.Languages ?? langs),
    currency: text(json.Economy?.["Exchange rates"]?.Currency),
    webDomain: text(json.Communications?.["Internet country code"]),
    independence: text(gov.Independence),
    holiday: text(gov["National holiday"]),
    lifeExpectancy: text(people["Life expectancy at birth"]?.["total population"]),
    urbanShare: text(people.Urbanization?.["urban population"]),
  };
}
