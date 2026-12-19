import { useEffect, useState, type ReactNode } from "react";
import { draggedHeight, useSheetDrag } from "../../ui/useSheetDrag";
import DeckFace from "./DeckFace";
import type { Tour, TourMode, TourNode } from "./model";
import { Caret } from "../../ui/Caret";

const DEPTH_CLASS = ["cont", "child", "grand", "deep"];

/**
 * The tree as one list on a phone: each continent's card with its decks indented beneath it. Istanbul, with two
 * continents, is listed under its first. Picking a row opens its details in a bottom sheet, which drags up to fill the
 * screen and down to close.
 */
export default function TourMobile({
  tour,
  mode,
  selected,
  sheet,
  onPick,
  onCloseSheet,
}: {
  tour: Tour;
  mode: TourMode;
  selected: string;
  /** The details sheet's content, when it's open. */
  sheet: ReactNode | null;
  onPick(id: string): void;
  onCloseSheet(): void;
}) {
  const [full, setFull] = useState(false);
  // a closed sheet opens at its usual height again
  if (!sheet && full) setFull(false);
  const stop = full ? "full" : "open";
  const { offset, dragging, handle } = useSheetDrag({
    stops: ["closed", "open", "full"] as const,
    stop,
    onStop: (s) => (s === "closed" ? onCloseSheet() : setFull(s === "full")),
    onTap: () => setFull(!full),
    label: full ? "Shrink the details" : "Expand the details",
  });

  useEffect(() => {
    if (!sheet) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCloseSheet();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [sheet, onCloseSheet]);

  const row = (d: TourNode, depth: number) => {
    const st = tour.status(d.id, mode);
    return (
      <button key={`${depth}-${d.id}`} type="button" className={`m-row ${DEPTH_CLASS[Math.min(depth, 3)]} ${st}`} aria-pressed={selected === d.id} onClick={() => onPick(d.id)}>
        <span className={`node ${d.kind} ${st}`}>
          <DeckFace tour={tour} node={d} status={st} size={depth === 0 ? 48 : 40} />
        </span>
        <span className="txt">
          <b>{d.name}</b>
          <span>{tour.subText(d.id, mode)}</span>
        </span>
        <Caret dir="right" className="chev" />
      </button>
    );
  };
  const below = (d: TourNode, depth: number): ReactNode[] =>
    tour.childrenOf(d.id)
      .filter((k) => k.parents[0] === d.id)
      .flatMap((k) => [row(k, depth), ...below(k, depth + 1)]);

  return (
    <div className="m-tour">
      <div className="m-list">
        {tour.continents.map((c) => (
          <section key={c.id} className="m-sec" aria-label={c.name}>
            {row(c, 0)}
            {below(c, 1)}
          </section>
        ))}
      </div>
      {sheet && (
        <>
          <div className="m-sheet-scrim" onClick={onCloseSheet} />
          <div
            className={`m-sheet${full ? " full" : ""}${dragging ? " dragging" : ""}`}
            role="dialog"
            aria-modal="true"
            aria-label="Deck details"
            style={dragging ? { height: draggedHeight(full ? "100dvh" : "82dvh", offset), maxHeight: "none" } : undefined}
          >
            <div className="grab" {...handle} />
            <div className="panel">{sheet}</div>
          </div>
        </>
      )}
    </div>
  );
}
