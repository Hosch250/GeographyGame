import { Fragment, type CSSProperties } from "react";
import { useTurn } from "../hooks/useTurn";
import { BorderLink } from "../pieces/BorderLink";
import { Tile } from "../pieces/Tile";
import { tripDayGroups, tripDayName, tripLabel } from "../trip";
import { stopStates, type StopView } from "./useStops";

type Props = { tileWidth: number; gap: number; stop(i: number): StopView };

/**
 * A trail or journey as a board: one column per day, its slots top to bottom. Links run down a day and from the end of
 * one day to the start of the next. The day the weather has locked is shaded.
 */
export function TripBoard({ tileWidth, gap, stop }: Props) {
  const { route, trip: maybeTrip, weather } = useTurn();
  const trip = maybeTrip!;
  const days = tripDayGroups(trip);
  const rows = Math.max(...days.map((d) => d.last - d.first + 1));
  const column = (d: number) => 1 + 2 * d;
  const row = (k: number) => 2 + 2 * k;

  const style = {
    gridTemplateColumns: `${tileWidth}px repeat(${days.length - 1}, ${gap}px ${tileWidth}px)`,
    gridTemplateRows: `auto repeat(${rows - 1}, var(--db-w) 12px) var(--db-w)`,
    "--db-w": `${tileWidth}px`,
  } as CSSProperties;

  const title = (s: StopView, i: number) =>
    s.returnable
      ? `${tripLabel(trip, i)}: ${s.tile!.name}. Your route can't be finished: put this back on a pile`
      : s.tile
        ? `${tripLabel(trip, i)}: ${s.tile.name}`
        : `${tripLabel(trip, i)} (empty)`;

  return (
    <div className="day-board trip-board" style={style}>
      {days.map((day, d) => {
        const prev = d > 0 ? days[d - 1] : null;
        const locked = weather?.day === day.day;
        const name = tripDayName(trip, day);
        const indexes = Array.from({ length: day.last - day.first + 1 }, (_, k) => day.first + k);
        return (
          <Fragment key={day.day}>
            <div
              className={`db-day ${day.travel ? "travel" : ""} ${locked ? "locked" : ""}`}
              style={{ gridColumn: column(d), gridRow: 1 }}
              title={locked ? "Locked by the weather until it clears" : undefined}
            >
              {locked ? "⛈ " : ""}Day {day.day}
              {name && <span> · {name}</span>}
            </div>
            {locked && <div className="db-locked" style={{ gridColumn: column(d), gridRow: `2 / span ${2 * rows - 1}` }} />}
            {prev && (
              <div className="db-link" style={{ gridColumn: column(d) - 1, gridRow: 2 }}>
                <BorderLink a={route[prev.last]} b={route[day.first]} orientation="h" size={gap} />
              </div>
            )}
            {indexes.map((i, k) => {
              const s = stop(i);
              return (
                <Fragment key={i}>
                  {k > 0 && (
                    <div className="db-mid" style={{ gridColumn: column(d), gridRow: row(k) - 1 }}>
                      <BorderLink a={route[i - 1]} b={route[i]} orientation="vs" />
                    </div>
                  )}
                  <div className="db-cell" style={{ gridColumn: column(d), gridRow: row(k) }}>
                    <Tile tile={s.tile} width={tileWidth} states={stopStates(s)} label={s.label} title={title(s, i)} onClick={s.onClick} index={i} />
                  </div>
                </Fragment>
              );
            })}
          </Fragment>
        );
      })}
    </div>
  );
}
