// The "profile" of each country: name origin, flag, capital, largest cities, area, elevation, languages, currency,
// codes, climate and terrain, independence, national holiday, time zones, natural resources and per-person figures.
// Mostly parsed from the CIA World Factbook text (lib/factbook.mjs gathers it), with Wikidata for the flag, calling
// code and currency, and the World Bank for per-person figures.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { CITIES, CURRENCIES, ELEVATION_OVERRIDES, RESOURCE_NAMES } from "../overrides.mjs";
import { getBytes } from "./http.mjs";
import { parseYear } from "./parse.mjs";
import { lookupDetails } from "./wikidata.mjs";
import { indicatorUrl, latestValues } from "./worldbank.mjs";

const FACTBOOK_LABEL = "CIA World Factbook (via the factbook.json mirror)";
const FLAG_WIDTH = 320;

/** World Bank per-person indicators, with the decimals each one keeps. */
const PER_PERSON = {
  gdpPerPerson: { id: "NY.GDP.PCAP.CD", label: "GDP per capita (current US$)", decimals: 0 },
  lifeExpectancy: { id: "SP.DYN.LE00.IN", label: "Life expectancy at birth, total (years)", decimals: 1 },
  urbanShare: { id: "SP.URB.TOTL.IN.ZS", label: "Urban population (% of total population)", decimals: 1 },
};

/** Fields that should be filled for a sovereign country; listed by `profileGaps` when they aren't. */
const EXPECTED = ["nameOrigin", "flag", "capital", "cities", "area", "elevation", "languages", "currency", "callingCode",
  "webDomain", "climateSummary", "terrain", "independence", "nationalHoliday", "timeZones", "resources", "gdpPerPerson",
  "lifeExpectancy", "urbanShare"];

/**
 * Fetches everything the profiles need that generate.mjs doesn't already have: Wikidata details, World Bank
 * per-person indicators, and each flag as a PNG written to `<flagsDir>/<code>.png` (served as /flags/<code>.png).
 */
export async function loadProfileData(codes, wikidata, flagsDir) {
  const qids = codes.map((c) => wikidata[c]?.qid).filter(Boolean);
  const details = await lookupDetails(qids);

  const wbCodes = codes.filter((c) => /^[A-Z]{3}$/.test(c));
  const worldBank = {};
  for (const [field, { id, decimals }] of Object.entries(PER_PERSON)) worldBank[field] = await latestValues(id, wbCodes, decimals);

  mkdirSync(flagsDir, { recursive: true });
  const flags = {};
  for (const code of codes) {
    const file = details[wikidata[code]?.qid]?.flag;
    if (!file) continue;
    const png = await getBytes(`https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(file)}?width=${FLAG_WIDTH}`);
    if (!png) continue;
    writeFileSync(join(flagsDir, `${code}.png`), png);
    flags[code] = file;
  }
  return { details, worldBank, flags };
}

/**
 * One country's profile. `fb` is its factbookFacts() result, `population` the figure chosen for the tile, and
 * `cite(label, url)` adds a source to the tile and returns its index.
 */
