import { memo } from "react";
import { W } from "../../geo";

/** Lines of longitude every 30°. */
export const Graticule = memo(function Graticule({ H }: { H: number }) {
  let d = "";
  for (let lon = -180; lon <= 180; lon += 30) d += `M${((lon + 180) / 360) * W} 0V${H}`;
  return <path className="graticule" d={d} />;
});
