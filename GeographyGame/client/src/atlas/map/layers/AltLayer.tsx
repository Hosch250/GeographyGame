import { memo } from "react";
import { ALT_DIR, ALT_OVERVIEW, ALT_TILES } from "../../altitude";
import { W } from "../../geo";

/** The Altitude picture under the land: the world overview, and the detail tiles the camera shows once zoomed in. */
export const AltLayer = memo(function AltLayer({ H }: { H: number }) {
  return (
    <g className="alt-img">
      <image href={ALT_OVERVIEW} x={0} y={0} width={W} height={H} preserveAspectRatio="none" />
      {ALT_TILES.map(([f, x, y, w, h]) => (
        <image key={f} className="alt-hi" href={ALT_DIR + f} x={x} y={y} width={w} height={h} preserveAspectRatio="none" />
      ))}
    </g>
  );
});
