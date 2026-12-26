import type { Atlas } from "../data";
import type { FillMode, RoutePath } from "../MapView";
import type { Target } from "../target";
import { holidaysIn } from "../holidays/catalog";
import type { related } from "./related";

export type Related = ReturnType<typeof related>;
type Place = Atlas["places"][string];

export const isLink = (c: string) => c.startsWith("$");

/** How the key names a deck's subregion when it is hovered: the same name can turn up in more than one deck. */
export const subregionKey = (deckId: string, sub: string) => `${deckId}:${sub}`;

/** Whether a place carries the theme hovered in the key: a climate zone, a holiday this month, a deck subregion, or a theme. */
function themeLit(p: Place, themeHi: string, mode: FillMode, month: number) {
  if (mode === "region") return p.decks.some((x) => subregionKey(x.d.id, x.sub) === themeHi);
  if (mode === "zone") return p.climate?.z === themeHi;
  if (mode === "holiday") return holidaysIn(p.holidays, month).some((h) => h.k === themeHi);
  return p.themes.includes(themeHi);
}

/** Whether a place is on the map being shown: in the deck, or in any deck when no deck is chosen. */
const inView = (p: Place, deckId: string | null) => (deckId ? p.decks.some((x) => x.d.id === deckId) : p.decks.length > 0);

type PlaceArgs = {
  deckId: string | null;
  mode: FillMode;
  month: number;
  themeHi: string | null;
  /** The found route's stops and the places to ring in gold. */
  routeAndRings: Set<string>;
  neighbours: Iterable<string>;
  focus: string | null;
  /** The tile in the viewer's hand: lit over a ring or a neighbour, under the focus. */
  held?: string | null;
};

/**
 * The places to draw over the dimmed map, each with its highlight class, in drawing order. A place keeps the first
 * class it gets, except that the held tile beats the rest and the focus always wins.
 */
export function highlightedPlaces(atlas: Atlas, { deckId, mode, month, themeHi, routeAndRings, neighbours, focus, held }: PlaceArgs) {
  const places = new Map<string, string>();
  const add = (c: string, cls: string) => {
    if (!atlas.places[c]) return;
    if (!places.has(c) || cls === "focus" || cls === "held") places.set(c, cls);
  };
  if (held && held !== focus) add(held, "held");
  if (themeHi) {
    for (const p of Object.values(atlas.places)) {
      if (themeLit(p, themeHi, mode, month) && inView(p, deckId)) add(p.code, "theme-hi");
    }
  }
  for (const c of routeAndRings) add(c, "rt");
  for (const c of neighbours) add(c, "nb");
  if (focus) add(focus, "focus");
  return places;
}

/**
 * The transport to light: links related to the focus and links on the found route, keyed deck id + link code. `named`
 * lists the links that get a name tag: the focused link and the route's links.
 */
export function litLinks(rel: Related, focus: Target | null, routeOn: RoutePath | null) {
  const routeLinks = routeOn ? routeOn.path.filter(isLink) : [];
  const on = new Set(rel.links.map((l) => l.d + l.c));
  for (const c of routeLinks) on.add(routeOn!.deck + c);
  const named: [string, string][] = [];
  if (focus?.t === "link") named.push([focus.d, focus.c]);
  for (const c of routeLinks) named.push([routeOn!.deck, c]);
  return { on, named };
}
