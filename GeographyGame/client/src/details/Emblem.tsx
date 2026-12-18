import { VEHICLE_VIEWBOX, vehicleFor, vehicleSvg } from "../game/geo/vehicles";
import { isTransport } from "../game/geo/geo";
import type { CountryFacts, TransportFacts } from "./types";

const WAVES = (
  <svg viewBox="0 0 100 100" aria-hidden="true">
    <path d="M6 34c14-10 22 10 36 2s20-14 30-8 14 14 22 10" fill="none" stroke="#7fa6d1" strokeWidth="6" strokeLinecap="round" />
    <path d="M6 56c14-10 22 10 36 2s20-14 30-8 14 14 22 10" fill="none" stroke="#4f7cac" strokeWidth="6" strokeLinecap="round" />
    <path d="M6 78c14-10 22 10 36 2s20-14 30-8 14 14 22 10" fill="none" stroke="#7fa6d1" strokeWidth="5" strokeLinecap="round" opacity=".7" />
  </svg>
);

type Props = { code: string; facts: CountryFacts | TransportFacts | undefined; name: string };

/** The place's picture in the header: a country's outline, or a transport link's vehicle (waves for a sea crossing). */
export function Emblem({ code, facts, name }: Props) {
  if (isTransport(code)) {
    const vehicle = vehicleFor(code);
    return vehicle ? (
      <svg
        viewBox={VEHICLE_VIEWBOX}
        aria-hidden="true"
        // static artwork from vehicles.ts, never user data
        dangerouslySetInnerHTML={{ __html: vehicleSvg(vehicle) }}
      />
    ) : (
      WAVES
    );
  }
  const outline = facts && !facts.transport ? facts.outline : null;
  if (!outline) {
    return null;
  }
  return (
    <svg viewBox="0 0 100 100" role="img" aria-label={`Outline of ${name}`}>
      <path d={outline} className="pd-shape" fillRule="evenodd" />
    </svg>
  );
}
