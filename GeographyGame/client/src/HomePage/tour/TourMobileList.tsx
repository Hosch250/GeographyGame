import type { ReactNode } from "react";
import { Caret } from "../../ui/Caret";
import DeckFace from "./DeckFace";
import type { Tour, TourMode, TourNode } from "./model";

const DEPTH_CLASS = ["cont", "child", "grand", "deep"];

interface Props {
  tour: Tour;
  mode: TourMode;
  selected: string;
  onPick(id: string): void;
  /** The continents and countries whose decks are showing. */
  unfolded: Set<string>;
  onToggle(id: string): void;
}

/**
 * The phone's tree as one list: each continent's card with its decks indented beneath it, the continents and countries
 * folding the decks under them. Cities don't fold: the few decks under them are trails and journeys.
 */
export function TourMobileList({ tour, mode, selected, onPick, unfolded, onToggle }: Props) {
  const row = (d: TourNode, depth: number) => {
    const st = tour.status(d.id, mode);
    return (
      <button key={`${depth}-${d.id}`} type="button" className={`m-row ${DEPTH_CLASS[Math.min(depth, 3)]} ${st}`} aria-pressed={selected === d.id} onClick={() => onPick(d.id)}>
        <span className={`node ${d.kind} ${st}`}>
          <DeckFace tour={tour} node={d} status={st} size={depth === 0 ? 48 : 40} />
        </span>
        <span className="txt">
          <b>{d.country ? `${d.name}, ${d.country}` : d.name}</b>
          <span>{tour.subText(d.id, mode)}</span>
        </span>
        <Caret dir="right" className="chev" />
      </button>
    );
  };
  // each deck is listed under its first parent only (Istanbul under its first continent)
  const kids = (d: TourNode) => tour.childrenOf(d.id).filter((k) => k.parents[0] === d.id);
  const below = (d: TourNode, depth: number): ReactNode[] => kids(d).flatMap((k) => [row(k, depth), ...below(k, depth + 1)]);

  /** A country (or the odd city right under a continent), with the fold for the decks beneath it. */
  const country = (k: TourNode): ReactNode[] => {
    const decks = below(k, 2);
    // a space where the fold would be, so the faces line up
    if (!decks.length)
      return [
        <div key={`line-${k.id}`} className="m-line">
          <span className="m-twist-gap" />
          {row(k, 1)}
        </div>,
      ];
    const open = unfolded.has(k.id);
    const toPlay = tour.summary(k.id, mode).toPlay;
    const label = open ? `Hide ${k.name}'s decks` : `Show ${k.name}'s ${decks.length} decks${toPlay > 0 ? `, ${toPlay} to play` : ""}`;
    return [
      // the fold is at the left end and the details chevron at the right, so one isn't tapped for the other
      <div key={`line-${k.id}`} className="m-line">
        <button type="button" className={`m-twist${!open && toPlay > 0 ? " toplay" : ""}`} aria-expanded={open} aria-controls={`m-decks-${k.id}`} aria-label={label} onClick={() => onToggle(k.id)}>
          <Caret dir={open ? "down" : "right"} />
          <small aria-hidden="true">{!open && toPlay > 0 ? `✈${toPlay}` : decks.length}</small>
        </button>
        {row(k, 1)}
      </div>,
      <div key={`decks-${k.id}`} id={`m-decks-${k.id}`} hidden={!open}>
        {open && decks}
      </div>,
    ];
  };

  return (
    <div className="m-list">
      {tour.continents.map((c) => {
        const open = unfolded.has(c.id);
        const toPlay = tour.summary(c.id, mode).toPlay;
        return (
          <section key={c.id} className="m-sec" aria-label={c.name}>
            {row(c, 0)}
            <button type="button" className="m-fold" aria-expanded={open} aria-controls={`m-decks-${c.id}`} onClick={() => onToggle(c.id)}>
              <span>{open ? `Hide ${c.name}'s decks` : `Show ${below(c, 1).length} decks`}</span>
              {!open && toPlay > 0 && <span className="m-toplay">✈ {toPlay} to play</span>}
              <Caret dir={open ? "up" : "down"} />
            </button>
            <div id={`m-decks-${c.id}`} hidden={!open}>
              {open && kids(c).flatMap(country)}
            </div>
          </section>
        );
      })}
    </div>
  );
}
