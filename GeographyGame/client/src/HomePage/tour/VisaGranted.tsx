import type { CSSProperties } from "react";
import type { Tour, TourNode } from "./model";
import "./tour.css";

const TILT = [-6, 5, -3, 7];

/**
 * The card a Grand Tour win shows when it opens new decks: a stamp per new visa, thunked down one after another.
 * "See the tour" goes to the level the new decks are on.
 */
export default function VisaGranted({
  tour,
  from,
  decks,
  onSeeTour,
  onClose,
}: {
  tour: Tour;
  /** The deck that was won. */
  from: TourNode;
  decks: TourNode[];
  onSeeTour(): void;
  onClose(): void;
}) {
  return (
    <div className="visa-scrim" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="visa" role="dialog" aria-modal="true" aria-labelledby="visa-title">
        <h3 id="visa-title">Visa granted</h3>
        <p>{from.name} is in your passport. You can now play:</p>
        <div className="visa-stamps">
          {decks.map((d, i) => (
            <div
              key={d.id}
              className={`vstamp${d.kind === "city" ? " city" : ""}`}
              style={{ "--c": tour.colorOf(d), "--r": `${TILT[i % 4]}deg`, animationDelay: `${0.15 + i * 0.18}s` } as CSSProperties}
            >
              <div>
                <span aria-hidden="true">{d.icon}</span>
                <b>{d.name}</b>
                <small>VISA</small>
              </div>
            </div>
          ))}
        </div>
        <button type="button" className="btn primary" onClick={onSeeTour} autoFocus>
          See the tour
        </button>
      </div>
    </div>
  );
}
