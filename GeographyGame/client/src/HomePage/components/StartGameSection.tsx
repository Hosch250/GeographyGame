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
      <h2 id="start-game-label" className="section-label">
        Start a game
      </h2>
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
