import { useId, useMemo, useRef } from "react";
import { PinLayer, type PinSpot, type PinState } from "../../../atlas/Pins";
import type { CityMapFile } from "./cityMapFile";
import { CityMapLayers } from "./CityMapLayers";
import { useCityCamera } from "./useCityCamera";

type Props = {
  map: CityMapFile;
  spots: PinSpot[] | null;
  pinState: PinState;
  onPin(code: string | null, select: boolean): void;
  className?: string;
};

/** The loaded city map with its pins, its camera, and the map data's credits. */
export function CityMapView({ map, spots, pinState, onPin, className }: Props) {
  const svgRef = useRef<SVGSVGElement>(null);
  const camRef = useRef<SVGGElement>(null);
  useCityCamera(svgRef, camRef, map, onPin);

  const uid = "cm" + useId().replace(/[^a-zA-Z0-9]/g, "");
  const layers = useMemo(() => <CityMapLayers m={map} uid={uid} />, [map, uid]);
  return (
    <div className={["atlas-map", "city-map", map.style && `then ${map.style}`, className].filter(Boolean).join(" ")}>
      <svg ref={svgRef} className="atlas-svg city-svg" aria-label={`Map of ${map.deck}`}>
        <g ref={camRef}>
          {layers}
          {spots && <PinLayer pins={spots} state={pinState} />}
        </g>
      </svg>
      <div className="city-map-credit">
        {map.plan && <span title={map.plan.sources ? `Plan after ${map.plan.sources}` : undefined}>Plan drawn for Geo.Games ·</span>}
        <a href="https://openfreemap.org" target="_blank" rel="noreferrer">OpenFreeMap</a>{" "}
        <a href="https://www.openmaptiles.org" target="_blank" rel="noreferrer">© OpenMapTiles</a>{" "}
        <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">© OpenStreetMap contributors</a>
      </div>
    </div>
  );
}
