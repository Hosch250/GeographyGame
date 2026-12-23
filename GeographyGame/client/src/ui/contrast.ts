/** WCAG 2 contrast for "#rgb" and "#rrggbb" colours, and a way to darken one until text on it can be read. */

function channels(hex: string): [number, number, number] | null {
  const m = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(hex.trim());
  if (!m) return null;
  const h = m[1].length === 3 ? [...m[1]].map((c) => c + c).join("") : m[1];
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)) as [number, number, number];
}

function luminance([r, g, b]: [number, number, number]) {
  const lin = (c: number) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
}

/** The contrast ratio of two colours, 1 to 21; 1 when either can't be read. */
export function contrast(a: string, b: string): number {
  const ca = channels(a);
  const cb = channels(b);
  if (!ca || !cb) return 1;
  const [hi, lo] = [luminance(ca), luminance(cb)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

const hex = (c: [number, number, number]) => `#${c.map((v) => Math.round(v).toString(16).padStart(2, "0")).join("")}`;

/** White and the cream paper: the light text that sits on bands, tabs and buttons. */
const LIGHT = ["#ffffff", "#fbf6ea"];

/**
 * `color`, darkened toward black only as far as it takes for white and the cream paper to read on it at 4.5:1 (WCAG
 * AA for small text), so a region's or stage's colour still looks like itself. A colour that already passes, or one
 * that isn't a hex colour, comes back unchanged.
 */
export function textSafe(color: string): string;
export function textSafe(color: string | undefined): string | undefined;
export function textSafe(color: string | undefined) {
  const c = color && channels(color);
  if (!c) return color;
  const passes = (x: string) => LIGHT.every((light) => contrast(x, light) >= 4.5);
  if (passes(color!)) return color;
  for (let k = 0.97; k > 0; k -= 0.03) {
    const darker = hex([c[0] * k, c[1] * k, c[2] * k]);
    if (passes(darker)) return darker;
  }
  return "#000000";
}
