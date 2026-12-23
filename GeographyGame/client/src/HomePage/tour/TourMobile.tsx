import { useState, type ReactNode } from "react";
import type { Tour, TourMode } from "./model";
import { TourMobileList } from "./TourMobileList";
import { TourMobileSheet } from "./TourMobileSheet";
import { TourTimelineList } from "./TourTimeline";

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

  return (
    <div className="m-tour">
      {onView && (
        <div className="m-views" role="group" aria-label="View">
          <button type="button" aria-pressed={view === "tree"} onClick={() => onView("tree")}>
            Tree
          </button>
          <button type="button" aria-pressed={view === "timeline"} onClick={() => onView("timeline")}>
            Timeline
          </button>
        </div>
      )}
      {view === "timeline" ? (
        <TourTimelineList tour={tour} mode={mode} selected={selected} onPick={onPick} />
      ) : (
        <TourMobileList tour={tour} mode={mode} selected={selected} onPick={onPick} unfolded={unfolded} onToggle={toggle} />
      )}
      {sheet && <TourMobileSheet onClose={onCloseSheet}>{sheet}</TourMobileSheet>}
    </div>
  );
}
