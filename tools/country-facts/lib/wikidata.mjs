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
