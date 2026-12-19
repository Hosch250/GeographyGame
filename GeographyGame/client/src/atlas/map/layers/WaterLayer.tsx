import { memo } from "react";
import type { Atlas } from "../../data";

export const WaterLayer = memo(function WaterLayer({ atlas, deckId }: { atlas: Atlas; deckId: string | null }) {
  // at rest only the shown deck's seas (oceans first so the smaller seas sit on top); the All view keeps the water clear
  const ls = deckId ? atlas.links.filter((l) => l.d.id === deckId && l.g.kind === "water" && l.g.d) : [];
  ls.sort((a, b) => Number(/Ocean/.test(b.d.tile[b.c].n)) - Number(/Ocean/.test(a.d.tile[a.c].n)));
  return (
    <g className="water">
      {ls.map((l) => (
        <path key={l.key} data-td={l.d.id} data-tc={l.c} d={l.g.d} />
      ))}
    </g>
  );
});
