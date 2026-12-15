import { getJson } from "./http.mjs";

export const INDICATORS = {
  population: { id: "SP.POP.TOTL", label: "Population, total" },
  exports: { id: "NE.EXP.GNFS.CD", label: "Exports of goods and services (current US$)" },
  imports: { id: "NE.IMP.GNFS.CD", label: "Imports of goods and services (current US$)" },
};

export const indicatorUrl = (indicatorId, iso3) => `https://data.worldbank.org/indicator/${indicatorId}?locations=${iso3}`;

/** The most recent non-empty value of one indicator for each ISO3 code, rounded to `decimals`: { USA: { value, year } }. */
export async function latestValues(indicatorId, iso3Codes, decimals = 0) {
  const result = {};
  // The World Bank uses ISO3 codes (and XKX for Kosovo) but rejects a whole request if any code is unknown,
  // so only ask for the economies it lists.
  const known = await knownCodes();
  const codes = iso3Codes.filter((c) => known.has(c));
  for (let i = 0; i < codes.length; i += 60) {
    const rows = await fetchRows(indicatorId, codes.slice(i, i + 60));
    if (!rows) throw new Error(`World Bank rejected a batch for ${indicatorId}`);
    for (const row of rows) {
      if (row.value == null) continue;
      const code = row.countryiso3code;
      const year = Number(row.date);
      if (!result[code] || year > result[code].year) result[code] = { value: Number(row.value.toFixed(decimals)), year };
    }
  }
  return result;
}

let known = null;
async function knownCodes() {
  if (!known) {
    const json = await getJson("https://api.worldbank.org/v2/country?format=json&per_page=500");
    known = new Set(json[1].map((c) => c.id));
  }
  return known;
}

async function fetchRows(indicatorId, codes) {
  const url = `https://api.worldbank.org/v2/country/${codes.join(";")}/indicator/${indicatorId}?format=json&mrnev=1&per_page=1000`;
  const json = await getJson(url);
  // An unknown code makes the API answer [{ message }] for the whole batch; a known code with no data gives [paging, null].
  if (!Array.isArray(json) || json[0]?.message) return null;
  return json[1] ?? [];
}

/** The World Bank's name for each economy it lists, by code: { SVK: "Slovak Republic" }. */
export async function countryNames() {
  const json = await getJson("https://api.worldbank.org/v2/country?format=json&per_page=500");
  return Object.fromEntries(json[1].map((c) => [c.id, c.name]));
}
