// Builds design/map-options.html, the atlas map mockup, from its sources. See README.md.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, "../..");
const CACHE = path.join(HERE, ".cache");
const REFRESH = process.argv.includes("--refresh");
const OUT = path.join(ROOT, "design/map-options.html");

const NE_URL = "https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_10m_admin_0_countries_usa.geojson";
const CCKP = "https://cckpapi.worldbank.org/cckp/v1";
const ERA5 = "era5-x0.25_climatology_tas,pr_climatology_monthly_1991-2020_mean_historical_era5_x0.25_mean";
const CRU = "cru-x0.5_climatology_tas,pr_climatology_monthly_1991-2020_mean_historical_cru_ts4.07_mean";

/** Fetches a URL once and keeps the body in .cache/, unless --refresh. */
async function cached(name, url) {
  const file = path.join(CACHE, name);
  if (!REFRESH && fs.existsSync(file)) return fs.readFileSync(file, "utf8");
  console.log("fetching", url.length > 120 ? url.slice(0, 120) + "…" : url);
  const res = await fetch(url, { headers: { "User-Agent": "geography-game-atlas-build" } });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  const body = await res.text();
  fs.mkdirSync(CACHE, { recursive: true });
  fs.writeFileSync(file, body);
  return body;
}

/* ---------- inputs ---------- */

// Deck tiles and connections: the snapshot embedded in design/deck-connections.html.
const deckHtml = fs.readFileSync(path.join(ROOT, "design/deck-connections.html"), "utf8");
const decks = JSON.parse(deckHtml.match(/const DECKS = (.*?);?\s*$/m)[1]);

// Subregions and centre points per deck, from the client (Node strips the TypeScript types).
const { DECK_GEO } = await import(pathToFileURL(path.join(ROOT, "GeographyGame/client/src/game/geo/deckGeo.ts")).href);

// The four researched places (population, trade, culture, sources) from the details mockup.
const detailsHtml = fs.readFileSync(path.join(ROOT, "design/country-details-options.html"), "utf8");
const factsStart = detailsHtml.indexOf("const WB = ");
const placesStart = detailsHtml.indexOf("const PLACES = {", factsStart);
const factsEnd = detailsHtml.indexOf("\n};", placesStart) + 3;
if (factsStart < 0 || placesStart < 0 || factsEnd < 3) throw new Error("country-details-options.html no longer has WB/WP/PLACES where expected");
const facts = detailsHtml.slice(factsStart, factsEnd).split(/\r?\n/).join("\n");

const ne = JSON.parse(await cached("ne_10m_admin_0_countries_usa.geojson", NE_URL));

/* ---------- outlines ---------- */

const W = 2000; // world width in map units (360°)
// Miller cylindrical; tiles seamlessly left/right.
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

// deck data: tiles, edges, subregions, points (projected)
const geoKeys = Object.keys(DECK_GEO);
const deckData = decks.map((d, i) => {
  const geo = DECK_GEO[geoKeys[i]];
  const pts = {};
  const sub = {};
  for (const t of d.tiles) {
    const pl = geo.places[t.c];
    if (pl?.[2] != null) { const [x, y] = proj(pl[2], pl[3]); pts[t.c] = [Math.round(x * 10) / 10, Math.round((y - Y0) * 10) / 10]; }
    if (pl && !t.c.startsWith("$")) sub[t.c] = pl[1];
  }
  return { id: d.id, name: d.name, tiles: d.tiles, edges: d.edges, subregions: geo.subregions, sub, pts };
});
const H = Math.round(proj(0, -58)[1] - Y0);
const noOutline = deckData.flatMap((d) => d.tiles.filter((t) => !t.c.startsWith("$") && !shapes[t.c]).map((t) => t.c));
if (noOutline.length) console.warn("no outline for", noOutline.join(" "));
const mapData = `const W = ${W}, H = ${H};\nconst SHAPES = ${JSON.stringify(shapes)};\nconst NE_NAMES = ${JSON.stringify(names)};\nconst DECKS = ${JSON.stringify(deckData)};\n`;

/* ---------- climate (World Bank Climate Change Knowledge Portal) ---------- */

// The portal's codes for places whose deck code it doesn't know.
const CLIMATE_AS = { XKX: "KSV", "BQ-BO": "BES" };
const placeCodes = [...new Set(decks.flatMap((d) => d.tiles.map((t) => t.c)).filter((c) => c[0] !== "$"))];
const askCodes = [...new Set(placeCodes.map((c) => CLIMATE_AS[c] ?? c))].filter((c) => /^[A-Z]{3}$/.test(c));
const series = async (name, product) => {
  const j = JSON.parse(await cached(`cckp-${name}.json`, `${CCKP}/${product}/${askCodes.join(",")}?_format=json`));
  if (j.metadata?.status !== "success") throw new Error(`climate portal error for ${name}: ${JSON.stringify(j.metadata)}`);
  return j.data;
};
const era5 = await series("era5", ERA5), cru = await series("cru", CRU);
const months = (src, k) => {
  if (!src.tas?.[k] || !src.pr?.[k]) return null;
  const t = Object.keys(src.tas[k]).sort().map((m) => src.tas[k][m]), p = Object.keys(src.pr[k]).sort().map((m) => src.pr[k][m]);
  if (t.length !== 12 || p.length !== 12 || t.concat(p).some((v) => v == null)) return null;
  return [t.map((v) => Math.round(v * 10) / 10), p.map((v) => Math.round(v * 10) / 10)];
};
const climate = {};
for (const code of placeCodes) {
  const k = CLIMATE_AS[code] ?? code;
  const c = {}, s = months(cru, k), m = months(era5, k);
  if (s) c.cru = s;
  if (m) c.era5 = m;
  if (s || m) climate[code] = c;
}
const noClimate = placeCodes.filter((c) => !climate[c]);
if (noClimate.length) console.log("no climate data for", noClimate.join(" "));
const climateData = `const CLIMATE = ${JSON.stringify(climate)};\nconst CLIMATE_AS = ${JSON.stringify(CLIMATE_AS)};\n`;

/* ---------- page ---------- */

const page = fs.readFileSync(path.join(HERE, "template.html"), "utf8")
  .replace("/*MAPDATA*/", () => mapData)
  .replace("/*FACTS*/", () => facts)
  .replace("/*TRANSPORT*/", () => fs.readFileSync(path.join(HERE, "transport-geo.js"), "utf8"))
  .replace("/*CLIMATE*/", () => climateData);
fs.writeFileSync(OUT, page);
console.log(`wrote ${path.relative(ROOT, OUT)} (${Math.round(page.length / 1024)} KB, ${Object.keys(shapes).length} outlines, ${Object.keys(climate).length} places with climate)`);
