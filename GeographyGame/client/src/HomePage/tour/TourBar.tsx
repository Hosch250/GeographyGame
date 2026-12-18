import type { Tour, TourMode } from "./model";

/** The switch between Grand Tour and Free play, and in Grand Tour the passport meter: visas held, stamps collected. */
export default function TourBar({ tour, mode, onMode }: { tour: Tour | undefined; mode: TourMode; onMode(mode: TourMode): void }) {
  const c = tour?.counts();
  return (
    <div className="tour-bar">
      <div className="modes" role="group" aria-label="Game mode">
        <button type="button" aria-pressed={mode === "tour"} onClick={() => onMode("tour")}>
          🛂 Grand Tour
        </button>
        <button type="button" aria-pressed={mode === "free"} onClick={() => onMode("free")}>
          🎲 Free play
        </button>
      </div>
      <div className="spacer" />
      {mode === "tour" && c && (
        <div className="meter">
          Visas{" "}
          <b>
            {c.visas} of {c.total}
          </b>
          <div className="track" role="progressbar" aria-label="Visas" aria-valuemin={0} aria-valuemax={c.total} aria-valuenow={c.visas}>
            <div className="fill" style={{ width: `${(100 * c.visas) / c.total}%` }} />
          </div>
          Stamps <b>{c.stamped}</b>
          {c.planned > 0 && (
            <>
              {" · "}Planned <b>{c.planned}</b>
            </>
          )}
        </div>
      )}
    </div>
  );
}
