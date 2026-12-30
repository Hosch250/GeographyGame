// Builds the atlas's Altitude map: GeographyGame.Client/wwwroot/atlas/altitude/, the land coloured by height and
// shaded by its slopes, in the atlas's own Miller projection and transparent over the sea (a small overview and
// detail tiles), and
// GeographyGame/client/src/atlas/altitudePlaces.ts, each place's typical height (for the key, and places drawn as dots).
//
//   node tools/atlas-map/build-altitude.mjs             from cached tiles where there are any
//   node tools/atlas-map/build-altitude.mjs --refresh   download the tiles again
//
// Heights come from the Terrain Tiles on AWS Open Data (Mapzen/Tilezen, "terrarium" PNGs; at these zooms ETOPO1,
// GMTED2010 and SRTM, all public domain). The land mask is the atlas outlines themselves (public/atlas/outlines.json,
// so run build-data.mjs first when they change), so the picture lines up with the country shapes exactly.
// The height bands must match ALT_STOPS in client/src/atlas/altitude.ts.
import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";
import { fileURLToPath } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, "../..");
const CLIENT = path.join(ROOT, "GeographyGame/client");
const CACHE = path.join(HERE, ".cache/terrarium");
const REFRESH = process.argv.includes("--refresh");
const Z = 5; // source tiles: 8192 px round the equator, about 5 km a pixel
const SCALE = 3; // output pixels per map unit: 6000 px across the world

/* ---------- PNG ---------- */

/** An 8-bit RGB or RGBA PNG, non-interlaced, as { w, h, px (RGB rows), } */
function decodePng(buf) {
  let pos = 8, w = 0, h = 0, type = 0;
  const idat = [];
  while (pos < buf.length) {
    const len = buf.readUInt32BE(pos), kind = buf.toString("ascii", pos + 4, pos + 8), data = buf.subarray(pos + 8, pos + 8 + len);
    if (kind === "IHDR") {
      w = data.readUInt32BE(0); h = data.readUInt32BE(4); type = data[9];
      if (data[8] !== 8 || data[12] !== 0 || (type !== 2 && type !== 6)) throw new Error(`unsupported PNG (depth ${data[8]}, type ${type})`);
    } else if (kind === "IDAT") idat.push(data);
    else if (kind === "IEND") break;
    pos += 12 + len;
  }
  const bpp = type === 6 ? 4 : 3, stride = w * bpp, raw = zlib.inflateSync(Buffer.concat(idat)), out = Buffer.alloc(h * stride);
  for (let y = 0; y < h; y++) {
    const f = raw[y * (stride + 1)], src = y * (stride + 1) + 1, row = y * stride, prev = row - stride;
    for (let i = 0; i < stride; i++) {
      const a = i >= bpp ? out[row + i - bpp] : 0, b = y ? out[prev + i] : 0, c = y && i >= bpp ? out[prev + i - bpp] : 0;
      let v = raw[src + i];
      if (f === 1) v += a;
      else if (f === 2) v += b;
      else if (f === 3) v += (a + b) >> 1;
      else if (f === 4) { const p = a + b - c, pa = Math.abs(p - a), pb = Math.abs(p - b), pc = Math.abs(p - c); v += pa <= pb && pa <= pc ? a : pb <= pc ? b : c; }
      out[row + i] = v & 255;
    }
  }
  return { w, h, bpp, px: out };
}

const CRC = new Int32Array(256).map((_, n) => { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; return c; });
const crc32 = (b) => { let c = -1; for (const x of b) c = CRC[(c ^ x) & 255] ^ (c >>> 8); return (c ^ -1) >>> 0; };
function chunk(kind, data) {
  const head = Buffer.alloc(8);
  head.writeUInt32BE(data.length, 0); head.write(kind, 4, "ascii");
  const tail = Buffer.alloc(4);
  tail.writeUInt32BE(crc32(Buffer.concat([head.subarray(4), data])), 0);
  return Buffer.concat([head, data, tail]);
}
/** A palette PNG: idx one byte a pixel, palette [r, g, b] each, index 0 transparent. */
function encodePalettePng(w, h, idx, palette) {
  const raw = Buffer.alloc(h * (w + 1));
  for (let y = 0; y < h; y++) {
    raw[y * (w + 1)] = 1; // Sub: runs of one band compress to zeros
    for (let x = 0; x < w; x++) raw[y * (w + 1) + 1 + x] = (idx[y * w + x] - (x ? idx[y * w + x - 1] : 0)) & 255;
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(w, 0); ihdr.writeUInt32BE(h, 4); ihdr[8] = 8; ihdr[9] = 3;
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk("IHDR", ihdr),
    chunk("PLTE", Buffer.from(palette.flat())),
    chunk("tRNS", Buffer.from([0])),
    chunk("IDAT", zlib.deflateSync(raw, { level: 9, memLevel: 9 })),
    chunk("IEND", Buffer.alloc(0)),
  ]);
}

