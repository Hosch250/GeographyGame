import { useCallback, useRef, useState } from "react";
import { FILL_MODES } from "../../atlas/fillModes";
import { destinationFor } from "../../HomePage/destinations";
import { EMPIRES } from "../geo/empires";
import { useGame } from "../hooks/GameSessionContext";
import { modesFor, shownMode, useMapMode } from "../hooks/useMapMode";
import { MapKey } from "./mode/MapKey";
import { useCloseOnOutside } from "./mode/useCloseOnOutside";
import { Caret } from "../../ui/Caret";

/**
 * The Map button: picks how the game map fills places, and shows the key for the pick. Every mode fills the world
 * map, which a city game doesn't show (it has its own street map), so a city game has no button.
 */
export function MapModeControl() {
  const game = useGame();
  const destination = !!game.destination || !!game.route;
  // city and empire maps are their own, not the world map the modes colour
  const city = destinationFor(game.tileSet)?.kind === "City" || EMPIRES.some((e) => e.tileSet === game.tileSet);
  const { mode: saved, month, setMode, setMonth } = useMapMode();
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  const mode = shownMode(saved, destination);
  const rootRef = useRef<HTMLDivElement>(null);

  useCloseOnOutside(open, rootRef, close);
  const label = FILL_MODES.find((m) => m.k === mode)?.label ?? "Map";
  if (city) return null;

  return (
    <div className={`mm ${open ? "open" : ""}`} ref={rootRef}>
      <button type="button" className="mm-btn" aria-haspopup="true" aria-expanded={open} title="How the map colours places" onClick={() => setOpen((o) => !o)}>
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <path d="M1.5 3.5l4-1.5 5 1.5 4-1.5v10.5l-4 1.5-5-1.5-4 1.5z M5.5 2v10.5 M10.5 3.5V14" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
        </svg>
        <span className="mm-lbl">{label}</span>
        <Caret />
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
          <MapKey mode={mode} month={month} setMonth={setMonth} tileSet={game.tileSet} />
        </div>
      )}
    </div>
  );
}
