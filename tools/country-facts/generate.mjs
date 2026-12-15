#!/usr/bin/env node
// Builds the country details shown from each tile: one JSON file per deck in the client's public folder.
// Usage: node generate.mjs [--refresh] [--deck europe]
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { readBlurbs } from "./lib/blurbs.mjs";
import { CLIMATE_LABEL, CLIMATE_PERIOD, climateNormals, climatePageUrl } from "./lib/climate.mjs";
import { readDecks } from "./lib/decks.mjs";
import { factbookFacts } from "./lib/factbook.mjs";
import { configureHttp } from "./lib/http.mjs";
import { buildOutlines, NATURAL_EARTH_URL } from "./lib/outlines.mjs";
import { parseAmount, parseGoods } from "./lib/parse.mjs";
import { countryProfile, loadProfileData, profileGaps, withDeckRanks } from "./lib/profile.mjs";
import { lookupCountries } from "./lib/wikidata.mjs";
import { articleUrl, getLeadWikitext, getSectionParagraphs, getSections, getSummaries, infoboxFields, plainWikitext, shortSummary } from "./lib/wikipedia.mjs";
import { countryNames, INDICATORS, indicatorUrl, latestValues } from "./lib/worldbank.mjs";
import { FIPS, OUTLINES, SKIP_SECTIONS, TRANSPORT_ARTICLES, WIKIDATA_ITEMS } from "./overrides.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const repo = join(here, "..", "..");
const DECKS_DIR = join(repo, "GeographyGame.Games", "Decks");
const OUT_DIR = join(repo, "GeographyGame", "client", "public", "country-facts");
const BLURBS_DIR = join(here, "blurbs");

const args = process.argv.slice(2);
const onlyDeck = args.includes("--deck") ? args[args.indexOf("--deck") + 1] : null;
configureHttp({ cacheDir: join(here, ".cache"), refresh: args.includes("--refresh") });

const decks = readDecks(DECKS_DIR).filter((d) => !onlyDeck || d.deck === onlyDeck);
if (!decks.length) throw new Error(`No deck named ${onlyDeck}`);
const countryTiles = uniqueBy(decks.flatMap((d) => d.tiles.filter((t) => !t.transport)), (t) => t.iso);
const transportTiles = uniqueBy(decks.flatMap((d) => d.tiles.filter((t) => t.transport)), (t) => t.name);
const codes = countryTiles.map((t) => t.iso);

console.log(`${decks.length} decks, ${codes.length} countries, ${transportTiles.length} transport tiles`);

console.log("Wikidata: articles, FIPS codes, populations");
const wikidata = await lookupCountries(codes, WIKIDATA_ITEMS);

console.log("World Bank: population and trade");
const wbCodes = codes.filter((c) => /^[A-Z]{3}$/.test(c));
const worldBank = {};
for (const [field, { id }] of Object.entries(INDICATORS)) worldBank[field] = await latestValues(id, wbCodes);

console.log("World Bank: climate (Climate Change Knowledge Portal)");
const climate = await climateNormals(codes);
const wbNames = await countryNames();

console.log("World Factbook");
const factbook = {};
for (const code of codes) factbook[code] = await factbookFacts(FIPS[code] ?? wikidata[code]?.fips);

console.log("Profiles: Wikidata details, World Bank per-person figures, flags");
const profileData = await loadProfileData(codes, wikidata, join(OUT_DIR, "..", "flags"));

console.log("Natural Earth outlines");
const outlines = await buildOutlines(codes, OUTLINES);

console.log("Wikipedia: culture and economy articles");
const titleOf = (code) => wikidata[code]?.title ?? countryTiles.find((t) => t.iso === code).name;
const variants = (prefix, title) => {
  const base = title.replace(/^The /, "");
  return [...new Set([`${prefix} ${title}`, `${prefix} the ${base}`, `${prefix} ${base}`])];
};
const countrySummaries = await getSummaries(codes.map(titleOf));
const cultureSummaries = await getSummaries(codes.flatMap((c) => variants("Culture of", titleOf(c))));
const economySummaries = await getSummaries(codes.flatMap((c) => variants("Economy of", titleOf(c))));

/** The first variant that resolves to its own article, not a redirect back to the country article. */
const findArticle = (summaries, prefix, code) => {
  const country = countrySummaries[titleOf(code)]?.title;
  return variants(prefix, titleOf(code)).map((v) => summaries[v]).find((s) => s && s.title !== country) ?? null;
};

const facts = {};
for (const [i, tile] of countryTiles.entries()) {
  process.stdout.write(`\r  ${i + 1}/${countryTiles.length} ${tile.name.padEnd(40)}`);
  facts[tile.iso] = await countryFacts(tile);
}
process.stdout.write("\n");