/* ---------- heights ---------- */

async function get(url) {
  for (let attempt = 1; ; attempt++) {
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(60000) });
      if (res.ok) return Buffer.from(await res.arrayBuffer());
      if (res.status === 404 || res.status === 403) return null;
      if (attempt >= 5) throw new Error(`${res.status} ${url}`);
    } catch (err) {
      if (attempt >= 5) throw err;
    }
    await new Promise((r) => setTimeout(r, 2000 * attempt));
  }
}

const tiles = new Map();
/** A source tile's heights in metres (Float32Array, 256 × 256), or null where there is no tile. */
async function tileHeights(x, y) {
  const key = `${x}/${y}`;
  if (tiles.has(key)) return tiles.get(key);
  const file = path.join(CACHE, `${Z}`, `${x}`, `${y}.png`);
  let buf = !REFRESH && fs.existsSync(file) ? fs.readFileSync(file) : null;
  if (!buf) {
    buf = await get(`https://s3.amazonaws.com/elevation-tiles-prod/terrarium/${Z}/${x}/${y}.png`);
    if (buf) { fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, buf); }
  }
  let out = null;
  if (buf) {
    const { w, h, bpp, px } = decodePng(buf);
    out = new Float32Array(w * h);
    for (let i = 0; i < w * h; i++) out[i] = px[i * bpp] * 256 + px[i * bpp + 1] + px[i * bpp + 2] / 256 - 32768;
  }
  tiles.set(key, out);
  return out;
}

/* ---------- the map ---------- */

const outlines = JSON.parse(fs.readFileSync(path.join(CLIENT, "public/atlas/outlines.json"), "utf8"));
const { W, H } = outlines;
const OW = Math.round(W * SCALE), OH = Math.round(H * SCALE);
const MY0 = (-1.25 * Math.log(Math.tan(Math.PI / 4 + (0.4 * 84 * Math.PI) / 180)) * W) / (2 * Math.PI);
const lonOf = (mx) => (mx / W) * 360 - 180;
const latOf = (my) => ((Math.atan(Math.exp((-(my + MY0) * 2 * Math.PI) / (1.25 * W))) - Math.PI / 4) / 0.4) * (180 / Math.PI);

// which place owns each pixel (0 = sea): every outline filled even-odd, in map order
const codes = Object.keys(outlines.shapes);
const owner = new Uint16Array(OW * OH);
codes.forEach((code, ci) => {
  const edges = [];
  for (const ring of outlines.shapes[code].d.split("z")) {
    let x = 0, y = 0, first = null, prev = null;
    for (const m of ring.matchAll(/([Ml])(-?[\d.]+)[ ,]?(-?[\d.]+)/g)) {
      if (m[1] === "M") { x = +m[2]; y = +m[3]; } else { x += +m[2]; y += +m[3]; }
      const pt = [x * SCALE, y * SCALE];
      if (prev) edges.push([prev, pt]);
      else first = pt;
      prev = pt;
    }
    if (prev && first) edges.push([prev, first]);
  }
  const ys = edges.flatMap(([a, b]) => [a[1], b[1]]);
  const y0 = Math.max(0, Math.floor(Math.min(...ys))), y1 = Math.min(OH - 1, Math.ceil(Math.max(...ys)));
  for (let py = y0; py <= y1; py++) {
    const sy = py + 0.5, xs = [];
    for (const [[ax, ay], [bx, by]] of edges) if ((ay <= sy) !== (by <= sy)) xs.push(ax + ((sy - ay) / (by - ay)) * (bx - ax));
    xs.sort((a, b) => a - b);
    for (let i = 0; i + 1 < xs.length; i += 2)
      for (let px = Math.ceil(xs[i] - 0.5); px < Math.ceil(xs[i + 1] - 0.5); px++) owner[py * OW + (((px % OW) + OW) % OW)] = ci + 1;
  }
});

