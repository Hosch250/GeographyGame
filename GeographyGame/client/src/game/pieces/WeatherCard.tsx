import type { CSSProperties } from "react";
import type { Weather } from "../../api/types";

/**
 * The weather tile its drawer holds while it lasts: weather is played the moment it's drawn, so this is what shows
 * the draw happened. It stays in the drawer's hand area until their next turn, when the weather clears.
 */
export function WeatherCard({ weather, width, small }: { weather: Weather; width: number; small?: boolean }) {
  const title = `${weather.tile.name}: day ${weather.day} is locked for everyone until your next turn`;
  return (
    <div className={`weather-card ${small ? "small" : ""}`} style={{ "--w": `${width}px` } as CSSProperties} title={title} aria-label={title}>
      <span className="wc-icon" aria-hidden="true">
        {weather.tile.icon || "⛈"}
      </span>
      {!small && (
        <>
          <span className="wc-name">{weather.tile.name}</span>
          <span className="wc-day">Locks day {weather.day}</span>
          <span className="wc-until">until your next turn</span>
        </>
      )}
      {small && <span className="wc-day">Day {weather.day} locked</span>}
    </div>
  );
}
