import { REGIONS } from "../regions";
import RegionTile from "./RegionTile";

/** One tile per region: a 3×2 grid on desktop, one sideways-scrolling row below that. */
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
    <div id="mode-panel-chain" role="tabpanel" aria-labelledby="mode-tab-chain" className="regions">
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
  );
}