// heights at each land pixel (bilinear in the source tile grid)
const N = 2 ** Z * 256;
const height = new Float32Array(OW * OH).fill(NaN);
async function sample(lon, lat) {
  const gx = ((lon + 180) / 360) * N - 0.5;
  const s = Math.sin((Math.max(-85, Math.min(85, lat)) * Math.PI) / 180);
  const gy = (0.5 - Math.log((1 + s) / (1 - s)) / (4 * Math.PI)) * N - 0.5;
  const x0 = Math.floor(gx), y0 = Math.floor(gy), fx = gx - x0, fy = gy - y0;
  const at = async (x, y) => {
    x = ((x % N) + N) % N; y = Math.max(0, Math.min(N - 1, y));
    const t = await tileHeights(x >> 8, y >> 8);
    return t ? t[(y & 255) * 256 + (x & 255)] : 0;
  };
  const [a, b, c, d] = await Promise.all([at(x0, y0), at(x0 + 1, y0), at(x0, y0 + 1), at(x0 + 1, y0 + 1)]);
  return a * (1 - fx) * (1 - fy) + b * fx * (1 - fy) + c * (1 - fx) * fy + d * fx * fy;
}
// the slope shading needs heights a pixel round the land too
const need = new Uint8Array(OW * OH);
for (let y = 0; y < OH; y++) for (let x = 0; x < OW; x++) {
  if (!owner[y * OW + x]) continue;
  for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
    const yy = y + dy, xx = (x + dx + OW) % OW;
    if (yy >= 0 && yy < OH) need[yy * OW + xx] = 1;
  }
}
for (let y = 0; y < OH; y++) {
  const lat = latOf((y + 0.5) / SCALE);
  for (let x = 0; x < OW; x++) if (need[y * OW + x]) height[y * OW + x] = await sample(lonOf((x + 0.5) / SCALE), lat);
  if (y % 500 === 0) console.log(`  row ${y} / ${OH}, ${tiles.size} tiles`);
}

/* ---------- colours ---------- */

// height bands (lower bound in metres) and their colours: keep in step with ALT_STOPS in client/src/atlas/altitude.ts
const STOPS = [
  [0, "#4f8a55"], [200, "#7fa860"], [500, "#b8b86e"], [1000, "#cfa765"], [1500, "#b9844f"],
  [2000, "#9a6a47"], [3000, "#7d5a4c"], [4000, "#8c7b72"], [5000, "#b9aea6"], [6000, "#ecebe8"],
];
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const colourAt = (e) => {
  if (e <= STOPS[0][0]) return hex(STOPS[0][1]);
  for (let i = 1; i < STOPS.length; i++) {
    if (e > STOPS[i][0]) continue;
    const [a, ca] = STOPS[i - 1], [b, cb] = STOPS[i], t = (e - a) / (b - a);
    return hex(ca).map((v, j) => v + (hex(cb)[j] - v) * t);
  }
  return hex(STOPS.at(-1)[1]);
};
// bands: finer low down, where most land is
const BANDS = [0, 50, 100, 200, 300, 400, 500, 650, 800, 1000, 1200, 1400, 1700, 2000, 2400, 2800, 3200, 3700, 4200, 4800, 5500, 6500];
const SHADES = [0.58, 0.72, 0.84, 0.94, 1.02, 1.1, 1.18];
const palette = [[0, 0, 0]];
for (let b = 0; b < BANDS.length; b++) {
  const mid = b + 1 < BANDS.length ? (BANDS[b] + BANDS[b + 1]) / 2 : BANDS[b];
  const c = colourAt(mid);
  for (const s of SHADES) palette.push(c.map((v) => Math.max(0, Math.min(255, Math.round(v * s)))));
}

const idx = new Uint8Array(OW * OH);
const unit = (2 * Math.PI * 6371000) / OW; // metres a pixel east–west at the equator
const EXAGGERATE = 12;
// light from the north-west, 45° up
const L = [-Math.SQRT1_2 * Math.SQRT1_2, -Math.SQRT1_2 * Math.SQRT1_2, Math.SQRT1_2];
const placeHeights = codes.map(() => []);
for (let y = 0; y < OH; y++) {
  const lat = latOf((y + 0.5) / SCALE), cos = Math.cos((lat * Math.PI) / 180);
  // a pixel's ground size: east–west shrinks with latitude, north–south from the projection's stretch
  const ex = unit * cos, ny = Math.abs(latOf((y + 1) / SCALE) - latOf(y / SCALE)) * 111195;
  for (let x = 0; x < OW; x++) {
    const i = y * OW + x, o = owner[i];
    if (!o) continue;
    const e = Math.max(0, height[i]);
    placeHeights[o - 1].push(e);
    const h = (xx, yy) => { const v = height[Math.max(0, Math.min(OH - 1, yy)) * OW + ((xx + OW) % OW)]; return Number.isNaN(v) ? height[i] : Math.max(0, v); };
    const dzdx = ((h(x + 1, y) - h(x - 1, y)) / (2 * ex)) * EXAGGERATE, dzdy = ((h(x, y + 1) - h(x, y - 1)) / (2 * ny)) * EXAGGERATE;
    const n = [-dzdx, -dzdy, 1], len = Math.hypot(...n);
    const lit = (n[0] * L[0] + n[1] * L[1] + n[2] * L[2]) / len; // 0..1, flat ground ≈ .71
    const shade = Math.max(0, Math.min(SHADES.length - 1, Math.round(((lit - 0.71) / 0.29) * 3 + 4)));
    let band = 0;
    while (band + 1 < BANDS.length && e >= BANDS[band + 1]) band++;
    idx[i] = 1 + band * SHADES.length + shade;
  }
}

