import { memo } from "react";
import type { Atlas } from "../../data";
import { TLine } from "./TLine";

export const LinesLayer = memo(function LinesLayer({ atlas, deckId }: { atlas: Atlas; deckId: string | null }) {
  // rivers, roads and railways: the shown deck's, or every deck's in the All view
  const ls = atlas.links.filter((l) => (!deckId || l.d.id === deckId) && ["river", "road", "rail"].includes(l.g.kind) && l.g.d);
  return (
    <g className="tlines">
      {ls.map((l) => (
        <g key={l.key} data-td={l.d.id} data-tc={l.c}>
          <TLine d={l.g.d!} kind={l.g.kind} />
          <path className="tlhit" d={l.g.d} />
        </g>
      ))}
    </g>
  );
});
