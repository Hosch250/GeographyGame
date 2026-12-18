import { useEffect, useRef, useState } from "react";
import { barPos, gradient, HOLIDAY_OFF, HOLIDAY_ON, MONTHS, MONTHS_SHORT, RAIN_STOPS, TEMP_STOPS, ZONE_KEYS, ZONES } from "../../atlas/climate";
import { ALT_STOPS } from "../../atlas/altitude";
import { FILL_MODES } from "../../atlas/fillModes";
import type { FillMode } from "../../atlas/MapView";
import { patternMarkup, THEME_KEYS, themeOf } from "../../atlas/themes";
import { destinationFor } from "../../HomePage/destinations";
import { useGame } from "../hooks/GameSessionContext";
import { modesFor, shownMode, useMapMode } from "../hooks/useMapMode";

function Swatch({ theme }: { theme: string }) {
  const t = themeOf(theme);
  const html = patternMarkup(`mm-${theme}`, [theme], t.base, () => t.ink).replace("<pattern ", '<pattern patternTransform="scale(.6875)" ');
  return (
    <svg width="22" height="14" aria-hidden="true">
      <defs dangerouslySetInnerHTML={{ __html: html }} />
      <rect width="22" height="14" fill={`url(#mm-${theme})`} />
    </svg>
  );
}

function Scale({ stops, log, ticks }: { stops: typeof TEMP_STOPS; log: boolean; ticks: [number, string][] }) {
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

function MonthSlider({ month, setMonth }: { month: number; setMonth: (m: number) => void }) {
  return (
    <label className="mm-month">
      <input type="range" min={0} max={11} step={1} value={month} aria-label="Month" aria-valuetext={MONTHS[month]} onChange={(e) => setMonth(+e.target.value)} />
      <span>{MONTHS[month]}</span>
    </label>
  );
}

/** What the colours mean in the current mode. */
function Key({ mode, month, setMonth }: { mode: FillMode; month: number; setMonth: (m: number) => void }) {
  switch (mode) {
    case "land":
      return (
        <div className="mm-items">
          {THEME_KEYS.map((k) => (
            <span key={k} className="mm-it">
              <Swatch theme={k} />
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
          <Scale stops={ALT_STOPS} log={false} ticks={[[0, "0"], [2000, "2,000"], [4000, "4,000"], [6000, "6,000 m"]]} />
          <p className="mm-note">Height of the land, shaded by its slopes.</p>
        </>
      );
    case "temp":
      return (
        <>
          <Scale stops={TEMP_STOPS} log={false} ticks={[[-30, "−30°"], [0, "0°"], [15, "15°"], [30, "30 °C"]]} />
          <MonthSlider month={month} setMonth={setMonth} />
          <p className="mm-note">Average temperature in {MONTHS[month]}, 1991–2020.</p>
        </>
      );
    case "rain":
      return (
        <>
          <Scale stops={RAIN_STOPS} log ticks={[[50, "50"], [600, "600"], [3500, "3,500 mm"]]} />
          <p className="mm-note">Rain in an average year, 1991–2020.</p>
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

/**
 * The Map button: picks how the game map fills places, and shows the key for the pick. Every mode fills the world
 * map, which a city game doesn't show (it has its own street map), so a city game has no button.
 */
export function MapModeControl() {
  const game = useGame();
  const destination = !!game.destination || !!game.route;
  const city = destinationFor(game.tileSet)?.kind === "City";
  const { mode: saved, month, setMode, setMonth } = useMapMode();
  const [open, setOpen] = useState(false);
  const mode = shownMode(saved, destination);
  const rootRef = useRef<HTMLDivElement>(null);

  // a click anywhere else or Escape closes the menu (a fixed scrim can't cover the screen from inside a glass panel,
  // whose backdrop-filter makes it the scrim's containing block)
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);
  const label = FILL_MODES.find((m) => m.k === mode)?.label ?? "Map";
  if (city) return null;

  return (
    <div className={`mm ${open ? "open" : ""}`} ref={rootRef}>
      <button type="button" className="mm-btn" aria-haspopup="true" aria-expanded={open} title="How the map colours places" onClick={() => setOpen((o) => !o)}>
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <path d="M1.5 3.5l4-1.5 5 1.5 4-1.5v10.5l-4 1.5-5-1.5-4 1.5z M5.5 2v10.5 M10.5 3.5V14" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
        </svg>
        <span className="mm-lbl">{label}</span>▾
      </button>
      {open && (
        <div className="glass mm-menu" role="dialog" aria-label="Map colours">
          <h6>Colour the map by</h6>
          <div className="mm-grid">
            {modesFor(destination).map((m) => (
              <button key={m.k} type="button" aria-pressed={mode === m.k} title={m.title} onClick={() => setMode(m.k)}>
                {m.label}
              </button>
            ))}
          </div>
          <Key mode={mode} month={month} setMonth={setMonth} />
        </div>
      )}
    </div>
  );
}