console.log("Wikipedia: transport tiles");
const transportTitle = (t) => (t.name in TRANSPORT_ARTICLES ? TRANSPORT_ARTICLES[t.name] : t.name);
const transportSummaries = await getSummaries(transportTiles.map(transportTitle).filter(Boolean));

const blurbs = readBlurbs(BLURBS_DIR, decks.map((d) => d.deck));
/** The tile's entry from its own deck's file, else from any deck that shares the tile. */
const blurbFor = (deck, code) => blurbs[deck][code] ?? Object.values(blurbs).find((b) => b[code])?.[code] ?? null;

const generatedAt = new Date().toISOString().slice(0, 10);
mkdirSync(OUT_DIR, { recursive: true });
const gaps = [];
const noBlurb = new Set();
const profileMissing = {};
for (const { deck, tiles } of decks) {
  const out = { deck, generatedAt, tiles: {} };
  for (const tile of tiles) {
    out.tiles[tile.iso] = withBlurb(tile.transport ? transportFacts(tile) : facts[tile.iso], blurbFor(deck, tile.iso));
    const missing = ["outline", "population", "exports", "imports", "exportGoods", "importGoods", "culture", "climate"]
      .filter((f) => !tile.transport && !out.tiles[tile.iso][f]);
    if (tile.transport && !out.tiles[tile.iso].about) missing.push("about");
    if (!out.tiles[tile.iso].blurb) {
      missing.push("blurb");
      noBlurb.add(tile.iso);
    }
    if (missing.length) gaps.push(`${deck.padEnd(14)} ${tile.iso.padEnd(6)} ${tile.name.padEnd(32)} ${missing.join(", ")}`);
    if (!tile.transport) for (const field of profileGaps(out.tiles[tile.iso])) (profileMissing[field] ??= new Set()).add(tile.iso);
  }
  out.tiles = withDeckRanks(out.tiles);
  const file = join(OUT_DIR, `${deck}.json`);
  writeFileSync(file, JSON.stringify(out) + "\n");
  console.log(`Wrote ${file}`);
}
console.log(gaps.length ? `\nMissing fields (${gaps.length} tiles):\n${gaps.join("\n")}` : "\nNo missing fields.");
if (noBlurb.size) console.log(`\nNo blurb yet (${noBlurb.size} tiles): ${[...noBlurb].join(" ")}`);
const profileFields = Object.entries(profileMissing);
if (profileFields.length) {
  console.log("\nMissing profile fields (territories often have no independence date or own currency):");
  for (const [field, tiles] of profileFields) console.log(`  ${field.padEnd(24)} ${tiles.size}: ${[...tiles].join(" ")}`);
}

// ---------------------------------------------------------------------------------------------------------------

async function countryFacts(tile) {
  const code = tile.iso;
  const sources = [];
  const cite = (label, url) => {
    const at = sources.findIndex((s) => s.url === url);
    if (at >= 0) return at;
    sources.push({ label, url });
    return sources.length - 1;
  };
  // Candidates carry their citation as a function, so only the figure that's chosen gets cited.
  const wb = (field) => {
    const v = worldBank[field][code];
    const { id, label } = INDICATORS[field];
    return v && { ...v, cite: () => cite(`World Bank, ${label} (${id})`, indicatorUrl(id, code)) };
  };
  const fb = factbook[code];
  const fromFactbook = (field) => fb?.[field] && { ...fb[field], cite: () => cite("CIA World Factbook (via the factbook.json mirror)", fb.url) };
  /** The candidate describing the latest year; on a tie (or no years), the earlier candidate wins. */
  const newest = (...candidates) => {
    const found = candidates.filter(Boolean);
    if (!found.length) return null;
    const best = found.reduce((a, b) => ((b.year ?? 0) > (a.year ?? 0) ? b : a));
    const { cite: citeIt, ...value } = best;
    return { ...value, source: citeIt() };
  };

  // Economy-of-X infobox: only read when the World Bank and the Factbook leave a gap.
  let infobox;
  const economyInfobox = async () => {
    if (infobox !== undefined) return infobox;
    const article = findArticle(economySummaries, "Economy of", code);
    const lead = article && (await getLeadWikitext(article.title));
    infobox = lead && { ...lead, fields: infoboxFields(lead.wikitext) };
    return infobox;
  };
  const fromInfobox = async (field, parse) => {
    const box = await economyInfobox();
    const value = box?.fields[field] && parse(plainWikitext(box.fields[field]));
    return value && { ...value, cite: () => cite(`Wikipedia, “${box.title}” (infobox)`, articleUrl(box.title, box.revid)) };
  };

  // Population and trade totals: whichever of the World Bank and the Factbook is more recent (the World Bank's
  // latest value can be decades old, as for Nigeria's trade); other sources only fill a gap.
  const wd = wikidata[code];
  const population = newest(wb("population"), fromFactbook("population")) ??
    newest(wd?.population && { ...wd.population, cite: () => cite(`Wikidata, ${wd.qid}, population (P1082)`, `https://www.wikidata.org/wiki/${wd.qid}`) });
  const exports = newest(wb("exports"), fromFactbook("exports")) ?? newest(await fromInfobox("exports", parseAmount));
  const imports = newest(wb("imports"), fromFactbook("imports")) ?? newest(await fromInfobox("imports", parseAmount));
  const exportGoods = newest(fromFactbook("exportGoods")) ?? newest(await fromInfobox("export-goods", parseGoods));
  const importGoods = newest(fromFactbook("importGoods")) ?? newest(await fromInfobox("import-goods", parseGoods));

  const outline = outlines[code];
  if (outline) cite(outline.source.label, NATURAL_EARTH_URL);

  const country = countrySummaries[titleOf(code)];
  const normals = climate[code];
  return {
    name: tile.name,
    article: country && { title: country.title, url: articleUrl(country.title) },
    outline: outline?.path ?? null,
    population,
    exports,
    imports,
    exportGoods,
    importGoods,
    culture: await culture(code, country, cite),
    climate: normals
      ? { station: normals.station, model: normals.model, period: CLIMATE_PERIOD, source: cite(CLIMATE_LABEL, climatePageUrl(wbNames[code])) }
      : null,
    profile: countryProfile({ code, data: profileData, wikidataEntry: wd, fb, population, cite }),
    sources,
  };
}

