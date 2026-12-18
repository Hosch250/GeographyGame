import DeckFace from "../DeckFace";
import type { Tour, TourMode, TourNode } from "../model";
import { TOP_Y } from "./levelLayout";

type Props = {
  tour: Tour;
  mode: TourMode;
  /** The level's deck, or null for the world. */
  top: TourNode | null;
  x: number;
  selected: boolean;
  onPick(id: string, from: HTMLElement | null): void;
};

/** The node the clouds hang from: the level's own deck, or the globe on the world level. */
export function LevelTop({ tour, mode, top, x, selected, onPick }: Props) {
  if (!top) {
    return (
      <div className="node top globe" style={{ left: x, top: TOP_Y }}>
        <span className="face" style={{ width: 72, height: 72 }} aria-hidden="true">
          🌍
        </span>
        <span className="name">World</span>
        <span className="sub">{tour.continents.length} continents</span>
      </div>
    );
  }
  const status = tour.status(top.id, mode);
  return (
    <button
      type="button"
      className={`node ${top.kind} ${status} ${selected ? "sel" : ""} top`}
      style={{ left: x, top: TOP_Y }}
      onClick={() => onPick(top.id, null)}
    >
      <DeckFace tour={tour} node={top} status={status} size={72} />
      <span className="name">{top.name}</span>
      <span className="sub">{tour.subText(top.id, mode)}</span>
    </button>
  );
}
