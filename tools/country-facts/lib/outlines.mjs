import { getText } from "./http.mjs";

const NE = "https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/";
// Countries as the US government sees them: disputed territories follow the US view.
export const COUNTRIES_SOURCE = { file: "ne_10m_admin_0_countries_usa", label: "Natural Earth, Admin 0 Countries 1:10m, US point of view (public domain)" };
// Map units split overseas territories (Guadeloupe, French Guiana…) from the country that governs them.
export const UNITS_SOURCE = { file: "ne_10m_admin_0_map_units", label: "Natural Earth, Admin 0 Map Units 1:10m (public domain)" };
export const NATURAL_EARTH_URL = "https://www.naturalearthdata.com/downloads/10m-cultural-vectors/";

const SIZE = 100;
const PAD = 4;
const TOLERANCE = 0.35; // simplification tolerance, in viewBox units
const MIN_RING_AREA = 0.25; // rings smaller than this (in viewBox units²) are dropped, unless nothing else is left

async function loadIndex(source) {
  const geojson = JSON.parse(await getText(NE + source.file + ".geojson"));
  const index = new Map();
  for (const feature of geojson.features) {
    const p = feature.properties;
    // Exact codes first, so a country never loses its own code to a neighbour's alternate one.
    for (const key of [p.ISO_A3, p.GU_A3, p.ADM0_A3, p.ISO_A3_EH]) {
      if (key && key !== "-99" && !index.has(key)) index.set(key, feature);
    }
  }
  return index;
}

/**
 * Builds a 100×100 SVG path for each country code.
 * `overrides[code]` may name another code, the map-units file ({ units: true }) and a longitude window
 * ({ lonMin, lonMax }) to pick one island out of a group.
 */
export async function buildOutlines(codes, overrides) {
  const countries = await loadIndex(COUNTRIES_SOURCE);
  const units = await loadIndex(UNITS_SOURCE);
  const result = {};
  for (const code of codes) {
    const o = overrides[code] ?? {};
    const index = o.units ? units : countries;
    const feature = index.get(o.code ?? code) ?? (o.units ? null : units.get(code));
    if (!feature) {
      result[code] = null;
      continue;
    }
    let polygons = feature.geometry.type === "Polygon" ? [feature.geometry.coordinates] : feature.geometry.coordinates;
    if (o.lonMin != null || o.lonMax != null) {
      polygons = polygons.filter((poly) => {
        const lon = poly[0].reduce((s, [x]) => s + x, 0) / poly[0].length;
        return lon >= (o.lonMin ?? -180) && lon <= (o.lonMax ?? 180);
      });
    }
    result[code] = {
      path: toPath(polygons),
      source: index === units || !countries.has(o.code ?? code) ? UNITS_SOURCE : COUNTRIES_SOURCE,
    };
  }
  return result;
}

function toPath(allPolygons) {
  // Countries that cross the antimeridian (Fiji, Kiribati, Russia, the US) are drawn in 0–360° longitude instead.
  const lons = allPolygons.flatMap((poly) => poly[0].map(([x]) => x));
  const wraps = Math.max(...lons) - Math.min(...lons) > 180 && lons.some((x) => x > 150) && lons.some((x) => x < -150);
  const lonOf = (x) => (wraps && x < 0 ? x + 360 : x);
  const polygons = mainGroup(allPolygons, lonOf);

  const all = polygons.flatMap((poly) => poly[0]);
  const meanLat = all.reduce((s, [, y]) => s + y, 0) / all.length;
  const k = Math.cos((meanLat * Math.PI) / 180);
  const project = ([x, y]) => [lonOf(x) * k, -y];

  const rings = polygons.flatMap((poly) => poly.map((ring) => ring.map(project)));
  const xs = rings.flat().map((p) => p[0]);
  const ys = rings.flat().map((p) => p[1]);
  const minX = Math.min(...xs), minY = Math.min(...ys);
  const w = Math.max(...xs) - minX, h = Math.max(...ys) - minY;
  const scale = (SIZE - PAD * 2) / Math.max(w, h);
  const ox = (SIZE - w * scale) / 2, oy = (SIZE - h * scale) / 2;
  const fit = rings.map((ring) => ring.map(([x, y]) => [(x - minX) * scale + ox, (y - minY) * scale + oy]));

  let kept = fit.map((ring) => simplify(ring, TOLERANCE)).filter((ring) => ring.length >= 3 && Math.abs(area(ring)) >= MIN_RING_AREA);
  if (!kept.length) kept = fit.sort((a, b) => Math.abs(area(b)) - Math.abs(area(a))).slice(0, 3).map((r) => simplify(r, TOLERANCE / 4));
  return kept.map((ring) => "M" + ring.map(([x, y]) => `${round(x)} ${round(y)}`).join("L") + "Z").join("");
}

