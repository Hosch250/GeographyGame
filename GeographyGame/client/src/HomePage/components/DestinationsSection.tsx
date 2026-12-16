import type { CSSProperties } from "react";
import { DESTINATIONS, destinationColor, destinationRegionName } from "../destinations";

/**
 * The destination decks: a country or a city, played over a trip of full and split days instead of a chain of
 * countries. Each one creates a game, like the region tiles.
 */
export default function DestinationsSection({
  disabled,
  pendingTileSet,
  onCreate,
}: {
  disabled: boolean;
  pendingTileSet: number | undefined;
  onCreate(tileSet: number): void;
}) {
  return (
    <section aria-labelledby="destinations-label" className="destinations-section">
      <div className="start-head">
        <h2 id="destinations-label" className="section-label">
          Or plan a trip
        </h2>
      </div>
      <p className="destinations-lead">
        Pick a country or a city and link every morning, afternoon and full day of the trip, each stop one you can
        travel straight to from the last.
      </p>
      <ul className="destinations">
        {DESTINATIONS.map((d) => {
          const pending = pendingTileSet === d.tileSet;
          return (
            <li key={d.id}>
              <button
                type="button"
                className="destination"
                style={{ "--band": destinationColor(d) } as CSSProperties}
                title={d.blurb}
                disabled={disabled}
                onClick={() => onCreate(d.tileSet)}
                aria-label={`Create a ${d.name} game: a ${d.kind.toLowerCase()} in ${destinationRegionName(d)}. ${d.blurb}`}
              >
                <b>{d.name}</b>
                <small>{pending ? "Creating…" : `${d.kind} · ${destinationRegionName(d)}`}</small>
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
