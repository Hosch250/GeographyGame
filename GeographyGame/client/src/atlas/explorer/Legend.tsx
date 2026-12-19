import { ALT_STOPS, placeHeight } from "../altitude";
import { barPos, gradient, MONTH_RAIN_STOPS, MONTHS, TEMP_STOPS, ZONE_KEYS, ZONES } from "../climate";
import { HOLIDAY_OFF, holidayCounts, holidayKeyOf } from "../holidays/catalog";
import type { Atlas, Deck } from "../data";
import type { FillMode } from "../MapView";
import { ThemeSwatch } from "../ThemeSwatch";
import { THEME_KEYS, themeOf } from "../themes";

/** A colour bar with its ticks and, for a hovered place, a mark at its value. */
function ScaleBar({ stops, log, ticks, mark }: { stops: typeof TEMP_STOPS; log: boolean; ticks: [number, string][]; mark: number | null }) {
  return (
    <div className="scale">
      <div className="bar" style={{ background: gradient(stops, log) }}>
        {mark != null && <i style={{ left: `${barPos(stops, mark, log)}%` }} />}
      </div>
      <div className="ticks">
        {ticks.map(([v, l]) => (
          <span key={v} style={{ left: `${barPos(stops, v, log)}%` }}>
            {l}
          </span>
        ))}
      </div>
    </div>
  );
}

type MonthProps = { month: number; playing: boolean; onMonth(m: number): void; onPlaying(playing: boolean): void };

/** The month slider, with a button that plays through the year. */
function MonthBar({ month, playing, onMonth, onPlaying }: MonthProps) {
  return (
    <div className="months">
      <button type="button" className="play" aria-label={playing ? "Pause" : "Play the year"} title={playing ? "Pause" : "Play the year"} onClick={() => onPlaying(!playing)}>
        {playing ? "❚❚" : "▶"}
      </button>
      <input
        type="range"
        min={0}
        max={11}
        step={1}
        value={month}
        aria-label="Month"
        aria-valuetext={MONTHS[month]}
        onChange={(e) => {
          onMonth(+e.target.value);
          onPlaying(false);
        }}
      />
      <span className="mname">{MONTHS[month]}</span>
    </div>
  );
}

type Props = MonthProps & {
  atlas: Atlas;
  deck: Deck | null;
  mode: FillMode;
  /** The hovered place's code, marked on the scales. */
  hoverCode: string | null;
  /** A landscape or climate zone hovered in the key, lit on the map. */
  onThemeHi(key: string | null): void;
};

/** The key for the colour mode, and the line styles under it. */
export function Legend({ atlas, deck, mode, hoverCode, onThemeHi, ...months }: Props) {
  const { month } = months;
  const hoverPlace = hoverCode ? atlas.places[hoverCode] : null;
  const shownPlaces = Object.values(atlas.places).filter((p) => (deck ? p.decks.some((x) => x.d === deck) : p.decks.length));

  let key;
  switch (mode) {
    case "temp":
      key = (
        <>
          <h5>Average temperature · {MONTHS[month]}</h5>
          <ScaleBar stops={TEMP_STOPS} log={false} ticks={[[-30, "−30°"], [-15, "−15°"], [0, "0°"], [10, "10°"], [20, "20°"], [30, "30 °C"]]} mark={hoverPlace?.climate ? hoverPlace.climate.t[month] : null} />
          <MonthBar {...months} />
          <p className="lnote">1991–2020 averages over each country, from weather stations where there are any.</p>
        </>
      );
      break;
    case "rain":
      key = (
        <>
          <h5>Average rain · {MONTHS[month]}</h5>
          <ScaleBar stops={MONTH_RAIN_STOPS} log ticks={[[4, "4"], [20, "20"], [50, "50"], [100, "100"], [300, "300 mm"]]} mark={hoverPlace?.climate ? hoverPlace.climate.r[month] : null} />
          <MonthBar {...months} />
          <p className="lnote">1991–2020 averages. Hover a place for its yearly total and its wettest and driest months.</p>
        </>
      );
      break;
    case "zone":
      key = (
        <>
          <h5>Climate zones · hover to find them</h5>
          <div className="items" onMouseLeave={() => onThemeHi(null)}>
            {ZONE_KEYS.map((k) => (
              <span key={k} className="it" title={ZONES[k].why} onMouseEnter={() => onThemeHi(k)}>
                <span className="sw" style={{ background: ZONES[k].color }} />
                {ZONES[k].name}
              </span>
            ))}
          </div>
          <p className="lnote">Worked out from each country's average month by month, after Köppen. Mountain climates don't show at country scale.</p>
        </>
      );
      break;
    case "alt":
      key = (
        <>
          <h5>Altitude</h5>
          <ScaleBar stops={ALT_STOPS} log={false} ticks={[[0, "0"], [1000, "1,000"], [2000, "2,000"], [4000, "4,000"], [6000, "6,000 m"]]} mark={hoverPlace ? (placeHeight(hoverPlace.code) ?? null) : null} />
          <p className="lnote">Height of the land, shaded by its slopes. Hover a place for its typical height. Terrain Tiles (Mapzen): ETOPO1, GMTED2010, SRTM.</p>
        </>
      );
      break;
    case "holiday":
      key = (
        <>
          <h5>Festivals &amp; holidays · {MONTHS[month]}</h5>
          <div className="items scroll" onMouseLeave={() => onThemeHi(null)}>
            {holidayCounts(shownPlaces, month).map(([k, n]) => {
              const h = holidayKeyOf(k);
              return (
                <span key={k} className="it" onMouseEnter={() => onThemeHi(k)}>
                  <span className="sw" style={{ background: h.color }} />
                  {h.name} ({n})
                </span>
              );
            })}
            <span className="it"><span className="sw" style={{ background: HOLIDAY_OFF }} />None this month</span>
          </div>
          <MonthBar {...months} />
          <p className="lnote">Each place's two biggest festivals and its national day, dated for {new Date().getFullYear()}. Hover one in the key to find its places.</p>
        </>
      );
      break;
    case "land":
      key = (
        <>
          <h5>Landscapes · hover to find them</h5>
          <div className="items" onMouseLeave={() => onThemeHi(null)}>
            {THEME_KEYS.map((k) => (
              <span key={k} className="it" onMouseEnter={() => onThemeHi(k)}>
                <span className="sw">
                  <ThemeSwatch theme={k} />
                </span>
                {themeOf(k).name}
              </span>
            ))}
          </div>
        </>
      );
      break;
    default:
      key = (
        <>
          <h5>Tile colours · deck subregions</h5>
          <div className={`items${deck ? "" : " scroll"}`}>
            {(deck ? [deck] : atlas.decks).flatMap((d) =>
              Object.entries(d.subregions).map(([k, s]) => (
                <span key={d.id + k} className="it">
                  <span className="sw" style={{ background: s.color }} />
                  {s.name}
                  {!deck && <span className="a-meta"> · {d.name}</span>}
                </span>
              )),
            )}
          </div>
        </>
      );
  }

  return (
    <div className="glass legend">
      {key}
      <div className="keys">
        <span><i />neighbour</span>
        <span><i className="sea" />sea</span>
        <span><i className="rv" />river</span>
        <span><i className="rd" />road</span>
        <span><i className="rl" />rail</span>
        <span><i className="r" />route</span>
      </div>
    </div>
  );
}
