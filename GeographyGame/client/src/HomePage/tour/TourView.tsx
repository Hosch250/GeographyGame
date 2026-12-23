import { useCallback, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode, type RefObject } from "react";
import type { Tour, TourMode } from "./model";
import TourLevel, { type LevelMotion } from "./TourLevel";
import TourMap from "./TourMap";
import TourMobile from "./TourMobile";
import { TourTimeline } from "./TourTimeline";
import { useIsPhone } from "./useIsPhone";

type View = "tree" | "map" | "timeline";

/** `goTo` opens a level, zooming in from the clicked card or out towards the top; `motion` is how the level enters. */
function useLevelMotion(wrap: RefObject<HTMLDivElement | null>, tour: Tour, at: string, onAt: (at: string) => void) {
  const [motion, setMotion] = useState<LevelMotion>({ zoom: null, origin: "50% 0" });
  const depthOf = useCallback((id: string) => (id === "world" ? 0 : tour.pathTo(id).length), [tour]);
  const goTo = useCallback(
    (next: string, from: HTMLElement | null) => {
      const lvl = wrap.current?.querySelector(".lvl");
      let origin = "50% 0";
      if (from && lvl) {
        const a = lvl.getBoundingClientRect();
        const b = from.getBoundingClientRect();
        origin = `${b.left + b.width / 2 - a.left}px ${b.top + b.height / 2 - a.top}px`;
      }
      setMotion({ zoom: depthOf(next) > depthOf(at) ? "zoom-in" : "zoom-out", origin });
      onAt(next);
    },
    [wrap, at, depthOf, onAt],
  );
  return { motion, goTo };
}

/** The world and region buttons, with their deck counts, and the view switch. */
function FocusBar({
  tour,
  mode,
  focus,
  view,
  onView,
  onFocus,
}: {
  tour: Tour;
  mode: TourMode;
  focus: string;
  view: View;
  onView(view: View): void;
  onFocus(id: string): void;
}) {
  const then = tour.era === "then";
  // a past deck can sit in several regions (the Roman Empire is in three), so a region counts every deck inside it
  const inContinent = (c: string) =>
    then ? tour.summary(c, mode).built : tour.decks.filter((d) => tour.continentOf(d).id === c).length;
  return (
    <div className="focus">
      <button type="button" aria-pressed={focus === "world"} onClick={() => onFocus("world")}>
        {then ? "⏳" : "🌍"} World<i>{tour.decks.length + (then ? 0 : tour.continents.length)}</i>
      </button>
      {tour.continents.map((c) => (
        <button
          key={c.id}
          type="button"
          aria-pressed={focus === c.id}
          style={{ "--c": tour.colorOf(c) } as CSSProperties}
          onClick={() => onFocus(c.id)}
        >
          {c.icon} {c.name}
          <i>{inContinent(c.id) + (then ? 0 : 1)}</i>
        </button>
      ))}
      <span className="tv" role="group" aria-label="View">
        <button type="button" aria-pressed={view === "tree"} onClick={() => onView("tree")}>
          🌳 Tree
        </button>
        {then ? (
          <button type="button" aria-pressed={view === "timeline"} onClick={() => onView("timeline")}>
            ⏳ Timeline
          </button>
        ) : (
          <button type="button" aria-pressed={view === "map"} onClick={() => onView("map")}>
            🗺️ Map
          </button>
        )}
      </span>
    </div>
  );
}

/**
 * The tree, one level at a time, or the map, beside the picked deck's details; on a phone, one list with the details
 * in a sheet. `at` is the level open, `selected` the deck in the panel, `fresh` decks a new visa just opened (they pulse).
 */
export default function TourView({
  tour,
  mode,
  at,
  selected,
  fresh,
  onAt,
  onSelect,
  panel,
}: {
  tour: Tour;
  mode: TourMode;
  at: string;
  selected: string;
  fresh: Set<string>;
  onAt(at: string): void;
  onSelect(id: string): void;
  panel: ReactNode;
}) {
  const phone = useIsPhone();
  // today's tree has a map; the past's has a timeline in its place
  const [view, setView] = useState<View>("tree");
  const then = tour.era === "then";
  const [sheet, setSheet] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(1080);
  const { motion, goTo } = useLevelMotion(wrap, tour, at, onAt);

  useLayoutEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const observer = new ResizeObserver(() => setWidth(el.clientWidth));
    observer.observe(el);
    setWidth(el.clientWidth);
    return () => observer.disconnect();
  }, [phone]);

  const focus = at === "world" ? "world" : tour.continentOf(tour.byId[at]).id;
  if (phone) {
    return (
      <TourMobile
        tour={tour}
        mode={mode}
        view={then && view === "timeline" ? "timeline" : "tree"}
        onView={then ? setView : undefined}
        selected={selected}
        sheet={sheet ? panel : null}
        onPick={(id) => {
          onSelect(id);
          setSheet(true);
        }}
        onCloseSheet={() => setSheet(false)}
      />
    );
  }

  return (
    <div className="tour-body">
      <div className="tree-wrap" ref={wrap}>
        <FocusBar
          tour={tour}
          mode={mode}
          focus={focus}
          view={view}
          onView={setView}
          onFocus={(id) => {
            if (id !== "world") onSelect(id);
            goTo(id, null);
          }}
        />
        {view === "timeline" && then ? (
          <TourTimeline tour={tour} mode={mode} selected={selected} onPick={onSelect} />
        ) : view === "map" && !then ? (
          <TourMap tour={tour} mode={mode} focus={focus} selected={selected} onPick={onSelect} />
        ) : (
          <TourLevel
            key={at}
            tour={tour}
            mode={mode}
            at={at}
            selected={selected}
            fresh={fresh}
            width={width}
            motion={motion}
            onPick={(id, from) => {
              onSelect(id);
              if (from) goTo(id, from);
            }}
            onGo={(next) => goTo(next, null)}
          />
        )}
      </div>
      <aside className="panel" aria-label="Deck details">
        {panel}
      </aside>
    </div>
  );
}
