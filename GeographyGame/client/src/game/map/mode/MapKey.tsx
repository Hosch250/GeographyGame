import { HOLIDAY_OFF, HOLIDAY_ON, MONTH_RAIN_STOPS, MONTHS, MONTHS_SHORT, TEMP_STOPS, ZONE_KEYS, ZONES } from "../../../atlas/climate";
import { ALT_STOPS } from "../../../atlas/altitude";
import type { FillMode } from "../../../atlas/MapView";
import { ThemeSwatch } from "../../../atlas/ThemeSwatch";
import { THEME_KEYS, themeOf } from "../../../atlas/themes";
import { ColorScale } from "./ColorScale";
import { MonthSlider } from "./MonthSlider";

/** What the colours mean in the current mode. */
export function MapKey({ mode, month, setMonth }: { mode: FillMode; month: number; setMonth: (m: number) => void }) {
  switch (mode) {
    case "land":
      return (
        <div className="mm-items">
          {THEME_KEYS.map((k) => (
            <span key={k} className="mm-it">
              <ThemeSwatch theme={k} />
              {themeOf(k).name}
            </span>
          ))}
        </div>
      );
    case "region":
      return <p className="mm-note">Each place takes the colour of its band on the tiles.</p>;
    case "alt":
      return (
        <>
          <ColorScale stops={ALT_STOPS} log={false} ticks={[[0, "0"], [2000, "2,000"], [4000, "4,000"], [6000, "6,000 m"]]} />
          <p className="mm-note">Height of the land, shaded by its slopes.</p>
        </>
      );
    case "temp":
      return (
        <>
          <ColorScale stops={TEMP_STOPS} log={false} ticks={[[-30, "−30°"], [0, "0°"], [15, "15°"], [30, "30 °C"]]} />
          <MonthSlider month={month} setMonth={setMonth} />
          <p className="mm-note">Average temperature in {MONTHS[month]}, 1991–2020.</p>
        </>
      );
    case "rain":
      return (
        <>
          <ColorScale stops={MONTH_RAIN_STOPS} log ticks={[[4, "4"], [50, "50"], [300, "300 mm"]]} />
          <MonthSlider month={month} setMonth={setMonth} />
          <p className="mm-note">Average rain in {MONTHS[month]}, 1991–2020.</p>
        </>
      );
    case "zone":
      return (
        <div className="mm-items">
          {ZONE_KEYS.map((k) => (
            <span key={k} className="mm-it" title={ZONES[k].why}>
              <i className="mm-sw" style={{ background: ZONES[k].color }} />
              {ZONES[k].name}
            </span>
          ))}
        </div>
      );
    case "holiday":
      return (
        <>
          <div className="mm-items">
            <span className="mm-it">
              <i className="mm-sw" style={{ background: HOLIDAY_ON }} />A national day in {MONTHS_SHORT[month]}
            </span>
            <span className="mm-it">
              <i className="mm-sw" style={{ background: HOLIDAY_OFF }} />
              None
            </span>
          </div>
          <MonthSlider month={month} setMonth={setMonth} />
        </>
      );
  }
}