/**
 * The polygons near the largest one, so far-off islands (Norway's Bouvet Island, South Africa's Prince Edward
 * Islands, Ecuador's Galápagos) don't shrink the country to a dot. Starting from the largest polygon, it keeps adding
 * any polygon within a quarter of the group's size (at least 1.5°) until nothing else is close enough, so chains such
 * as the Maldives or Alaska's link to the lower 48 stay whole.
 */
function mainGroup(polygons, lonOf) {
  const boxes = polygons.map((poly) => {
    const xs = poly[0].map(([x]) => lonOf(x));
    const ys = poly[0].map(([, y]) => y);
    return { poly, minX: Math.min(...xs), maxX: Math.max(...xs), minY: Math.min(...ys), maxY: Math.max(...ys), area: Math.abs(area(poly[0])) };
  });
  boxes.sort((a, b) => b.area - a.area);
  const group = { ...boxes[0] };
  const kept = [boxes[0]];
  let rest = boxes.slice(1);
  for (let changed = true; changed; ) {
    changed = false;
    const reach = Math.max(1.5, Math.hypot(group.maxX - group.minX, group.maxY - group.minY) / 4);
    rest = rest.filter((b) => {
      const gapX = Math.max(0, b.minX - group.maxX, group.minX - b.maxX);
      const gapY = Math.max(0, b.minY - group.maxY, group.minY - b.maxY);
      if (Math.hypot(gapX, gapY) > reach) return true;
      kept.push(b);
      group.minX = Math.min(group.minX, b.minX); group.maxX = Math.max(group.maxX, b.maxX);
      group.minY = Math.min(group.minY, b.minY); group.maxY = Math.max(group.maxY, b.maxY);
      changed = true;
      return false;
    });
  }
  return kept.map((b) => b.poly);
}

const round = (n) => Math.round(n * 10) / 10;

function area(ring) {
  let a = 0;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) a += (ring[j][0] + ring[i][0]) * (ring[j][1] - ring[i][1]);
  return a / 2;
}

/** Douglas–Peucker simplification of a closed ring. */
function simplify(points, tolerance) {
  if (points.length < 4) return points;
  const keep = new Uint8Array(points.length);
  keep[0] = keep[points.length - 1] = 1;
  const stack = [[0, points.length - 1]];
  while (stack.length) {
    const [first, last] = stack.pop();
    let maxDist = 0, index = 0;
    for (let i = first + 1; i < last; i++) {
      const d = segmentDistance(points[i], points[first], points[last]);
      if (d > maxDist) { maxDist = d; index = i; }
    }
    if (maxDist > tolerance) {
      keep[index] = 1;
      stack.push([first, index], [index, last]);
    }
  }
  const out = points.filter((_, i) => keep[i]);
  // Drop consecutive points that round to the same output coordinates.
  return out.filter((p, i) => i === 0 || round(p[0]) !== round(out[i - 1][0]) || round(p[1]) !== round(out[i - 1][1]));
}

function segmentDistance([px, py], [ax, ay], [bx, by]) {
  const dx = bx - ax, dy = by - ay;
  const len = dx * dx + dy * dy;
  const t = len ? Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / len)) : 0;
  return Math.hypot(px - (ax + t * dx), py - (ay + t * dy));
}