// Written in pieces the browser can draw quickly: one small picture of the whole world for a zoomed-out map, and
// the full detail in tiles (none for open sea), which the map shows only when zoomed in, where few are on screen.
const DIR = path.join(CLIENT, "public/atlas/altitude");
fs.rmSync(DIR, { recursive: true, force: true });
fs.mkdirSync(DIR, { recursive: true });
let bytes = 0;
const write = (name, w, h, data) => { const png = encodePalettePng(w, h, data, palette); fs.writeFileSync(path.join(DIR, name), png); bytes += png.length; };

// the overview: each LO × LO block averaged, then matched to the nearest palette colour (sea where most of it is sea)
const LO = 4, LW = Math.ceil(OW / LO), LH = Math.ceil(OH / LO), lo = new Uint8Array(LW * LH);
for (let by = 0; by < LH; by++) for (let bx = 0; bx < LW; bx++) {
  let n = 0, land = 0;
  const sum = [0, 0, 0];
  for (let y = by * LO; y < Math.min(OH, by * LO + LO); y++) for (let x = bx * LO; x < Math.min(OW, bx * LO + LO); x++) {
    n++;
    const c = idx[y * OW + x];
    if (!c) continue;
    land++;
    for (let j = 0; j < 3; j++) sum[j] += palette[c][j];
  }
  if (land * 2 < n) continue;
  let best = 1, bd = Infinity;
  for (let k = 1; k < palette.length; k++) {
    const d = (palette[k][0] - sum[0] / land) ** 2 + (palette[k][1] - sum[1] / land) ** 2 + (palette[k][2] - sum[2] / land) ** 2;
    if (d < bd) { bd = d; best = k; }
  }
  lo[by * LW + bx] = best;
}
write("lo.png", LW, LH, lo);

// the detail, in TILE-pixel squares
const TILE = 750, tileList = [];
for (let ty = 0; ty * TILE < OH; ty++) for (let tx = 0; tx * TILE < OW; tx++) {
  const w = Math.min(TILE, OW - tx * TILE), h = Math.min(TILE, OH - ty * TILE), data = new Uint8Array(w * h);
  let any = false;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const c = idx[(ty * TILE + y) * OW + tx * TILE + x]; data[y * w + x] = c; any ||= c > 0; }
  if (!any) continue;
  const name = `${tx}-${ty}.png`;
  write(name, w, h, data);
  // in map units
  tileList.push([name, (tx * TILE) / SCALE, (ty * TILE) / SCALE, w / SCALE, h / SCALE]);
}

// each place's typical height: the median of its pixels, or the source at its middle when it has none
const places = {};
for (let ci = 0; ci < codes.length; ci++) {
  const hs = placeHeights[ci].sort((a, b) => a - b);
  let v = hs.length ? hs[hs.length >> 1] : null;
  if (v == null) {
    const b = outlines.shapes[codes[ci]].box;
    v = Math.max(0, await sample(lonOf((b[0] + b[2]) / 2), latOf((b[1] + b[3]) / 2)));
  }
  places[codes[ci]] = Math.round(v);
}
fs.writeFileSync(
  path.join(CLIENT, "src/atlas/altitudePlaces.ts"),
  `// Generated by tools/atlas-map/build-altitude.mjs: do not edit.\n/** Each place's typical height in metres: the median over its land. */\nexport const PLACE_HEIGHTS: Record<string, number> = ${JSON.stringify(places)};\n\n/** The detail tiles in public/atlas/altitude/: file, then x, y, width and height in map units. */\nexport const ALT_TILES: [string, number, number, number, number][] = ${JSON.stringify(tileList)};\n`,
);
console.log(`altitude: ${LW} × ${LH} overview and ${tileList.length} detail tiles of ${OW} × ${OH}, ${(bytes / 1024 / 1024).toFixed(2)} MB, from ${[...tiles.values()].filter(Boolean).length} source tiles`);
