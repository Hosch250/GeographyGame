import { Fragment, type CSSProperties } from "react";
import { tripDays } from "../destination";
import { useTurn } from "../hooks/useTurn";
import { BorderLink, ElbowLink } from "../pieces/BorderLink";
import { Tile } from "../pieces/Tile";
import type { StopView } from "./useStops";

type Props = { tileWidth: number; gap: number; stop(i: number): StopView };

/** The row between a morning and an afternoon, as game.css sizes it. */
const MID = 12;

/**
 * The destination route as a board: one column per day, the morning above the afternoon and a full day as one tall
 * tile. Links run morning → afternoon inside a day. Between days, an elbow runs from the side of the day's last tile to
 * the side of the next day's first, so the route reads as one path down each day and up into the next.
 */
export function DayBoard({ tileWidth, gap, stop }: Props) {
  const { route, slots } = useTurn();
  const days = tripDays(slots!);
  const column = (d: number) => 2 + 2 * d;
  // heights within the morning, middle and afternoon rows: a tile's middle, or a full day's
  const height = 2 * tileWidth + MID;
  const am = tileWidth / 2;
  const pm = tileWidth + MID + tileWidth / 2;
  const full = height / 2;

  const tile = (i: number, tall?: boolean) => {
    const s = stop(i);
    return (
      <Tile
        tile={s.tile}
        width={tileWidth}
        tall={tall}
        states={[s.target && "target", s.borders && "borders", s.misfit && "misfit", s.moved && "moved"]}
        label={s.label}
        title={s.tile ? `${s.label}: ${s.tile.name}` : `${s.label} (empty)`}
        onClick={s.onClick}
        index={i}
      />
    );
  };

  const style = {
    gridTemplateColumns: `auto ${tileWidth}px repeat(${days.length - 1}, ${gap}px ${tileWidth}px)`,
    "--db-w": `${tileWidth}px`,
  } as CSSProperties;

  return (
    <div className="day-board" style={style}>
      <div className="db-slot am" style={{ gridRow: 2 }}>AM</div>
      <div className="db-slot pm" style={{ gridRow: 4 }}>PM</div>
      {days.map((day, d) => {
        const prev = d > 0 ? days[d - 1] : null;
        return (
          <Fragment key={day.day}>
            <div className={`db-day ${day.full ? "full" : ""}`} style={{ gridColumn: column(d), gridRow: 1 }}>
              Day {day.day}
              {day.full && <span> · full</span>}
            </div>
            {prev && (
              <div className="db-link" style={{ gridColumn: column(d) - 1, gridRow: "2 / span 3" }}>
                <ElbowLink
                  a={route[prev.last]}
                  b={route[day.first]}
                  width={gap}
                  height={height}
                  fromY={prev.full ? full : pm}
                  toY={day.full ? full : am}
                />
              </div>
            )}
            {day.full ? (
              <div className="db-cell" style={{ gridColumn: column(d), gridRow: "2 / span 3" }}>
                {tile(day.first, true)}
              </div>
            ) : (
              <>
                <div className="db-cell" style={{ gridColumn: column(d), gridRow: 2 }}>
                  {tile(day.first)}
                </div>
                <div className="db-mid" style={{ gridColumn: column(d), gridRow: 3 }}>
                  <BorderLink a={route[day.first]} b={route[day.last]} orientation="vs" />
                </div>
                <div className="db-cell" style={{ gridColumn: column(d), gridRow: 4 }}>
                  {tile(day.last)}
                </div>
              </>
            )}
          </Fragment>
        );
      })}
    </div>
  );
}
