/** Map-unit geometry for the atlas: Miller projection, paths and arcs. Keep the projection in step with tools/atlas-map/build-data.mjs. */

export type Pt = [number, number];
export type Box = [x0: number, y0: number, x1: number, y1: number];

/** World width in map units (360°), as in outlines.json. */
export const W = 2000;
const MY0 = (-1.25 * Math.log(Math.tan(Math.PI / 4 + (0.4 * 84 * Math.PI) / 180)) * W) / (2 * Math.PI);

/** Longitude/latitude to map units (the outlines' origin is 180°W, 84°N). */
export const projLL = ([lon, lat]: Pt): Pt => [
  ((lon + 180) / 360) * W,
  (-1.25 * Math.log(Math.tan(Math.PI / 4 + (0.4 * lat * Math.PI) / 180)) * W) / (2 * Math.PI) - MY0,
];

/** Moves each point by whole world widths so it sits nearest `ref` (for things that cross the date line). */
export const unwrapAround = (pts: Pt[], ref: number): Pt[] => pts.map(([x, y]) => [x + Math.round((ref - x) / W) * W, y]);

export const centroid = (p: Pt[]): Pt => [p.reduce((s, q) => s + q[0], 0) / p.length, p.reduce((s, q) => s + q[1], 0) / p.length];

export const boxOf = (pts: Pt[], pad = 0): Box => [
  Math.min(...pts.map((p) => p[0])) - pad,
  Math.min(...pts.map((p) => p[1])) - pad,
  Math.max(...pts.map((p) => p[0])) + pad,
  Math.max(...pts.map((p) => p[1])) + pad,
];

const f1 = (v: number) => Math.round(v * 10) / 10;

/** Catmull-Rom through the points, as cubic Béziers. */
export function smoothPath(p: Pt[], closed: boolean): string {
  const n = p.length;
  const at = (i: number) => (closed ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]);
  let s = `M${f1(p[0][0])} ${f1(p[0][1])}`;
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const p0 = at(i - 1), p1 = at(i), p2 = at(i + 1), p3 = at(i + 2);
    s += `C${f1(p1[0] + (p2[0] - p0[0]) / 6)} ${f1(p1[1] + (p2[1] - p0[1]) / 6)} ${f1(p2[0] - (p3[0] - p1[0]) / 6)} ${f1(p2[1] - (p3[1] - p1[1]) / 6)} ${f1(p2[0])} ${f1(p2[1])}`;
  }
  return s + (closed ? "Z" : "");
}

/** A gentle curve between two points, taking the short way round the world. */
export function arcPath([x1, y1]: Pt, [x2, y2]: Pt): string {
  x2 += Math.round((x1 - x2) / W) * W;
  const mx = (x1 + x2) / 2, my = (y1 + y2) / 2, dx = x2 - x1, dy = y2 - y1;
  const bend = 0.18;
  return `M${f1(x1)} ${f1(y1)}Q${f1(mx - dy * bend)} ${f1(my + dx * bend)} ${f1(x2)} ${f1(y2)}`;
}

/** Bounding box of each ring of a relative-move path ("M x y l dx dy … z"), as written by the build script. */
export function ringBoxes(d: string): { x0: number; y0: number; x1: number; y1: number; a: number }[] {
  return d
    .split("z")
    .filter(Boolean)
    .map((r) => {
      let x = 0, y = 0, x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
      for (const m of r.matchAll(/([Ml])(-?[\d.]+)[ ,]?(-?[\d.]+)/g)) {
        if (m[1] === "M") { x = +m[2]; y = +m[3]; } else { x += +m[2]; y += +m[3]; }
        x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y);
      }
      return { x0, y0, x1, y1, a: (x1 - x0) * (y1 - y0) };
    });
}
