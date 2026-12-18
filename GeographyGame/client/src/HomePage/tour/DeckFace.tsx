import type { CSSProperties } from "react";
import type { Status, Tour, TourNode } from "./model";

/** A deck's round (or, for a city, rounded-square) face: its icon, a star once won, a lock while it needs a visa. */
export default function DeckFace({ tour, node, status, size }: { tour: Tour; node: TourNode; status: Status; size: number }) {
  return (
    <span className="face" style={{ "--c": tour.colorOf(node), width: size, height: size } as CSSProperties} aria-hidden="true">
      {node.icon}
      {node.won > 0 && status !== "free" && status !== "planned" && (
        <i className="won" title="Won">
          ★
        </i>
      )}
      {status === "locked" && <i className="lock">🔒</i>}
    </span>
  );
}
