import type { Climate, ClimateSeries } from "./types";
import { fmtMm, fmtTemp, MONTHS } from "./format";
import { Climograph } from "./Climograph";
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
