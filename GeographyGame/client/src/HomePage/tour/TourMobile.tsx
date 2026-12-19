import type { ReactNode } from "react";
import DeckFace from "./DeckFace";
import type { Tour, TourMode, TourNode } from "./model";
import { Caret } from "../../ui/Caret";

const DEPTH_CLASS = ["cont", "child", "grand", "deep"];

/**
 * The tree as one list on a phone: each continent's card with its decks indented beneath it. Istanbul, with two
 * continents, is listed under its first. Picking a row opens its details in a bottom sheet.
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
          <div className="m-sheet" role="dialog" aria-modal="true" aria-label="Deck details">
            <button type="button" className="grab" aria-label="Close" onClick={onCloseSheet} />
            <div className="panel">{sheet}</div>
          </div>
        </>
      )}
    </div>
  );
}
