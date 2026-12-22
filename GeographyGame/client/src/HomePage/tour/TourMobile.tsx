import { useEffect, useState, type ReactNode } from "react";
import { draggedHeight, useSheetDrag } from "../../ui/useSheetDrag";
import DeckFace from "./DeckFace";
import type { Tour, TourMode, TourNode } from "./model";
import { Caret } from "../../ui/Caret";
import { TourTimelineList } from "./TourTimeline";

const DEPTH_CLASS = ["cont", "child", "grand", "deep"];

/**
 * The tree as one list on a phone: each continent's card with its decks indented beneath it. Istanbul, with two
 * continents, is listed under its first. The continents start folded, and so do the countries in them, all but the
 * ones a picked deck sits in, so the open games below are a short scroll away. Cities don't fold: the few decks under
 * them are trails and journeys. Picking a row opens its details in a bottom sheet, which drags up to fill the screen
 * and down to close.
 */
export default function TourMobile({
  tour,
  mode,
  view = "tree",
  onView,
  selected,
  sheet,
  onPick,
  onCloseSheet,
}: {
  tour: Tour;
  mode: TourMode;
  /** The past's tree can show as a timeline instead. */
  view?: "tree" | "timeline";
  /** Shows the Tree / Timeline switch. */
  onView?: (view: "tree" | "timeline") => void;
  selected: string;
  /** The details sheet's content, when it's open. */
  sheet: ReactNode | null;
  onPick(id: string): void;
  onCloseSheet(): void;
}) {
  const [full, setFull] = useState(false);
  // the continents and countries whose decks are showing: at first only those the picked deck sits in, when it's inside
  // one (a visa card's "See the tour"); the home page's own pick is a continent, and then all start folded
  const [unfolded, setUnfolded] = useState(() => {
    const picked = tour.byId[selected];
    return new Set(picked && picked.kind !== "continent" && picked.kind !== "region" ? tour.pathTo(picked.id).map((n) => n.id) : []);
  });
  const toggle = (id: string) =>
    setUnfolded((was) => {
      const next = new Set(was);
      if (!next.delete(id)) next.add(id);
      return next;
    });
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

  /** A continent's own decks: its countries (and the odd city right under it), each folding the decks beneath it. */
  const top = (c: TourNode): ReactNode[] =>
    tour.childrenOf(c.id)
      .filter((k) => k.parents[0] === c.id)
      .flatMap((k) => {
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
        return [
          // the fold is at the left end and the details chevron at the right, so one isn't tapped for the other
          <div key={`line-${k.id}`} className="m-line">
            <button
              type="button"
              className={`m-twist${!open && toPlay > 0 ? " toplay" : ""}`}
              aria-expanded={open}
              aria-controls={`m-decks-${k.id}`}
              aria-label={open ? `Hide ${k.name}'s decks` : `Show ${k.name}'s ${decks.length} decks${toPlay > 0 ? `, ${toPlay} to play` : ""}`}
              onClick={() => toggle(k.id)}
            >
              <Caret dir={open ? "down" : "right"} />
              <small aria-hidden="true">{!open && toPlay > 0 ? `✈${toPlay}` : decks.length}</small>
            </button>
            {row(k, 1)}
          </div>,
          <div key={`decks-${k.id}`} id={`m-decks-${k.id}`} hidden={!open}>
            {open && decks}
          </div>,
        ];
      });

  const views = onView && (
    <div className="m-views" role="group" aria-label="View">
      <button type="button" aria-pressed={view === "tree"} onClick={() => onView("tree")}>
        Tree
      </button>
      <button type="button" aria-pressed={view === "timeline"} onClick={() => onView("timeline")}>
        Timeline
      </button>
    </div>
  );

  return (
    <div className="m-tour">
      {views}
      {view === "timeline" ? (
        <TourTimelineList tour={tour} mode={mode} selected={selected} onPick={onPick} />
      ) : (
      <div className="m-list">
        {tour.continents.map((c) => {
          const decks = top(c);
          const count = below(c, 1).length;
          const open = unfolded.has(c.id);
          const toPlay = tour.summary(c.id, mode).toPlay;
          return (
            <section key={c.id} className="m-sec" aria-label={c.name}>
              {row(c, 0)}
              <button
                type="button"
                className="m-fold"
                aria-expanded={open}
                aria-controls={`m-decks-${c.id}`}
                onClick={() => toggle(c.id)}
              >
                <span>{open ? `Hide ${c.name}'s decks` : `Show ${count} decks`}</span>
                {!open && toPlay > 0 && <span className="m-toplay">✈ {toPlay} to play</span>}
                <Caret dir={open ? "up" : "down"} />
              </button>
              <div id={`m-decks-${c.id}`} hidden={!open}>
                {open && decks}
              </div>
            </section>
          );
        })}
      </div>
      )}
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
