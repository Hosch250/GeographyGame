// Writes GeographyGame.Games/Goals/GoalFacts.Generated.cs: for every place on each continent deck, the Guidebook
// facts the goal cards read, so the engine judges goals against exactly what players can look up.
//
// Sources, all as the client ships them:
//   GeographyGame.Client/wwwroot/country-facts/<deck>.json  population, cities, area, elevation, trade, money, ranks…
//   GeographyGame.Client/wwwroot/atlas/decks.json           climate normals, national days and landscapes (themes)
//   client/src/atlas/holidays/catalog.ts     each place's two biggest festivals (the PICKS table)
//
// Run with `node tools/goals/export-facts.mjs` after the facts or a deck change, then rerun the tuner (tools/goals).
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const client = join(root, "GeographyGame", "client");
const read = (path) => JSON.parse(readFileSync(path, "utf8"));

const DECKS = [
  ["NorthAmerica", "north-america"],
  ["SouthAmerica", "south-america"],
  ["Europe", "europe"],
  ["Africa", "africa"],
  ["Asia", "asia"],
  ["Oceania", "oceania"],
];

const atlas = read(join(client, "public", "atlas", "decks.json"));

// ---- festivals: the Holidays map mode's PICKS table, read from its source so the two can't drift apart
const catalog = readFileSync(join(client, "src", "atlas", "holidays", "catalog.ts"), "utf8");
const picksBlock = catalog.match(/const PICKS[^=]*=\s*\{([\s\S]*?)\n\};/)?.[1];
const noHolidays = catalog.match(/const NO_HOLIDAYS = new Set\("([^"]*)"/)?.[1];
if (!picksBlock || noHolidays == null) throw new Error("Couldn't find PICKS or NO_HOLIDAYS in catalog.ts: has it moved?");
const PICKS = {};
for (const m of picksBlock.matchAll(/each\("([^"]*)", \["(\w+)", "(\w+)"\]\)/g)) {
  for (const code of m[1].split(" ")) PICKS[code] = [m[2], m[3]];
}
for (const m of picksBlock.matchAll(/^\s*([A-Z]{3}): \["(\w+)", "(\w+)"\]/gm)) PICKS[m[1]] = [m[2], m[3]];
const NO_HOLIDAYS = new Set(noHolidays.split(" "));
/** A place's two biggest festivals, leaving out its national day (that has a card of its own). */
const festivals = (code) => (NO_HOLIDAYS.has(code) ? [] : (PICKS[code] ?? ["christmas", "easter"]).filter((k) => k !== "national"));

// ---- one place's facts
const get = (x, ...path) => path.reduce((v, p) => (v == null ? undefined : v[p]), x);
const goods = (f, key) => (get(f, key, "items") ?? []).map((i) => i.name.toLowerCase());
const cities = (f) => get(f, "profile", "cities", "items") ?? [];

function utcOffset(f) {
  const text = (get(f, "profile", "timeZones", "capital") ?? "").replace("−", "-");
  const m = text.match(/^UTC([+-])(\d+)(?::(\d+))?/);
  return m ? (m[1] === "+" ? 1 : -1) * (Number(m[2]) + Number(m[3] ?? 0) / 60) : null;
}

function placeFacts(code, f) {
  const climate = atlas.climate[code];
  const national = atlas.holidays[code]?.[0];
  return {
    name: f.name,
    transport: !!f.transport,
    population: get(f, "population", "value") ?? null,
    capitalPopulation: cities(f).find((c) => c.capital)?.population ?? null,
    biggestCity: Math.max(0, ...cities(f).map((c) => c.population ?? 0)) || null,
    density: get(f, "profile", "density", "value") ?? null,
    urbanShare: get(f, "profile", "urbanShare", "value") ?? null,
    lifeExpectancy: get(f, "profile", "lifeExpectancy", "value") ?? null,
    gdpPerPerson: get(f, "profile", "gdpPerPerson", "value") ?? null,
    exports: get(f, "exports", "value") ?? null,
    exportGoods: goods(f, "exportGoods"),
    importGoods: goods(f, "importGoods"),
    currencies: (get(f, "profile", "currency", "items") ?? []).map((i) => i.code ?? i.name),
    highest: get(f, "profile", "elevation", "highest", "metres") ?? null,
    lowest: get(f, "profile", "elevation", "lowest", "metres") ?? null,
    area: get(f, "profile", "area", "value") ?? null,
    populationRank: get(f, "profile", "deckRanks", "population", "rank") ?? null,
    areaRank: get(f, "profile", "deckRanks", "area", "rank") ?? null,
    landscapes: atlas.themes[code] ?? ["temperate"],
    temperature: climate?.t ?? null,
    rain: climate?.r ?? null,
    zone: climate?.z ?? null,
    festivals: festivals(code),
    nationalDayMonth: national ? national.m : null,
    capitalUtc: utcOffset(f),
  };
}

// ---- C#
const str = (s) => (s == null ? "null" : JSON.stringify(s));
const num = (n) => (n == null ? "null" : Number.isInteger(n) ? String(n) : String(n));
const strs = (a) => `[${a.map(str).join(", ")}]`;
const nums = (a) => (a == null ? "null" : `[${a.map((n) => (Number.isInteger(n) ? `${n}` : `${n}`)).join(", ")}]`);

function csPlace(code, p) {
  if (p.transport) return `            [${str(code)}] = PlaceFacts.Transport(${str(p.name)}),`;
  return (
    `            [${str(code)}] = new(${str(p.name)}, ${num(p.population)}, ${num(p.capitalPopulation)}, ${num(p.biggestCity)}, ` +
    `${num(p.density)}, ${num(p.urbanShare)}, ${num(p.lifeExpectancy)}, ${num(p.gdpPerPerson)}, ${num(p.exports)}, ` +
    `${strs(p.exportGoods)}, ${strs(p.importGoods)}, ${strs(p.currencies)}, ${num(p.highest)}, ${num(p.lowest)}, ${num(p.area)}, ` +
    `${num(p.populationRank)}, ${num(p.areaRank)}, ${strs(p.landscapes)}, ${nums(p.temperature)}, ${nums(p.rain)}, ${str(p.zone)}, ` +
    `${strs(p.festivals)}, ${num(p.nationalDayMonth)}, ${num(p.capitalUtc)}),`
  );
}

const out = [
  "// <auto-generated>",
  "// Written by tools/goals/export-facts.mjs from the Guidebook's facts files. Don't edit by hand: rerun it.",
  "// </auto-generated>",
  "",
  "namespace GeographyGame.Games.Goals;",
  "",
  "public static partial class GoalFacts",
  "{",
  "    private static readonly Dictionary<TileSet, Dictionary<string, PlaceFacts>> Generated = new()",
  "    {",
];
let places = 0;
for (const [tileSet, file] of DECKS) {
  const tiles = read(join(client, "public", "country-facts", `${file}.json`)).tiles;
  out.push(`        [TileSet.${tileSet}] = new()`, "        {");
  for (const code of Object.keys(tiles).sort()) {
    out.push(csPlace(code, placeFacts(code, tiles[code])));
    places++;
  }
  out.push("        },");
}
out.push("    };", "}", "");

const target = join(root, "GeographyGame.Games", "Goals", "GoalFacts.Generated.cs");
writeFileSync(target, out.join("\n"));
console.log(`wrote ${places} places to ${target}`);
