import { barPos, gradient, type TEMP_STOPS } from "../../../atlas/climate";

/** A colour bar with its ticks; `log` spaces the colours on a log scale. */
export function ColorScale({ stops, log, ticks }: { stops: typeof TEMP_STOPS; log: boolean; ticks: [number, string][] }) {
  return (
    <div className="mm-scale">
      <div className="mm-bar" style={{ background: gradient(stops, log) }} />
      <div className="mm-ticks">
        {ticks.map(([v, l]) => (
          <span key={v} style={{ left: `${barPos(stops, v, log)}%` }}>
            {l}
          </span>
        ))}
      </div>
    </div>
  );
}
