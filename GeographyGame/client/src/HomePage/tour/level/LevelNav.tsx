import type { Tour, TourNode } from "../model";

type Props = {
  tour: Tour;
  /** The level's deck, or null for the world. */
  top: TourNode | null;
  onGo(at: string): void;
};

/** The back button and the breadcrumbs from the world down to this level. */
export function LevelNav({ tour, top, onGo }: Props) {
  const crumbs = top ? tour.pathTo(top.id) : [];
  return (
    <div className="lvl-top">
      {top && (
        <button type="button" className="back" onClick={() => onGo(top.parents[0] ?? "world")}>
          ‹ Back
        </button>
      )}
      <nav className="crumbs-nav" aria-label="Where you are">
        {top ? (
          <button type="button" onClick={() => onGo("world")}>
            🌍 World
          </button>
        ) : (
          <b>🌍 World</b>
        )}
        {crumbs.map((c, i) => (
          <span key={c.id} className="crumb">
            <span className="sep" aria-hidden="true">
              ›
            </span>
            {i === crumbs.length - 1 ? (
              <b aria-current="location">{c.name}</b>
            ) : (
              <button type="button" onClick={() => onGo(c.id)}>
                {c.name}
              </button>
            )}
          </span>
        ))}
      </nav>
    </div>
  );
}
