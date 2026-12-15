import { getJson } from "./http.mjs";

// World Bank Climate Change Knowledge Portal: country-average monthly climatology, 1991–2020.
const CCKP = "https://cckpapi.worldbank.org/cckp/v1";
const SERIES = {
  station: "cru-x0.5_climatology_tas,pr_climatology_monthly_1991-2020_mean_historical_cru_ts4.07_mean", // CRU TS 4.07
  model: "era5-x0.25_climatology_tas,pr_climatology_monthly_1991-2020_mean_historical_era5_x0.25_mean", // ERA5
};
export const CLIMATE_PERIOD = "1991–2020";
export const CLIMATE_LABEL = "World Bank Climate Change Knowledge Portal, country-average monthly climatology 1991–2020";
const PORTAL = "https://climateknowledgeportal.worldbank.org/";

/** The portal's codes for places whose deck code it doesn't know. The Falklands and Western Sahara have no data. */
const CLIMATE_AS = { XKX: "KSV", "BQ-BO": "BES" };

/**
 * Monthly mean temperature (°C, 1 decimal) and precipitation (mm, whole) for each deck code, from both series:
 * { NER: { station: { tempC, rainMm } | null, model: … | null } }. Codes with neither series are left out.
 */
export async function climateNormals(codes) {
  const ask = [...new Set(codes.map((c) => CLIMATE_AS[c] ?? c))].filter((c) => /^[A-Z]{3}$/.test(c)).sort();
  const data = {};
  for (const [name, product] of Object.entries(SERIES)) {
    const json = await getJson(`${CCKP}/${product}/${ask.join(",")}?_format=json`);
    if (json?.metadata?.status !== "success") throw new Error(`Climate portal error for ${name}: ${JSON.stringify(json?.metadata)}`);
    data[name] = json.data;
  }
  const result = {};
  for (const code of codes) {
    const key = CLIMATE_AS[code] ?? code;
    const station = months(data.station, key);
    const model = months(data.model, key);
    if (station || model) result[code] = { station, model };
  }
  return result;
}

/** The series' twelve months for one code (keys "1991-01"…"1991-12"), or null when any month is missing. */
function months(series, key) {
  const tas = series.tas?.[key];
  const pr = series.pr?.[key];
  if (!tas || !pr) return null;
  const t = Object.keys(tas).sort().map((m) => tas[m]);
  const p = Object.keys(pr).sort().map((m) => pr[m]);
  if (t.length !== 12 || p.length !== 12 || [...t, ...p].some((v) => v == null)) return null;
  return { tempC: t.map((v) => Math.round(v * 10) / 10), rainMm: p.map((v) => Math.round(v)) };
}

/**
 * The portal's page for a country. Its paths use the World Bank's country name ("Congo, Dem. Rep." →
 * congo-dem-rep); places the World Bank doesn't list get the portal's home page.
 */
export function climatePageUrl(worldBankName) {
  if (!worldBankName) return PORTAL;
  const slug = worldBankName
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/['’]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  return `${PORTAL}country/${slug}/climate-data-historical`;
}