export function countryProfile({ code, data, wikidataEntry, fb, population, cite }) {
  const raw = fb?.profile ?? {};
  const fromFactbook = () => cite(FACTBOOK_LABEL, fb.url);
  const qid = wikidataEntry?.qid;
  const wd = (qid && data.details[qid]) || null;
  const fromWikidata = () => cite(`Wikidata, ${qid}`, `https://www.wikidata.org/wiki/${qid}`);
  /** `value` with its source, or null; the source is only cited when there's a value. */
  const sourced = (value, source) => (value == null ? null : { ...value, source: source() });

  const flagFile = data.flags[code];
  const factbookArea = parseArea(raw.area);
  const area = factbookArea ?? (wd?.areaKm2 ? { value: wd.areaKm2 } : null);
  const wdCurrencies = wd ? pickCurrencies(code, wd.currencies) : [];
  const currencies = wdCurrencies.length
    ? sourced({ items: wdCurrencies.map((c) => ({ name: capitalize(c.name), code: c.code })) }, fromWikidata)
    : sourced(factbookCurrency(raw.currency), fromFactbook);

  return {
    nameOrigin: sourced(textValue(sentence(raw.etymology)), fromFactbook),
    flag: flagFile
      ? { image: `/flags/${code}.png`, source: cite(`Wikimedia Commons, “File:${flagFile}”`, `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(flagFile.replace(/ /g, "_"))}`) }
      : null,
    capital: raw.capital
      ? sourced({ name: clean(raw.capital), note: firstSentence(raw.capitalNote) }, fromFactbook)
      : sourced(wd?.capitals.length ? { name: wd.capitals.join("; "), note: null } : null, fromWikidata),
    cities: CITIES[code]
      ? { items: CITIES[code].items, year: CITIES[code].year, source: cite(...CITIES[code].source) }
      : sourced(parseCities(raw.cities), fromFactbook),
    area: factbookArea ? { ...factbookArea, source: fromFactbook() } : sourced(wd?.areaKm2 ? { value: round(wd.areaKm2, 2), year: null } : null, fromWikidata),
    density: population && area ? { value: round(population.value / area.value, population.value / area.value < 10 ? 1 : 0), year: population.year } : null,
    elevation: sourced(parseElevation(raw.highest, raw.lowest, ELEVATION_OVERRIDES[code]), fromFactbook),
    languages: sourced(parseLanguages(raw.languages), fromFactbook),
    currency: currencies,
    callingCode: sourced(wd?.callingCode ? { value: wd.callingCode } : null, fromWikidata),
    webDomain: sourced(raw.webDomain ? { value: raw.webDomain.split(/[;\s]/)[0] } : null, fromFactbook),
    climateSummary: sourced(textValue(sentence(raw.climate)), fromFactbook),
    terrain: sourced(textValue(sentence(raw.terrain)), fromFactbook),
    independence: sourced(textValue(sentence(firstClause(raw.independence))), fromFactbook),
    nationalHoliday: sourced(textValue(clean(stripNote(raw.holiday))), fromFactbook),
    timeZones: sourced(parseTimeZones(raw.timeDifference, raw.timeZoneNote), fromFactbook),
    resources: sourced(parseResources(raw.resources), fromFactbook),
    gdpPerPerson: perPerson("gdpPerPerson", code, data, cite, null),
    lifeExpectancy: perPerson("lifeExpectancy", code, data, cite, factbookNumber(raw.lifeExpectancy, /([\d.]+)\s*years/), fromFactbook),
    urbanShare: perPerson("urbanShare", code, data, cite, factbookNumber(raw.urbanShare, /([\d.]+)\s*%/), fromFactbook),
  };
}

/** The profile fields a country tile is missing. */
export function profileGaps(tile) {
  if (!tile.profile) return ["profile"];
  return EXPECTED.filter((f) => !tile.profile[f]).map((f) => `profile.${f}`);
}

/**
 * Adds `profile.deckRanks` to every country tile of one deck: its rank by area and population among the deck's
 * countries, and the deck country closest to it in area (when one is within 25%). Returns new tile objects, since
 * the same facts are shared between decks.
 */
export function withDeckRanks(tiles) {
  const countries = Object.entries(tiles).filter(([, t]) => !t.transport && t.profile);
  const rankBy = (value) => {
    const ranked = countries.filter(([, t]) => value(t) != null).sort(([, a], [, b]) => value(b) - value(a));
    return new Map(ranked.map(([code], i) => [code, { rank: i + 1, of: ranked.length }]));
  };
  const areaOf = (t) => t.profile.area?.value ?? null;
  const byArea = rankBy(areaOf);
  const byPopulation = rankBy((t) => t.population?.value ?? null);

  const out = { ...tiles };
  for (const [code, tile] of countries) {
    const area = areaOf(tile);
    let similar = null;
    if (area) {
      for (const [other, t] of countries) {
        const ratio = areaOf(t) && Math.abs(Math.log(areaOf(t) / area));
        if (other !== code && ratio && ratio < Math.log(1.25) && (!similar || ratio < similar.ratio)) similar = { code: other, name: t.name, ratio };
      }
    }
    out[code] = {
      ...tile,
      profile: {
        ...tile.profile,
        deckRanks: {
          area: byArea.get(code) ?? null,
          population: byPopulation.get(code) ?? null,
          similarArea: similar && { code: similar.code, name: similar.name },
        },
      },
    };
  }
  return out;
}

// ---------------------------------------------------------------------------------------------------------------

