import type { CSSProperties } from "react";
import DeckFace from "../DeckFace";
import type { Tour, TourMode, TourNode } from "../model";

type Props = {
  tour: Tour;
  mode: TourMode;
  node: TourNode;
  x: number;
  y: number;
  /** Its place on the level, for the staggered entrance. */
  i: number;
  selected: boolean;
  /** New, or leads to a new deck: it pulses. */
  fresh: boolean;
  onPick(id: string, from: HTMLElement | null): void;
};

/** One deck in a cloud: its face, name and status, and for a deck with decks inside, how many are stamped and to play. */
export function LevelNode({ tour, mode, node, x, y, i, selected, fresh, onPick }: Props) {
  const st = tour.status(node.id, mode);
  const opens = tour.childrenOf(node.id).length > 0;
  const s = opens ? tour.summary(node.id, mode) : null;
  const sum = s
    ? [mode === "free" ? `${s.built} deck${s.built === 1 ? "" : "s"} inside` : s.built ? `${s.stamped} of ${s.built} stamped` : "", s.planned ? `${s.planned} planned` : ""]
        .filter(Boolean)
        .join(" · ")
    : "";
  return (
    <button
      type="button"
      className={`node ${node.kind} ${st}${selected ? " sel" : ""}${fresh ? " fresh" : ""}${opens ? " opens" : ""}`}
      style={{ left: x, top: y, "--i": i } as CSSProperties}
      title={opens ? `Open ${node.name}` : undefined}
      aria-pressed={selected}
      onClick={(e) => onPick(node.id, opens ? e.currentTarget : null)}
    >
      <span className="face-wrap">
        <DeckFace tour={tour} node={node} status={st} size={node.kind === "continent" ? 64 : 54} />
        {s && s.toPlay > 0 && (
          <span className="to-play" title="Decks inside with a visa to play" aria-hidden="true">
            ✈ {s.toPlay}
          </span>
        )}
      </span>
      <span className="name">{node.name}</span>
      {s && s.toPlay > 0 && <span className="visually-hidden">, {s.toPlay} inside to play</span>}
      <span className="sub">{tour.subText(node.id, mode)}</span>
      {sum && <span className="sum">{sum}</span>}
    </button>
  );
}
