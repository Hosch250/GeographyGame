import { memo } from "react";
import type { Box, CityMapFile, Tier } from "./cityMapFile";

const rectPath = ([x0, y0, x1, y1]: Box) => `M${x0} ${y0}H${x1}V${y1}H${x0}Z`;

const TierLayers = ({ t }: { t: Tier }) => (
  <>
    {t.urban && <path className="cm-urban" d={t.urban} />}
    {t.reserve && <path className="cm-reserve" d={t.reserve} />}
    {t.park && <path className="cm-park" d={t.park} />}
    {t.water && <path className="cm-water" d={t.water} />}
    {t.river && <path className="cm-river" d={t.river} />}
    {t.rail && (
      <>
        <path className="cm-rail-ties" d={t.rail} />
        <path className="cm-rail" d={t.rail} />
      </>
    )}
    {t.roads.primary && <path className="cm-road primary" d={t.roads.primary} />}
    {t.roads.trunk && <path className="cm-road trunk" d={t.roads.trunk} />}
    {t.roads.motorway && <path className="cm-road motorway" d={t.roads.motorway} />}
  </>
);

/** Land under everything, then each tier clipped to its own ring, coarse to fine, then the city's limits. */
export const CityMapLayers = memo(function CityMapLayers({ m, uid }: { m: CityMapFile; uid: string }) {
  const [x0, y0, x1, y1] = m.box;
  return (
    <>
      <defs>
        {m.tiers.map((t, i) => (
          <clipPath key={i} id={`${uid}t${i}`}>
            <path clipRule="evenodd" d={rectPath(t.box) + (t.hole ? rectPath(t.hole) : "")} />
          </clipPath>
        ))}
      </defs>
      <rect className="cm-land" x={x0} y={y0} width={x1 - x0} height={y1 - y0} />
      {m.tiers.map((t, i) => (
        <g key={i} clipPath={`url(#${uid}t${i})`}>
          <TierLayers t={t} />
        </g>
      ))}
      {m.limits && <path className="cm-limits" d={m.limits} />}
    </>
  );
});
