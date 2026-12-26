import { fmtTemp, MONTHS } from "./format";
import type { ClimateSeries } from "./types";

const W = 344, L = 30, R = 8;
const IW = W - L - R;
// Two panels on one month axis: temperature on top, rain below, each with its own scale.
const PANEL = 64, LABEL = 15, GAP = 26, MONTH_ROW = 16;
const T0 = LABEL, R0 = T0 + PANEL + GAP, H = R0 + PANEL + MONTH_ROW;
const TEMP_INK = { fill: "var(--accent-ink)" };
const RAIN_INK = { fill: "rgba(140, 190, 240, .95)" };

/** Round temperature bounds out to a step that gives three to five gridlines. */
function tempTicks(values: number[]): number[] {
  const lo = Math.min(...values), hi = Math.max(...values);
  const step = hi - lo > 30 ? 20 : hi - lo > 12 ? 10 : 5;
  const from = Math.floor(lo / step) * step;
  const to = Math.max(from + 2 * step, Math.ceil(hi / step) * step);
  const ticks: number[] = [];
  for (let t = from; t <= to; t += step) ticks.push(t);
  return ticks;
}

/**
 * Monthly temperature (line) above monthly rain (bars), sharing the month axis. Each panel has its own scale, so the
 * chart doesn't suggest a relationship between the two. The main series is solid; when both sources exist, the model
 * is a dashed overlay so they can be compared month by month.
 */
export function Climograph({ main, alt, mainName }: { main: ClimateSeries; alt: ClimateSeries | null; mainName: string }) {
  const ticks = tempTicks(alt ? main.tempC.concat(alt.tempC) : main.tempC);
  const tLo = ticks[0], tHi = ticks[ticks.length - 1];
  const allP = alt ? main.rainMm.concat(alt.rainMm) : main.rainMm;
  const pMax = Math.max(50, Math.ceil(Math.max(...allP) / 50) * 50);
  const bx = (i: number) => L + ((i + 0.5) * IW) / 12;
  const ty = (v: number) => T0 + PANEL - ((v - tLo) / (tHi - tLo)) * PANEL;
  const py = (v: number) => R0 + PANEL - (v / pMax) * PANEL;
  const bw = IW / 15;
  const line = (t: number[]) => t.map((v, i) => `${i ? "L" : "M"}${bx(i).toFixed(1)} ${ty(v).toFixed(1)}`).join("");
  const suffix = alt ? ` (${mainName})` : "";
  const bars = (rain: number[], cls: string, label: string) =>
    rain.map((v, i) => (
      <rect key={i} className={cls} x={bx(i) - bw / 2} width={bw} y={py(v)} height={R0 + PANEL - py(v)} rx={1.5}>
        <title>{`${MONTHS[i]}: ${Math.round(v)} mm${label}`}</title>
      </rect>
    ));

  return (
    <svg className="pd-climo" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Monthly temperature and rain, ${mainName}`}>
      <text x={L} y={T0 - 6} style={TEMP_INK} fontWeight={600}>
        Temperature, °C
      </text>
      {ticks.map((t) => (
        <g key={t}>
          <line className={t === 0 && tLo < 0 ? "pd-z" : "pd-g"} x1={L} x2={W - R} y1={ty(t)} y2={ty(t)} />
          <text x={L - 4} y={ty(t) + 3} textAnchor="end" style={TEMP_INK}>
            {t}°
          </text>
        </g>
      ))}
      {alt && <path className="pd-t2" d={line(alt.tempC)} />}
      <path className="pd-t" d={line(main.tempC)} />
      {main.tempC.map((v, i) => (
        <circle key={i} className="pd-td" cx={bx(i)} cy={ty(v)} r={2.6}>
          <title>{`${MONTHS[i]}: ${fmtTemp(v)}${suffix}`}</title>
        </circle>
      ))}

      <text x={L} y={R0 - 6} style={RAIN_INK} fontWeight={600}>
        Rain, mm a month
      </text>
      {[0, 1, 2].map((k) => {
        const v = (pMax * k) / 2;
        return (
          <g key={k}>
            <line className="pd-g" x1={L} x2={W - R} y1={py(v)} y2={py(v)} />
            <text x={L - 4} y={py(v) + 3} textAnchor="end" style={RAIN_INK}>
              {Math.round(v)}
            </text>
          </g>
        );
      })}
      {bars(main.rainMm, "pd-bar", suffix)}
      {alt && bars(alt.rainMm, "pd-bar2", " (model)")}

      {MONTHS.map((m, i) => (
        <text key={m} x={bx(i)} y={H - 4} textAnchor="middle">
          {m[0]}
        </text>
      ))}
    </svg>
  );
}
