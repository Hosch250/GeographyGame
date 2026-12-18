import { useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import type { Tour, TourMode } from "./model";
import TourLevel, { type LevelMotion } from "./TourLevel";
import TourMap from "./TourMap";
import TourMobile from "./TourMobile";

const PHONE = "(max-width: 599.98px)";

function useIsPhone() {
  const [phone, setPhone] = useState(() => window.matchMedia(PHONE).matches);
  useEffect(() => {
    const query = window.matchMedia(PHONE);
    const onChange = () => setPhone(query.matches);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);
  return phone;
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
  const [view, setView] = useState<"tree" | "map">("tree");
  const [motion, setMotion] = useState<LevelMotion>({ zoom: null, origin: "50% 0" });
  const [sheet, setSheet] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(1080);

  useLayoutEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const observer = new ResizeObserver(() => setWidth(el.clientWidth));
    observer.observe(el);
    setWidth(el.clientWidth);
    return () => observer.disconnect();
  }, [phone]);

  const depthOf = useCallback((id: string) => (id === "world" ? 0 : tour.pathTo(id).length), [tour]);

  /** Opens a level, zooming in from the clicked card or out towards the top. */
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
    [at, depthOf, onAt],
  );

  const focus = at === "world" ? "world" : tour.continentOf(tour.byId[at]).id;
  const inContinent = (c: string) => tour.decks.filter((d) => tour.continentOf(d).id === c).length;

  if (phone) {
    return (
      <TourMobile
        tour={tour}
        mode={mode}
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
        <div className="focus">
          <button type="button" aria-pressed={focus === "world"} onClick={() => goTo("world", null)}>
            🌍 World<i>{tour.nodes.length}</i>
          </button>
          {tour.continents.map((c) => (
            <button
              key={c.id}
              type="button"
              aria-pressed={focus === c.id}
              style={{ "--c": tour.colorOf(c) } as CSSProperties}
              onClick={() => {
                onSelect(c.id);
                goTo(c.id, null);
              }}
            >
              {c.icon} {c.name}
              <i>{inContinent(c.id) + 1}</i>
            </button>
          ))}
          <span className="tv" role="group" aria-label="View">
            <button type="button" aria-pressed={view === "tree"} onClick={() => setView("tree")}>
              🌳 Tree
            </button>
            <button type="button" aria-pressed={view === "map"} onClick={() => setView("map")}>
              🗺️ Map
            </button>
          </span>
        </div>
        {view === "map" ? (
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
