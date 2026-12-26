import type { CSSProperties } from "react";
import { altColor, placeHeight } from "../altitude";
import { isFlatMode, monthRainColor, NO_DATA, tempColor, ZONES } from "../climate";
import { HOLIDAY_OFF, holidaysIn } from "../holidays/catalog";
import type { Atlas } from "../data";
import type { FillMode } from "../MapView";
import { patternMarkup, themeOf } from "../themes";

/**
 * How a place is filled: off (in no deck shown), a landscape pattern, or a flat colour for the climate modes. In the
 * holiday mode a place with more than one holiday in the month is striped in their colours.
 */
export type Fill = { cls: "" | "off" | "none"; pat: string; base: string; themes: string[]; ink: "theme" | "white"; stripes?: string[] };

function flatColor(p: Atlas["places"][string], mode: FillMode, month: number): string {
  // shapes show the height image through (see atlas.css); this colours the dots
  if (mode === "alt") return altColor(placeHeight(p.code) ?? 0);
  const cl = p.climate;
  if (!cl) return NO_DATA;
  if (mode === "temp") return tempColor(cl.t[month]);
  if (mode === "rain") return monthRainColor(cl.r[month]);
  return ZONES[cl.z]?.color ?? NO_DATA;
}

export function fillFor(atlas: Atlas, c: string, deckId: string | null, mode: FillMode, month = 0): Fill {
  const p = atlas.places[c];
  const themes = p?.themes ?? ["temperate"];
  const inDeck = deckId ? p?.decks.find((x) => x.d.id === deckId) : p?.decks[0];
  if (!inDeck) return { cls: deckId ? "off" : "none", pat: "", base: "", themes, ink: "theme" };
  if (mode === "holiday") {
    const hs = holidaysIn(p.holidays, month);
    if (hs.length < 2) return { cls: "", pat: "", base: hs[0]?.color ?? HOLIDAY_OFF, themes, ink: "theme" };
    return { cls: "", pat: `h-${hs.map((h) => h.k).join("-")}`, base: hs[0].color, themes, ink: "theme", stripes: hs.map((h) => h.color) };
  }
  if (isFlatMode(mode)) return { cls: "", pat: "", base: flatColor(p, mode, month), themes, ink: "theme" };
  const base = mode === "region" ? (inDeck.d.subregions[inDeck.sub]?.color ?? "#8fa3bd") : themeOf(themes[0]).base;
  return { cls: "", pat: `${themes.slice(0, 3).join("-")}-${base.slice(1)}`, base, themes, ink: mode === "region" ? "white" : "theme" };
}

export const fillStyle = (f: Fill, uid: string) =>
  ({ "--f": f.pat ? `url(#${uid}p-${f.pat})` : f.base || "#20314a", "--b": f.base || "#20314a" }) as CSSProperties;

/** Diagonal stripes, one band per colour (the camera sets patternTransform to scale them, so no rotation there). */
function stripeMarkup(id: string, colors: string[]): string {
  const b = 6, w = b * colors.length;
  const band = (x: number, c: string) => `<polygon points="${x},0 ${x + b},0 ${x + b - w},${w} ${x - w},${w}" fill="${c}"/>`;
  const body = colors.map((c, i) => band(i * b, c) + band(i * b + w, c)).join("");
  return `<pattern id="${id}" class="pat" patternUnits="userSpaceOnUse" width="${w}" height="${w}">${body}</pattern>`;
}

/** The SVG patterns the fills use: one per theme mix and base colour in use (or holiday mix), plus the sea's waves. */
export function patternDefs(atlas: Atlas, deckId: string | null, mode: FillMode, uid: string, month = 0): string {
  const seen = new Map<string, string>();
  for (const c of Object.keys(atlas.places)) {
    const f = fillFor(atlas, c, deckId, mode, month);
    if (!f.pat || seen.has(f.pat)) continue;
    if (f.stripes) {
      seen.set(f.pat, stripeMarkup(`${uid}p-${f.pat}`, f.stripes));
      continue;
    }
    seen.set(f.pat, patternMarkup(`${uid}p-${f.pat}`, f.themes, f.base, (t) => (f.ink === "white" ? "rgba(255,255,255,.38)" : themeOf(t).ink)));
  }
  // the sea's colours come from atlas.css (--wave-*), so they follow the theme
  const wave = (id: string, bg: string, ink: string, w: number) =>
    `<pattern id="${uid}${id}" class="pat" patternUnits="userSpaceOnUse" width="16" height="16"><rect width="16" height="16" style="fill: var(${bg})"/><path d="M1 5q2-2 4 0t4 0M9 13q2-2 4 0t4 0" style="stroke: var(${ink})" fill="none" stroke-width="${w}" stroke-linecap="round"/></pattern>`;
  return [...seen.values()].join("") + wave("p-water", "--wave-bg", "--wave-ink", 1.1) + wave("p-water-on", "--wave-on-bg", "--wave-on-ink", 1.2);
}
