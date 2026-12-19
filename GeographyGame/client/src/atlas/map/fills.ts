import type { CSSProperties } from "react";
import { altColor, placeHeight } from "../altitude";
import { HOLIDAY_OFF, HOLIDAY_ON, holidaysIn, isFlatMode, NO_DATA, rainColor, tempColor, yearRain, ZONES } from "../climate";
import type { Atlas } from "../data";
import type { FillMode } from "../MapView";
import { patternMarkup, themeOf } from "../themes";

/** How a place is filled: off (in no deck shown), a landscape pattern, or a flat colour for the climate modes. */
export type Fill = { cls: "" | "off" | "none"; pat: string; base: string; themes: string[]; ink: "theme" | "white" };

function flatColor(p: Atlas["places"][string], mode: FillMode, month: number): string {
  // shapes show the height image through (see atlas.css); this colours the dots
  if (mode === "alt") return altColor(placeHeight(p.code) ?? 0);
  const cl = p.climate;
  if (mode === "holiday") return holidaysIn(p.holidays, month).length ? HOLIDAY_ON : HOLIDAY_OFF;
  if (!cl) return NO_DATA;
  if (mode === "temp") return tempColor(cl.t[month]);
  if (mode === "rain") return rainColor(yearRain(cl));
  return ZONES[cl.z]?.color ?? NO_DATA;
}

export function fillFor(atlas: Atlas, c: string, deckId: string | null, mode: FillMode, month = 0): Fill {
  const p = atlas.places[c];
  const themes = p?.themes ?? ["temperate"];
  const inDeck = deckId ? p?.decks.find((x) => x.d.id === deckId) : p?.decks[0];
  if (!inDeck) return { cls: deckId ? "off" : "none", pat: "", base: "", themes, ink: "theme" };
  if (isFlatMode(mode)) return { cls: "", pat: "", base: flatColor(p, mode, month), themes, ink: "theme" };
  const base = mode === "region" ? (inDeck.d.subregions[inDeck.sub]?.color ?? "#8fa3bd") : themeOf(themes[0]).base;
  return { cls: "", pat: `${themes.slice(0, 3).join("-")}-${base.slice(1)}`, base, themes, ink: mode === "region" ? "white" : "theme" };
}

export const fillStyle = (f: Fill, uid: string) =>
  ({ "--f": f.pat ? `url(#${uid}p-${f.pat})` : f.base || "#20314a", "--b": f.base || "#20314a" }) as CSSProperties;

/** The SVG patterns the fills use: one per theme mix and base colour in use, plus the sea's waves. */
export function patternDefs(atlas: Atlas, deckId: string | null, mode: FillMode, uid: string): string {
  const seen = new Map<string, string>();
  for (const c of Object.keys(atlas.places)) {
    const f = fillFor(atlas, c, deckId, mode);
    if (!f.pat || seen.has(f.pat)) continue;
    seen.set(f.pat, patternMarkup(`${uid}p-${f.pat}`, f.themes, f.base, (t) => (f.ink === "white" ? "rgba(255,255,255,.38)" : themeOf(t).ink)));
  }
  const wave = (id: string, bg: string, ink: string, w: number) =>
    `<pattern id="${uid}${id}" class="pat" patternUnits="userSpaceOnUse" width="16" height="16"><rect width="16" height="16" fill="${bg}"/><path d="M1 5q2-2 4 0t4 0M9 13q2-2 4 0t4 0" stroke="${ink}" fill="none" stroke-width="${w}" stroke-linecap="round"/></pattern>`;
  return [...seen.values()].join("") + wave("p-water", "rgba(95,160,230,.10)", "rgba(140,190,240,.38)", 1.1) + wave("p-water-on", "rgba(95,160,230,.28)", "rgba(190,225,255,.9)", 1.2);
}
