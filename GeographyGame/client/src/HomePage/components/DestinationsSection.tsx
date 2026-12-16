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
    <ul id="mode-panel-trip" role="tabpanel" aria-labelledby="mode-tab-trip" className="destinations">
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
  );
}
