import { getJson } from "./http.mjs";

const ENDPOINT = "https://query.wikidata.org/sparql?format=json&query=";

/**
 * Looks up every country code in one query: the Wikidata item, its English Wikipedia article, its FIPS 10-4 code
 * (how the World Factbook names countries) and its population statements.
 * `itemOverrides` maps codes that aren't ISO 3166-1 alpha-3 (XKX, BQ-BO) straight to a Wikidata item.
 */
export async function lookupCountries(codes, itemOverrides) {
  const iso = codes.filter((c) => !itemOverrides[c]);
  const pinned = Object.entries(itemOverrides).filter(([c]) => codes.includes(c));
  const query = `
    SELECT ?code ?item ?article ?fips ?pop ?when ?rank WHERE {
      { VALUES ?code { ${iso.map((c) => `"${c}"`).join(" ")} } ?item wdt:P298 ?code. }
      UNION { VALUES (?code ?item) { ${pinned.map(([c, q]) => `("${c}" wd:${q})`).join(" ")} } }
      OPTIONAL { ?article schema:about ?item; schema:isPartOf <https://en.wikipedia.org/>. }
      OPTIONAL { ?item wdt:P901 ?fips. }
      OPTIONAL { ?item p:P1082 ?st. ?st ps:P1082 ?pop; wikibase:rank ?rank. FILTER(?rank != wikibase:DeprecatedRank)
                 OPTIONAL { ?st pq:P585 ?when. } }
    }`;
  const json = await getJson(ENDPOINT + encodeURIComponent(query));

  // Several items can share an ISO code (a country and a former state of it): keep the one with an article and
  // the most population statements, which is the current country.
  const byItem = new Map();
  for (const row of json.results.bindings) {
    const qid = row.item.value.split("/").pop();
    let entry = byItem.get(qid);
    if (!entry) {
      entry = { code: row.code.value, qid, title: null, fips: null, pops: [] };
      byItem.set(qid, entry);
    }
    if (row.article) entry.title = decodeURIComponent(row.article.value.split("/wiki/").pop()).replace(/_/g, " ");
    if (row.fips) entry.fips = row.fips.value;
    if (row.pop) {
      entry.pops.push({
        value: Math.round(Number(row.pop.value)),
        year: row.when ? Number(row.when.value.slice(0, 4)) : null,
        preferred: row.rank.value.endsWith("PreferredRank"),
      });
    }
  }

  const result = {};
  for (const entry of byItem.values()) {
    const current = result[entry.code];
    const score = (e) => (e.title ? 1e6 : 0) + e.pops.length;
    if (!current || score(entry) > score(current)) result[entry.code] = entry;
  }
  for (const entry of Object.values(result)) {
    entry.population = pickPopulation(entry.pops);
    delete entry.pops;
  }
  return result;
}

/** The newest dated figure, preferring statements Wikidata ranks as preferred. */
function pickPopulation(pops) {
  const dated = pops.filter((p) => p.year);
  const pool = dated.some((p) => p.preferred) ? dated.filter((p) => p.preferred) : dated;
  if (!pool.length) return null;
  const best = pool.reduce((a, b) => (b.year > a.year ? b : a));
  return { value: best.value, year: best.year };
}

/**
 * Flag file, calling code, currency, capital and area (km²) for each Wikidata item, using only best-ranked (truthy) statements:
 * { Q183: { flag: "Flag of Germany.svg", callingCode: "+49", currency: { name: "euro", code: "EUR" }, capital: "Berlin" } }.
 */
export async function lookupDetails(qids) {
  const query = `
    SELECT ?item ?flag ?calling ?currencyLabel ?currencyCode ?capitalLabel ?areaM2 WHERE {
      VALUES ?item { ${qids.map((q) => `wd:${q}`).join(" ")} }
      OPTIONAL { ?item wdt:P41 ?flag. }
      OPTIONAL { ?item wdt:P474 ?calling. }
      OPTIONAL {
        ?item wdt:P38 ?currency.
        FILTER NOT EXISTS { ?item p:P38 [ ps:P38 ?currency; pq:P582 [] ] } # skip currencies with an end date
        OPTIONAL { ?currency wdt:P498 ?currencyCode. }
      }
      OPTIONAL { ?item wdt:P36 ?capital. }
      OPTIONAL { ?item p:P2046 ?areaSt. ?areaSt wikibase:rank wikibase:PreferredRank; psn:P2046/wikibase:quantityAmount ?areaM2. }
      OPTIONAL { ?item p:P2046 ?areaAny. ?areaAny wikibase:rank wikibase:NormalRank; psn:P2046/wikibase:quantityAmount ?areaM2. }
      SERVICE wikibase:label { bd:serviceParam wikibase:language "en". }
    }`;
  const json = await getJson(ENDPOINT + encodeURIComponent(query));
  const result = {};
  for (const row of json.results.bindings) {
    const qid = row.item.value.split("/").pop();
    const entry = (result[qid] ??= { flag: null, callingCode: null, currencies: [], capitals: [], areaKm2: null });
    if (row.flag && !entry.flag) entry.flag = decodeURIComponent(row.flag.value.split("/").pop()).replace(/_/g, " ");
    if (row.calling && !entry.callingCode) entry.callingCode = row.calling.value.replace(/^\+?\s*/, "+");
    const currency = row.currencyLabel && { name: row.currencyLabel.value, code: row.currencyCode?.value ?? null };
    if (currency && !entry.currencies.some((c) => c.name === currency.name)) entry.currencies.push(currency);
    if (row.areaM2 && !entry.areaKm2) entry.areaKm2 = Number(row.areaM2.value) / 1e6;
    if (row.capitalLabel && !entry.capitals.includes(row.capitalLabel.value)) entry.capitals.push(row.capitalLabel.value);
  }
  return result;
}
