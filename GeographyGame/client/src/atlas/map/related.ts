import type { Atlas } from "../data";
import type { Pt } from "../geo";
import type { Target } from "../target";

const isLink = (c: string) => c.startsWith("$");

export type Rel = { places: Set<string>; links: { d: string; c: string; from?: string }[]; arcs: [Pt, Pt][] };

/** What the focus relates to: the places and links next to it, and the arcs to its neighbours. */
export function related(atlas: Atlas, f: Target | null, deckId: string | null): Rel {
  const out: Rel = { places: new Set(), links: [], arcs: [] };
  if (!f) return out;
  if (f.t === "link") {
    const d = atlas.deckById[f.d];
    for (const c of d?.adj[f.c] ?? []) if (!isLink(c)) out.places.add(c);
    out.links.push({ d: f.d, c: f.c });
    return out;
  }
  for (const x of atlas.places[f.c]?.decks ?? []) {
    if (deckId && x.d.id !== deckId) continue;
    const from = x.d.pts[f.c];
    if (!from) continue;
    for (const c of x.d.adj[f.c]) {
      if (isLink(c)) out.links.push({ d: x.d.id, c, from: f.c });
      else {
        out.places.add(c);
        if (x.d.pts[c]) out.arcs.push([from, x.d.pts[c]]);
      }
    }
  }
  return out;
}