/** The newer of the World Bank figure and the Factbook's; on a tie the World Bank's. */
function perPerson(field, code, data, cite, factbookValue, fromFactbook) {
  const wb = data.worldBank[field][code];
  const { id, label } = PER_PERSON[field];
  if (wb && (!factbookValue || (factbookValue.year ?? 0) <= wb.year)) return { ...wb, source: cite(`World Bank, ${label} (${id})`, indicatorUrl(id, code)) };
  return factbookValue ? { ...factbookValue, source: fromFactbook() } : null;
}

function factbookNumber(text, pattern) {
  const m = pattern.exec(text ?? "");
  return m ? { value: Number(m[1]), year: parseYear(text) } : null;
}

const round = (n, digits) => Number(n.toFixed(digits));
const textValue = (text) => (text ? { text } : null);
const capitalize = (s) => s.charAt(0).toUpperCase() + s.slice(1);

// The Factbook writes surnames and capital cities in capitals ("Amerigo VESPUCCI", "BERLIN"); acronyms and Roman
// numerals stay as they are.
const ACRONYMS = new Set(["USSR", "NATO", "UAE", "DRC", "FRG", "GDR", "UNESCO", "OPEC", "USA", "ASEAN", "CARICOM", "ECOWAS", "EEC", "SFSR", "SSR", "UNTAET", "UNMIK", "DST", "UTC", "GMT", "CFA", "ISO", "BCE"]);
function uncap(text) {
  // Unicode-aware, so accented capitals count: "SÉCHELLES" → "Séchelles".
  return text.replace(/(?<!\p{L})\p{Lu}[\p{Lu}'’]{2,}(?!\p{L})/gu, (w) =>
    ACRONYMS.has(w) || /^[IVXLC]+$/.test(w)
      ? w
      : (w.charAt(0) + w.slice(1).toLowerCase()).replace(/^(\w['’])(\w)/, (_, a, b) => a + b.toUpperCase()), // N'DJAMENA → N'Djamena
  );
}

/** Drops a trailing "note - …" or "; note: …". */
const stripNote = (text) => text?.replace(/[;,.]?\s*note\b\s*[-:].*$/is, "").trim() || null;

// Accent entities become the letter plus a combining mark, recomposed by normalize("NFC").
const ACCENTS = { acute: "́", grave: "̀", circ: "̂", uml: "̈", tilde: "̃", cedil: "̧", ring: "̊", caron: "̌" };
const ENTITIES = { amp: "&", quot: '"', apos: "'", nbsp: " ", lt: "<", gt: ">", ndash: "–", mdash: "—", rsquo: "’", lsquo: "‘", szlig: "ß", aelig: "æ", oslash: "ø", Oslash: "Ø", eth: "ð", thorn: "þ" };

/** Turns the HTML entities the Factbook sometimes leaves in its text ("Carb&oacute;n") into characters. */
function decodeEntities(text) {
  return text
    .replace(/&([A-Za-z])(acute|grave|circ|uml|tilde|cedil|ring|caron);/g, (_, letter, accent) => (letter + ACCENTS[accent]).normalize("NFC"))
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&([A-Za-z]+);/g, (entity, name) => ENTITIES[name] ?? entity);
}

/** Factbook text tidied for display: entities decoded, notes dropped, names in normal case, spacing collapsed. */
function clean(text) {
  if (!text) return null;
  return uncap(stripNote(decodeEntities(text)) ?? "").replace(/\s+/g, " ").trim() || null;
}

/** `clean`, capitalized and ending in a full stop. */
function sentence(text) {
  const t = clean(text);
  return t && capitalize(t).replace(/[\s;,]*$/, "").replace(/([^.!?])$/, "$1.");
}

function firstSentence(text) {
  const t = clean(text?.replace(/^note:?\s*/i, ""));
  return t ? capitalize(t.split(/(?<=\.)\s+(?=[A-Z])/)[0]) : null;
}

/** The text up to the first semicolon outside brackets. */
function firstClause(text) {
  return text ? splitOutside(text, ";")[0] : null;
}

function splitOutside(text, separators) {
  const parts = [];
  let depth = 0;
  let current = "";
  for (const ch of text) {
    if (ch === "(" || ch === "[") depth++;
    if (ch === ")" || ch === "]") depth--;
    if (separators.includes(ch) && depth === 0) {
      parts.push(current.trim());
      current = "";
    } else current += ch;
  }
  parts.push(current.trim());
  return parts.filter(Boolean);
}

/** "coal, lignite, natural gas, …" → { items: ["Coal", "Lignite", "Natural gas", …] }. */
function parseList(text) {
  const t = clean(text)?.replace(/\((?:FY)?\s*(?:19|20)\d{2}[^()]*\)\s*\.?\s*$/, "");
  if (!t) return null;
  const items = splitOutside(t, ",;").map((s) => capitalize(s.replace(/^(?:and|&)\s+/i, "").replace(/\.$/, ""))).filter((s) => s.length > 1);
  return items.length ? { items } : null;
}

// The Factbook's word for "next to none", and entries that describe tourism rather than a resource.
const NEGLIGIBLE = /^(negl\.?|negligible|none)$/i;
const NOT_A_RESOURCE = /tourism|pleasant climate|^beaches\b/i;

/**
 * Natural resources: a list like parseList's, without "Negl", "None" and tourism entries ("Pleasant climate fosters
 * tourism"). When nothing is left, the place is marked { items: [], negligible: true }.
 */
function parseResources(text) {
  const list = parseList(text);
  if (!list) return null;
  const items = list.items
    .filter((item) => !NEGLIGIBLE.test(item) && !NOT_A_RESOURCE.test(item))
    .map((item) => RESOURCE_NAMES[item] ?? item.replace(/\s*\((?:supporting tourism|largely undeveloped)\)$/i, ""));
  return items.length ? { items } : { items: [], negligible: true };
}

/** "English only (official) 78.2%, Spanish 13.4%, … (2017 est.)" → items with optional shares, plus the year. */
function parseLanguages(text) {
  const t = clean(text);
  if (!t) return null;
  const year = parseYear(t);
  const items = splitOutside(t.replace(/\((?:FY)?\s*(?:19|20)\d{2}[^()]*\)\s*\.?\s*$/, ""), ",;")
    .map((raw) => raw.replace(/^(?:and|&)\s+/i, "").trim())
    .filter((raw) => raw && !/^(?:other|others|unspecified|unknown|none)\b/i.test(raw))
    .map((raw) => {
      const share = /\s*([<>]?\s*[\d.]+)\s*%\s*$/.exec(raw);
      const name = capitalize((share ? raw.slice(0, share.index) : raw).trim());
      const value = share && Number(share[1].replace(/[<>\s]/g, ""));
      return share && Number.isFinite(value) ? { name, share: value } : { name };
    });
  return items.length ? { items: items.slice(0, 8), year } : null;
}

/** "3.574 million BERLIN (capital), 1.788 million Hamburg, 796,000 Frankfurt (2023)" → cities, largest first. */
function parseCities(text) {
  if (!text) return null;
  const year = parseYear(text);
  const body = stripNote(text).replace(/\((?:FY)?\s*(?:19|20)\d{2}[^()]*\)\s*\.?\s*$/, "");
  const city = /(\d[\d.,]*)\s*(million|thousand)?\s+(.+?)(?=,\s*\d[\d.,]*\s*(?:million|thousand)?\s+\D|;|$)/g;
  const items = [...body.matchAll(city)].map(([, num, scale, rawName]) => {
    const written = Number(num.replace(/,/g, ""));
    // The Factbook has "872,000 million Hufuf-Mubarraz": a number that long is already the whole population.
    const value = written * (written >= 1000 ? 1 : scale === "million" ? 1e6 : scale === "thousand" ? 1e3 : 1);
    const capital = /\((?:[\w ]+ )?capital\)/i.test(rawName);
    const name = uncap(rawName.replace(/\s*\((?:[\w ]+ )?capital\)/gi, "").replace(/[,.\s]+$/, "")).trim();
    return { name, population: Math.round(value), ...(capital ? { capital: true } : {}) };
  });
  return items.length ? { items: items.sort((a, b) => b.population - a.population).slice(0, 5), year } : null;
}

/** "357,022 sq km" or "1.284 million sq km" → { value: 357022, year: null } (sq km); "0 sq km" (Vatican City) is no value. */
function parseArea(text) {
  const m = /([\d,.]+)\s*(million)?\s*sq km/.exec(text ?? "");
  const value = m && Number(m[1].replace(/,/g, "")) * (m[2] ? 1e6 : 1);
  return value > 0 ? { value, year: null } : null;
}

/** "Zugspitze 2,963 m" and "Neuendorf bei Wilster -3.5 m" → { highest: { name, metres }, lowest: … }. */
function parseElevation(highest, lowest, override) {
  const point = (text) => {
    const m = /^(.*?)\s+(-?[\d,.]+)\s*m\b/.exec(clean(text) ?? "");
    return m ? { name: pointName(m[1]), metres: Number(m[2].replace(/,/g, "")) } : null;
  };
  const result = { highest: point(highest), lowest: point(lowest), ...override };
  return result.highest || result.lowest ? result : null;
}

/**
 * The name part of a Factbook elevation, without its asides: "Cerro Aconcagua (located in … highest point in South
 * America)" → "Cerro Aconcagua". A short alternative name in brackets stays ("Snezka", "Labe (Elbe) River").
 */
function pointName(text) {
  let name = splitOutside(text, ";")[0]
    .replace(/\s*\([^)]*$/, "") // a bracket the number cut off
    .replace(/\s*\(([^)]*)\)/g, (whole, inside) =>
      inside.length > 30 || /\b(highest|lowest|located|considered|alternatively|point|peak)\b/i.test(inside) ? "" : whole,
    )
    .replace(/\s+(?:height\s+)?(?:was|is)$/i, "")
    .replace(/[,:]\s*$/, "")
    .trim();
  return capitalize(name);
}

const NUMBER_WORDS = { one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12, thirteen: 13 };

/**
 * "UTC+1 (6 hours ahead of Washington, DC, during Standard Time)" plus a note such as "Canada has six time zones"
 * → { capital: "UTC+1", count: 6, note: "Canada has six time zones." }. Without a note the country has one zone.
 */
function parseTimeZones(difference, note) {
  const m = /UTC\s*([+\-−]\s*\d{1,2}(?:[:.]\d{1,2})?)?/.exec(difference ?? "");
  if (!m) return null;
  // The Factbook writes half and quarter hours as decimals: "UTC+5.5" → "+5:30", "UTC+5.75" → "+5:45".
  const offset = m[1]
    ?.replace(/\s|−/g, (c) => (c === "−" ? "-" : ""))
    .replace(/\.(\d+)$/, (_, frac) => `:${String(Math.round(Number(`0.${frac}`) * 60)).padStart(2, "0")}`);
  const count = note && /(?:has|have|covers?|spans?)\s+(\w+)\s+time zones/i.exec(note)?.[1];
  return {
    capital: offset && !/^[+-]0+$/.test(offset) ? `UTC${offset.replace("-", "−")}` : "UTC", // a real minus sign
    count: note ? (Number(count) || NUMBER_WORDS[count?.toLowerCase()] || null) : 1,
    note: note ? sentence(note) : null,
  };
}

/**
 * The currencies to show from Wikidata's list. Where overrides.mjs names them (by ISO code or English name), those, in
 * that order; otherwise every currency with an ISO code, or the whole list when none has one.
 */
function pickCurrencies(code, list) {
  const wanted = CURRENCIES[code];
  if (wanted) {
    const picked = wanted.map((key) => list.find((c) => c.code === key || c.name.toLowerCase() === key.toLowerCase()));
    if (picked.every(Boolean)) return picked;
    console.warn(`  ${code}: Wikidata no longer lists every currency in overrides.mjs (${wanted.join(", ")}); showing its own list`);
  }
  const coded = list.filter((c) => c.code);
  // Wikidata returns rows in no fixed order; sorting keeps re-runs stable. A second currency is worth an override.
  const shown = (coded.length ? coded : list).toSorted((a, b) => (a.code ?? a.name).localeCompare(b.code ?? b.name));
  if (shown.length > 1) console.warn(`  ${code}: ${shown.length} currencies and no order in overrides.mjs (CURRENCIES)`);
  return shown;
}

/** "euros (EUR) per US dollar -" → { items: [{ name: "Euros", code: "EUR" }] }. */
function factbookCurrency(text) {
  const m = /^(.*?)\s*\(([A-Z]{3})\)/.exec(text ?? "");
  // The Factbook writes them in the plural ("Liberian dollars"); the sheet names the currency.
  const name = m && capitalize(m[1].trim()).replace(/(dollar|euro|franc|pound|peso|rupee|shilling|dinar|dirham|riyal|rial|krona|krone|lira|cedi|naira|kwacha|rand|real)s$/i, "$1");
  return m ? { items: [{ name, code: m[2] }] } : null;
}
