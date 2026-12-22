import type { Era, Tour, TourMode } from "./model";

type Props = {
  tour: Tour | undefined;
  mode: TourMode;
  onMode(mode: TourMode): void;
  era: Era;
  /** Shows the Now / Then switch; left out while the server has no past to show. */
  onEra?: (era: Era) => void;
};

/**
 * The switches between Grand Tour and Free play and between today's tree and the past's, and in Grand Tour the
 * passport meter: visas held and stamps collected today, decks stamped in the past.
 */
export default function TourBar({ tour, mode, onMode, era, onEra }: Props) {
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
      {onEra && (
        <div className="modes eras" role="group" aria-label="Era">
          <button type="button" aria-pressed={era === "now"} onClick={() => onEra("now")}>
            Now
          </button>
          <button type="button" className="then" aria-pressed={era === "then"} onClick={() => onEra("then")}>
            ⏳ Then
          </button>
        </div>
      )}
      <div className="spacer" />
      {mode === "tour" && c && era === "then" && (
        <div className="meter">
          Then <b>{c.stamped}</b> of {c.built} built decks stamped
          <div className="track" role="progressbar" aria-label="Decks stamped" aria-valuemin={0} aria-valuemax={c.built} aria-valuenow={c.stamped}>
            <div className="fill" style={{ width: `${c.built ? (100 * c.stamped) / c.built : 0}%` }} />
          </div>
          Planned <b>{c.planned}</b>
        </div>
      )}
      {mode === "tour" && c && era === "now" && (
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
