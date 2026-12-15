// Builds the atlas map data the client serves from GeographyGame/client/public/atlas/. See README.md.
//
//   outlines.json  every country outline (Natural Earth, US worldview), Miller projection, whole globe
//   decks.json     each deck's tiles and connections (from the C# decks), transport geometry and landscape themes
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, "../..");
const CACHE = path.join(HERE, ".cache");
const REFRESH = process.argv.includes("--refresh");
const CLIENT = path.join(ROOT, "GeographyGame/client");
const OUT = path.join(CLIENT, "public/atlas");

const NE_URL = "https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_10m_admin_0_countries_usa.geojson";

/** Fetches a URL once and keeps the body in .cache/, unless --refresh. */
async function cached(name, url) {
  const file = path.join(CACHE, name);
  if (!REFRESH && fs.existsSync(file)) return fs.readFileSync(file, "utf8");
  console.log("fetching", url);
  const res = await fetch(url, { headers: { "User-Agent": "geography-game-atlas-build" } });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  const body = await res.text();
  fs.mkdirSync(CACHE, { recursive: true });
  fs.writeFileSync(file, body);
  return body;
}
const readJson = (file) => (fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, "utf8")) : null);

/* ---------- decks: the C# deck files are the source of truth ---------- */

// [TileSet number, C# file, id used in URLs, name, country-facts file]
const DECK_FILES = [
  [0, "NorthAmericaDeck.cs", "NorthAmerica", "North America", "north-america"],
  [1, "SouthAmericaDeck.cs", "SouthAmerica", "South America", "south-america"],
  [2, "EuropeDeck.cs", "Europe", "Europe", "europe"],
  [3, "AfricaDeck.cs", "Africa", "Africa", "africa"],
  [4, "AsiaDeck.cs", "Asia", "Asia", "asia"],
  [5, "OceaniaDeck.cs", "Oceania", "Oceania", "oceania"],
];
const TILE_RE = /new\("((?:[^"\\]|\\.)*)",\s*"([^"]+)",\s*(\d+),\s*\[([^\]]*)\]\)/g;
const decks = DECK_FILES.map(([tileSet, file, id, name, facts]) => {
  const src = fs.readFileSync(path.join(ROOT, "GeographyGame.Games/Decks", file), "utf8");
  const tiles = [], seen = new Set(), edges = [];
  for (const m of src.matchAll(TILE_RE)) {
    const [, n, c, k, borders] = m;
    tiles.push({ c, n: n.replace(/\\"/g, '"'), k: +k });
    for (const b of borders.match(/"[^"]+"/g) ?? []) {
      const o = b.slice(1, -1), key = [c, o].sort().join(" ");
      if (!seen.has(key)) { seen.add(key); edges.push([c, o].sort()); }
    }
  }
  if (!tiles.length) throw new Error(`no tiles found in ${file}`);
  return { id, name, tileSet, facts, tiles, edges };
});

// Subregions and centre points per deck, from the client (Node strips the TypeScript types).
const { DECK_GEO } = await import(pathToFileURL(path.join(CLIENT, "src/game/geo/deckGeo.ts")).href);
for (const d of decks) {
  const geo = DECK_GEO[d.tileSet];
  const missing = d.tiles.filter((t) => !geo?.places[t.c] || (!t.c.startsWith("$") && geo.places[t.c][2] == null)).map((t) => t.c);
  if (missing.length) console.warn(`${d.name}: no place or point in deckGeo.ts for`, missing.join(" "));
}

/* ---------- outlines ---------- */

const ne = JSON.parse(await cached("ne_10m_admin_0_countries_usa.geojson", NE_URL));
const W = 2000; // world width in map units (360°)
// Miller cylindrical; tiles seamlessly left/right. Keep in step with src/atlas/geo.ts.
const proj = (lon, lat) => {
  const x = ((lon + 180) / 360) * W;
  const phi = (Math.max(-80, Math.min(84, lat)) * Math.PI) / 180;
  const y = 1.25 * Math.log(Math.tan(Math.PI / 4 + 0.4 * phi));
  return [x, (-y * W) / (2 * Math.PI)];
};
const Y0 = proj(0, 84)[1];

function dp(pts, tol) {
  if (pts.length < 4) return pts;
  const [fx, fy] = pts[0], [lx, ly] = pts[pts.length - 1];
  if (fx === lx && fy === ly) {
    // closed ring: split at the point farthest from the start so each half has a real baseline
    let m = 1, md = -1;
    pts.forEach(([x, y], i) => { const d = Math.hypot(x - fx, y - fy); if (d > md) { md = d; m = i; } });
    return [...dpOpen(pts.slice(0, m + 1), tol).slice(0, -1), ...dpOpen(pts.slice(m), tol)].slice(0, -1);
  }
  return dpOpen(pts, tol);
}
function dpOpen(pts, tol) {
  if (pts.length < 3) return pts;
  const keep = new Uint8Array(pts.length);
  keep[0] = keep[pts.length - 1] = 1;
  const stack = [[0, pts.length - 1]];
  while (stack.length) {
    const [a, b] = stack.pop();
    const [ax, ay] = pts[a], [bx, by] = pts[b];
    const dx = bx - ax, dy = by - ay, len = Math.hypot(dx, dy) || 1e-9;
    let md = -1, mi = -1;
    for (let i = a + 1; i < b; i++) {
      const d = Math.abs(dy * pts[i][0] - dx * pts[i][1] + bx * ay - by * ax) / len;
      if (d > md) { md = d; mi = i; }
    }
    if (md > tol) { keep[mi] = 1; stack.push([a, mi], [mi, b]); }
  }
  return pts.filter((_, i) => keep[i]);
}
const area = (r) => { let s = 0; for (let i = 0; i < r.length; i++) { const [x1, y1] = r[i], [x2, y2] = r[(i + 1) % r.length]; s += x1 * y2 - x2 * y1; } return Math.abs(s / 2); };

// codes the decks use that Natural Earth spells differently
const NE_TO_DECK = { KOS: "XKX", SDS: "SSD", SAH: "ESH", PSX: "PSE" };
// overseas parts carved out of a parent by lon/lat box: [code, parent, w, s, e, n]
const CARVE = [
  ["GUF", "FRA", -55, 1.5, -51, 6.5],
  ["GLP", "FRA", -62, 15.8, -60.9, 16.6],
  ["MTQ", "FRA", -61.3, 14.3, -60.7, 15],
  ["BQ-BO", "NLD", -68.5, 11.9, -68.1, 12.4],
  ["TKL", "NZL", -173, -10, -170, -8],
];

const rings = {};
const names = {};
for (const f of ne.features) {
  const p = f.properties;
  const code = NE_TO_DECK[p.ADM0_A3_US] ?? p.ADM0_A3_US;
  if (code === "ATA") continue;
  const polys = f.geometry.type === "Polygon" ? [f.geometry.coordinates] : f.geometry.coordinates;
  for (const poly of polys) {
    const outer = poly[0];
    if (outer.every(([, lat]) => lat < -60)) continue;
    const clon = outer.reduce((s, q) => s + q[0], 0) / outer.length, clat = outer.reduce((s, q) => s + q[1], 0) / outer.length;
    let c = code;
    for (const [cc, par, w, s, e, n] of CARVE) if (par === code && clon >= w && clon <= e && clat >= s && clat <= n) c = cc;
    names[c] ??= c === code ? p.NAME_EN ?? p.NAME : c;
    (rings[c] ??= []).push(outer.map(([lon, lat]) => proj(lon, lat)));
  }
}

const TOL = 0.16;
const shapes = {};
for (const [c, rs] of Object.entries(rings)) {
  const big = Math.max(...rs.map(area));
  const parts = [];
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  for (const r of rs) {
    const a = area(r);
    if (a < 0.12 && a < big) continue; // specks, unless it's the whole place
    let s = dp(r, TOL);
    if (s.length < 3) s = r.length > 3 ? [r[0], r[Math.floor(r.length / 3)], r[Math.floor((2 * r.length) / 3)]] : r;
    const q = s.map(([x, y]) => [Math.round(x * 10) / 10, Math.round((y - Y0) * 10) / 10]);
    const dd = [];
    let px = 0, py = 0;
    q.forEach(([x, y], i) => {
      // relative coords keep the file small
      if (i === 0) dd.push(`M${x} ${y}`); else dd.push(`l${+(x - px).toFixed(1)} ${+(y - py).toFixed(1)}`);
      px = x; py = y;
      x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y);
    });
    parts.push(dd.join("").replace(/ -/g, "-") + "z");
  }
  if (!parts.length) continue;
  shapes[c] = { d: parts.join(""), box: [x0, y0, x1, y1].map((v) => Math.round(v * 10) / 10) };
}
const H = Math.round(proj(0, -58)[1] - Y0);
const noOutline = decks.flatMap((d) => d.tiles.filter((t) => !t.c.startsWith("$") && !shapes[t.c]).map((t) => t.c));
if (noOutline.length) console.warn("no outline for", noOutline.join(" "));

/* ---------- transport geometry (hand-traced lon/lat, projected by the client) ---------- */

const TRANSPORT_GEO = new Function(fs.readFileSync(path.join(HERE, "transport-geo.js"), "utf8") + "\nreturn TRANSPORT_GEO;")();
for (const d of decks) for (const t of d.tiles) if (t.c.startsWith("$") && !TRANSPORT_GEO[`${d.id}:${t.c}`]) console.warn(`no transport geometry for ${d.id}:${t.c} (${t.n})`);

/* ---------- landscape themes ---------- */
// A place can have several themes, most important first:
//   1. the hand-made table below, else islands for small or island-subregion places, else by latitude
//   2. a Köppen-like climate zone from the monthly climate normals, when it adds something
//   3. what the place lives from: top export goods, and words in its culture summary

const THEME_LIST = {
  ice: "GRL ISL SJM",
  boreal: "CAN RUS FIN SWE NOR EST LVA SPM FRO ALA",
  mountain: "CHE AUT LIE AND NPL BTN TJK KGZ AFG BOL PER CHL LSO ARM GEO SVN MNE ALB XKX MKD BIH ECU RWA BDI ETH",
  desert: "DZA LBY EGY MRT MLI NER TCD SDN ESH SAU ARE OMN YEM QAT KWT BHR IRQ JOR SYR IRN TKM UZB NAM DJI ERI SOM AUS MEX PAK",
  steppe: "KAZ MNG ARG URY UKR MDA FLK AZE",
  savanna: "SEN GMB GNB GIN BFA GHA TGO BEN NGA CAF SSD KEN TZA UGA ZMB ZWE MWI MOZ AGO ZAF SWZ MDG BWA VEN PRY",
  rainforest: "BRA COL GUY SUR GUF COD COG GAB GNQ CMR CIV LBR SLE IDN MYS BRN PNG LAO MMR SLB CRI PAN NIC HND GTM BLZ TLS SGP SLV",
  med: "ESP PRT ITA GRC HRV MLT CYP MCO VAT SMR LBN ISR PSE TUN MAR TUR",
  paddy: "IND BGD LKA VNM THA KHM PHL CHN TWN",
  islands: "MDV SYC MUS COM STP CPV BHS BMU",
  temperate: "USA FRA DEU GBR IRL BEL NLD LUX DNK POL CZE SVK HUN ROU BGR SRB BLR LTU JPN KOR PRK NZL",
};
const HAND = {};
for (const [t, s] of Object.entries(THEME_LIST)) for (const c of s.split(" ")) HAND[c] = t;
const ISLAND_SUBS = new Set(["caribbean", "micronesia", "polynesia", "melanesia"]);
const latOfY = (y) => { const yy = -(y + Y0) * 2 * Math.PI / W / 1.25; return (2.5 * Math.atan(Math.exp(yy)) - 0.625 * Math.PI) * 180 / Math.PI; };

// Climate: the facts files' climate field when it's there, else the same World Bank portal series cached by build.mjs.
const facts = {};
for (const d of decks) Object.assign(facts, readJson(path.join(CLIENT, "public/country-facts", `${d.facts}.json`))?.tiles ?? {});
const cckp = (name) => readJson(path.join(CACHE, `cckp-${name}.json`))?.data;
const cru = cckp("cru"), era5 = cckp("era5");
const CLIMATE_AS = { XKX: "KSV", "BQ-BO": "BES" };
function portalSeries(src, code) {
  const k = CLIMATE_AS[code] ?? code;
  if (!src?.tas?.[k] || !src?.pr?.[k]) return null;
  const t = Object.keys(src.tas[k]).sort().map((m) => src.tas[k][m]), p = Object.keys(src.pr[k]).sort().map((m) => src.pr[k][m]);
  return t.length === 12 && p.length === 12 && !t.concat(p).some((v) => v == null) ? { tempC: t, rainMm: p } : null;
}
const climateOf = (code) => {
  const c = facts[code]?.climate;
  return c?.station ?? c?.model ?? portalSeries(cru, code) ?? portalSeries(era5, code);
};
let climateFrom = { facts: 0, portal: 0 };

/** Köppen-like zone from monthly temperature (°C) and rain (mm), mapped onto a theme; `south` flips the seasons. */
function koppen({ tempC: t, rainMm: p }, south) {
  const tMax = Math.max(...t), tMin = Math.min(...t), tAvg = t.reduce((a, b) => a + b, 0) / 12;
  const rain = p.reduce((a, b) => a + b, 0);
  const summer = (i) => (south ? i <= 2 || i >= 9 : i >= 3 && i <= 8); // Apr–Sep in the north
  const sumRain = p.filter((_, i) => summer(i)).reduce((a, b) => a + b, 0);
  if (tMax < 10) return "ice"; // E
  const share = sumRain / Math.max(rain, 1);
  const pth = 20 * tAvg + (share >= 0.7 ? 280 : share >= 0.3 ? 140 : 0);
  if (rain < pth) return rain < pth / 2 ? "desert" : "steppe"; // BW, BS
  if (tMin >= 18) { // A
    const dry = Math.min(...p);
    return dry >= 60 || dry >= 100 - rain / 25 ? "rainforest" : "savanna";
  }
  const sDry = Math.min(...p.filter((_, i) => summer(i))), wWet = Math.max(...p.filter((_, i) => !summer(i)));
  if (sDry < 40 && sDry < wWet / 3) return "med"; // Cs, Ds
  if (tMin <= -3 && t.filter((v) => v >= 10).length < 4) return "boreal"; // Dfc, Dfd
  return "temperate";
}

// Top export goods that say what the land is used for. Only the first three goods count.
const EXPORT_THEMES = [
  [/^(Crude petroleum|Natural gas|Petroleum gas)$/, "oil"],
  [/^(Coffee|Cocoa beans|Tea|Bananas|Palm oil|Raw sugar|Vanilla|Tobacco|Spices|Tropical fruits|Coconuts\/brazil nuts\/cashews)$/, "plantation"],
  [/^(Gold|Diamonds|Copper ore|Iron ore|Precious stones|Precious metal ore|Aluminum ore|Zinc ore|Nickel|Coal|Phosphates|Refined copper)$/, "mines"],
  [/^(Fish|Shellfish|Processed crustaceans|Processed fish|Fish fillets)$/, "harbour"],
  [/^Rice$/, "paddy"],
  [/^Wine$/, "vineyard"],
];
// Words in the "Culture of X" summary and section titles.
const CULTURE_THEMES = [
  [/\bnomad/i, "steppe"],
  [/\b(seafaring|maritime|fishing|fishermen)\b/i, "harbour"],
  [/\b(wine|vineyard)/i, "vineyard"],
  [/\brice\b/i, "paddy"],
];

const placeCodes = new Set([...Object.keys(shapes), ...decks.flatMap((d) => d.tiles.map((t) => t.c).filter((c) => !c.startsWith("$")))]);
const themes = {};
const subOf = {}, latOf = {};
for (const d of decks) {
  const geo = DECK_GEO[d.tileSet];
  for (const t of d.tiles) {
    const pl = geo?.places[t.c];
    if (!pl || t.c.startsWith("$")) continue;
    subOf[t.c] ??= pl[1];
    if (pl[3] != null) latOf[t.c] ??= pl[3];
  }
}
for (const c of placeCodes) {
  const s = shapes[c];
  const lat = latOf[c] ?? (s ? latOfY((s.box[1] + s.box[3]) / 2) : 0);
  const list = [];
  if (HAND[c]) list.push(HAND[c]);
  else if (ISLAND_SUBS.has(subOf[c]) || (s && (s.box[2] - s.box[0]) * (s.box[3] - s.box[1]) < 30)) list.push("islands");
  else list.push(Math.abs(lat) > 66 ? "ice" : Math.abs(lat) > 55 ? "boreal" : "temperate");

  const cl = climateOf(c);
  if (cl) {
    if (facts[c]?.climate) climateFrom.facts++; else climateFrom.portal++;
    const z = koppen(cl, lat < 0);
    // temperate is the quiet default; only a distinctive zone earns a second pattern
    if (z !== "temperate" && !list.includes(z) && !(z === "ice" && list[0] === "boreal") && list[0] !== "islands") list.push(z);
  }
  const f = facts[c];
  for (const g of f?.exportGoods?.items?.slice(0, 3) ?? []) for (const [re, th] of EXPORT_THEMES) if (re.test(g.name) && !list.includes(th)) list.push(th);
  const culture = [f?.culture?.summary ?? "", ...(f?.culture?.sections ?? []).map((x) => x.title)].join(" ");
  for (const [re, th] of CULTURE_THEMES) if (re.test(culture) && !list.includes(th)) list.push(th);
  themes[c] = list.slice(0, 4);
}

/* ---------- climate and holiday map modes ---------- */
// The atlas can fill places by this month's temperature, yearly rain, climate zone, or national holidays in a month.

/** Köppen main groups, split a little further so each reads as a distinct zone. `south` flips the seasons. */
function climateZone({ tempC: t, rainMm: p }, south) {
  const tMax = Math.max(...t), tMin = Math.min(...t), tAvg = t.reduce((a, b) => a + b, 0) / 12;
  const rain = p.reduce((a, b) => a + b, 0);
  const summer = (i) => (south ? i <= 2 || i >= 9 : i >= 3 && i <= 8);
  const sumRain = p.filter((_, i) => summer(i)).reduce((a, b) => a + b, 0);
  if (tMax < 10) return "polar";
  const share = sumRain / Math.max(rain, 1);
  const pth = 20 * tAvg + (share >= 0.7 ? 280 : share >= 0.3 ? 140 : 0);
  if (rain < pth) return rain < pth / 2 ? "desert" : "semiarid";
  if (tMin >= 18) {
    const dry = Math.min(...p);
    return dry >= 60 || dry >= 100 - rain / 25 ? "rainforest" : "savanna";
  }
  const sDry = Math.min(...p.filter((_, i) => summer(i))), wWet = Math.max(...p.filter((_, i) => !summer(i)));
  // dry summers, and the winter half wetter: Mexico's dry April before its summer rains isn't Mediterranean
  if (tMin > 0 && sDry < 40 && sDry < wWet / 3 && sumRain < rain - sumRain) return "med";
  // the 0 °C line between temperate and continental, not Köppen's −3 °C, so the US and China average as continental
  if (tMin <= 0) return t.filter((v) => v >= 10).length < 4 ? "subarctic" : "continental";
  return tMax >= 22 ? "subtropical" : "oceanic";
}

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const M_ALT = MONTHS.join("|");
const DATE_RE = new RegExp(`(?<d>\\d{1,2})(?:\\s*[-–]\\s*\\d{1,2})?\\s+(?<m>${M_ALT})\\b`);
const DATE_RE_US = new RegExp(`(?<m>${M_ALT})\\s+(?<d>\\d{1,2})\\b`);
const MONTH_RE = new RegExp(`(?<m>${M_ALT})\\b`);
// National days the Factbook text gives no date for
const HOLIDAY_FIX = { CHE: "Swiss National Day, 1 August (1291)" };
/** "Independence Day, 5 July (1962); Revolution Day, 1 November (1954)" → [{ n, m: 6, d: 5 }, { n, m: 10, d: 1 }] */
function holidaysOf(text) {
  const out = [];
  for (const seg of (text ?? "").split(";")) {
    // "5 July", else "June 21", else a month alone ("the first Monday in July"), which gets no day
    const m = seg.match(DATE_RE) ?? seg.match(DATE_RE_US) ?? seg.match(MONTH_RE);
    if (!m) continue;
    const head = seg.slice(0, m.index).replace(/^\s*(previous|note):\s*/i, "");
    // the name is what comes before the first comma ("Constitution Day, the first Monday in July")
    const n = head.split(",")[0].trim();
    out.push({ n: n || "National holiday", m: MONTHS.indexOf(m.groups.m), d: m.groups.d ? +m.groups.d : null });
  }
  return out;
}

const climate = {}, holidays = {}, noHoliday = [];
for (const c of placeCodes) {
  const cl = climateOf(c);
  if (cl) {
    const lat = latOf[c] ?? (shapes[c] ? latOfY((shapes[c].box[1] + shapes[c].box[3]) / 2) : 0);
    climate[c] = { t: cl.tempC.map((v) => Math.round(v * 10) / 10), r: cl.rainMm.map((v) => Math.round(v)), z: climateZone(cl, lat < 0) };
  }
  const text = HOLIDAY_FIX[c] ?? facts[c]?.profile?.nationalHoliday?.text;
  if (!text) continue;
  const hs = holidaysOf(text);
  if (hs.length) holidays[c] = hs;
  else noHoliday.push(`${c}: ${text}`);
}

// What each place is known for: the hand-kept table in known-for.js
const KNOWN_FOR = new Function(fs.readFileSync(path.join(HERE, "known-for.js"), "utf8") + "\nreturn KNOWN_FOR;")();
const knownFor = Object.fromEntries(Object.entries(KNOWN_FOR).filter(([, v]) => v).map(([c, [k, n]]) => [c, { k, n }]));

/* ---------- write ---------- */

fs.mkdirSync(OUT, { recursive: true });
const outlines = JSON.stringify({ W, H, shapes, names });
const deckData = JSON.stringify({ generatedAt: new Date().toISOString().slice(0, 10), decks, transport: TRANSPORT_GEO, themes, climate, holidays, knownFor });
fs.writeFileSync(path.join(OUT, "outlines.json"), outlines);
fs.writeFileSync(path.join(OUT, "decks.json"), deckData);
const counts = {};
for (const l of Object.values(themes)) counts[l.length] = (counts[l.length] ?? 0) + 1;
console.log(`wrote public/atlas/outlines.json (${Math.round(outlines.length / 1024)} KB, ${Object.keys(shapes).length} outlines)`);
console.log(`wrote public/atlas/decks.json (${Math.round(deckData.length / 1024)} KB, ${decks.length} decks)`);
console.log(`themes: places with 1/2/3/4 themes: ${[1, 2, 3, 4].map((n) => counts[n] ?? 0).join("/")}; climate from facts ${climateFrom.facts}, from portal cache ${climateFrom.portal}`);
const zones = {};
for (const x of Object.values(climate)) zones[x.z] = (zones[x.z] ?? 0) + 1;
console.log(`climate zones: ${Object.entries(zones).map(([z, n]) => `${z} ${n}`).join(", ")}; holidays for ${Object.keys(holidays).length} places`);
if (noHoliday.length) console.log(`holidays with no date found:\n  ${noHoliday.join("\n  ")}`);