/** The "Culture of X" lead and its sections; failing that, the Culture section of the country's own article. */
async function culture(code, country, cite) {
  const article = findArticle(cultureSummaries, "Culture of", code);
  // A "Culture of X" article whose lead has no usable summary (only "This article…") falls through to the country.
  if (article && shortSummary(article.extract)) {
    const parsed = await getSections(article.title);
    const sections = (parsed?.sections ?? []).filter((s) => s.level === 1 && !SKIP_SECTIONS.test(s.title));
    return {
      summary: shortSummary(article.extract),
      sections: sections.map((s) => ({ title: s.title, url: `${articleUrl(article.title, article.revid)}#${s.anchor}` })),
      source: cite(`Wikipedia, “${article.title}”, revision ${article.revid}`, articleUrl(article.title, article.revid)),
    };
  }
  if (!country) return null;
  const parsed = await getSections(country.title);
  const sections = parsed?.sections ?? [];
  const at = sections.findIndex((s) => s.level === 1 && /culture/i.test(s.title));
  if (at < 0) return null;
  const next = sections.findIndex((s, i) => i > at && s.level === 1);
  const subsections = sections.slice(at + 1, next < 0 ? undefined : next).filter((s) => s.level === 2);
  const paragraphs = await getSectionParagraphs(country.title, sections[at].index);
  const url = articleUrl(country.title, parsed.revid);
  return {
    summary: shortSummary(paragraphs),
    sections: subsections.map((s) => ({ title: s.title, url: `${url}#${s.anchor}` })),
    source: cite(`Wikipedia, “${country.title}”, section “${sections[at].title}”, revision ${parsed.revid}`, `${url}#${sections[at].anchor}`),
  };
}

function transportFacts(tile) {
  const title = transportTitle(tile);
  const article = title && transportSummaries[title];
  return {
    name: tile.name,
    transport: true,
    about: article ? { summary: shortSummary(article.extract), source: 0 } : null,
    article: article ? { title: article.title, url: articleUrl(article.title) } : null,
    sources: article ? [{ label: `Wikipedia, “${article.title}”, revision ${article.revid}`, url: articleUrl(article.title, article.revid) }] : [],
  };
}

/**
 * Adds the tile's hand-written blurb (from blurbs/<deck>.json), citing the tile's Wikipedia article, which it's
 * written from. Done per deck, after the shared facts are built, so a later run picks up newly written entries.
 */
function withBlurb(tileFacts, text) {
  const { article } = tileFacts;
  if (!text) return { ...tileFacts, blurb: null };
  // Flight and cruise tiles have no article, so their blurb cites nothing.
  if (!article) return { ...tileFacts, blurb: { text, source: null } };
  const sources = [...tileFacts.sources];
  let source = sources.findIndex((s) => s.url === article.url);
  if (source < 0) source = sources.push({ label: `Written for Geo.Games from Wikipedia, “${article.title}”`, url: article.url }) - 1;
  return { ...tileFacts, blurb: { text, source }, sources };
}

function uniqueBy(list, key) {
  const seen = new Map();
  for (const item of list) if (!seen.has(key(item))) seen.set(key(item), item);
  return [...seen.values()];
}
