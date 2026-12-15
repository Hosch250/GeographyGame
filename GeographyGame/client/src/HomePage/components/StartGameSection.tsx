import { Link } from "react-router-dom";
import { REGIONS } from "../regions";
import RegionTile from "./RegionTile";

/** "Start a game" and one tile per region: a 3×2 grid on desktop, one sideways-scrolling row below that. */
export default function StartGameSection({
  disabled,
  pendingTileSet,
  onCreate,
}: {
  disabled: boolean;
  pendingTileSet: number | undefined;
  onCreate(tileSet: number): void;
}) {
  return (
    <section aria-labelledby="start-game-label">
      <div className="start-head">
        <h2 id="start-game-label" className="section-label">
          Start a game
        </h2>
        <Link to="/atlas" className="atlas-link" title="Explore every deck on a map. No account or game needed.">
          🧭 Atlas
        </Link>
      </div>
      <div className="regions">
        {REGIONS.map((region) => (
          <RegionTile
            key={region.tileSet}
            region={region}
            disabled={disabled}
            pending={pendingTileSet === region.tileSet}
            onCreate={onCreate}
          />
        ))}
      </div>
    </section>
  );
}
