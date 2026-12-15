import type { Climate, ClimateSeries } from "./types";
import { fmtMm, fmtTemp, MONTHS } from "./format";
import { SourceRef } from "./SourceRef";
import type { Source } from "./types";

type Stats = { tempC: number[]; rainMm: number[]; mean: number; rain: number; iMax: number; iMin: number; iWet: number; iDry: number };

function stats({ tempC, rainMm }: ClimateSeries): Stats {
  const mean = tempC.reduce((a, b) => a + b, 0) / tempC.length;
  const rain = rainMm.reduce((a, b) => a + b, 0);
  return {
    tempC,
    rainMm,
    mean,
    rain,
    iMax: tempC.indexOf(Math.max(...tempC)),
    iMin: tempC.indexOf(Math.min(...tempC)),
    iWet: rainMm.indexOf(Math.max(...rainMm)),
    iDry: rainMm.indexOf(Math.min(...rainMm)),
  };
}

const W = 344, L = 30, R = 8;
const IW = W - L - R;
// Two panels on one month axis: temperature on top, rain below, each with its own scale.
const PANEL = 64, LABEL = 15, GAP = 26, MONTH_ROW = 16;
const T0 = LABEL, R0 = T0 + PANEL + GAP, H = R0 + PANEL + MONTH_ROW;
const TEMP_INK = { fill: "var(--accent)" };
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
function Climograph({ main, alt, mainName }: { main: ClimateSeries; alt: ClimateSeries | null; mainName: string }) {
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

const swing = (s: Stats) => `${(s.tempC[s.iMax] - s.tempC[s.iMin]).toFixed(1)} °C`;

/** The climate section: headline figures, the climograph, and notes on which source the figures come from. */
export function ClimateSection({ climate, name, sources }: { climate: Climate | null | undefined; name: string; sources: Source[] }) {
  const main = climate ? (climate.station ?? climate.model) : null;
  if (!climate || !main) {
    return (
      <section className="pd-sec">
        <h4>Climate</h4>
        <div className="pd-missing">No climate data. The World Bank climate portal has no country average for {name}.</div>
      </section>
    );
  }

  const alt = climate.station && climate.model ? climate.model : null;
  const m = stats(main);
  const a = alt ? stats(alt) : null;
  const mainName = climate.station ? "stations" : "model";
  const rainGap = a ? Math.abs(m.rain - a.rain) / Math.max(m.rain, a.rain, 1) : 0;
  const tGap = a ? Math.abs(m.mean - a.mean) : 0;
  const rainOff = rainGap > 0.25;
  const tOff = tGap > 1.5;

  return (
    <section className="pd-sec">
      <h4>
        Climate <span>{climate.period} average</span>
        <SourceRef index={climate.source} sources={sources} />
      </h4>
      <div className="pd-clim">
        <div className="pd-fact">
          <div className="v">{fmtTemp(m.mean)}</div>
          <div className="k">mean temperature</div>
          {a && <div className="v2">model: {fmtTemp(a.mean)}</div>}
        </div>
        <div className="pd-fact">
          <div className="v">{fmtMm(m.rain)}</div>
          <div className="k">rain a year</div>
          {a && <div className="v2">model: {fmtMm(a.rain)}</div>}
        </div>
        <div className="pd-fact">
          <div className="v">{swing(m)}</div>
          <div className="k">yearly swing</div>
          {a && <div className="v2">model: {swing(a)}</div>}
        </div>
      </div>
      <Climograph main={main} alt={alt} mainName={mainName} />
      <div className="pd-ckey">
        <span>
          <i />
          rain, {mainName}
        </span>
        <span>
          <i className="t" />
          temperature, {mainName}
        </span>
        {alt && (
          <>
            <span>
              <i className="b2" />
              rain, model
            </span>
            <span>
              <i className="t2" />
              temperature, model
            </span>
          </>
        )}
      </div>
      {a && (rainOff || tOff) && (
        <div className="pd-disagree">
          The two sources disagree:{" "}
          {rainOff && `rain ${fmtMm(m.rain)} from stations vs ${fmtMm(a.rain)} from the model`}
          {rainOff && tOff && "; "}
          {tOff && `mean temperature ${fmtTemp(m.mean)} from stations vs ${fmtTemp(a.mean)} from the model`}. Stations are sparse in
          deserts, mountains and on small islands, and the model smooths over places smaller than its 25 km grid.
        </div>
      )}
      <p className="pd-meta pd-lines">
        Warmest {MONTHS[m.iMax]} ({fmtTemp(m.tempC[m.iMax])}), coldest {MONTHS[m.iMin]} ({fmtTemp(m.tempC[m.iMin])}). Wettest{" "}
        {MONTHS[m.iWet]} ({Math.round(m.rainMm[m.iWet])} mm), driest {MONTHS[m.iDry]} ({Math.round(m.rainMm[m.iDry])} mm)
        {alt ? ", from stations" : ""}.
      </p>
      {!climate.station && <p className="pd-meta pd-lines">Model only: no weather-station average exists for {name}.</p>}
      {climate.station && !climate.model && <p className="pd-meta pd-lines">Only station figures exist for {name}.</p>}
    </section>
  );
}
