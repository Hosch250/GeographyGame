import { Fragment, type CSSProperties, type ReactNode } from "react";
import { DaySlot, type Tile as TileType } from "../../api/types";
import { slotLabel, slotShort, tripDays, type TripDay } from "../destination";
import { isTrail, kindName, slotHint, tripDayGroups, tripKindFits, tripLabel, tripShort, type TripDayGroup } from "../trip";
import { useGameActions } from "../hooks/useGameActions";
import { usePeek } from "../hooks/usePeek";
import { useTurn } from "../hooks/useTurn";
import { BorderLink } from "../pieces/BorderLink";
import { Tile } from "../pieces/Tile";
import { TilePill } from "../pieces/TilePill";
import { RouteStop } from "./RouteStop";

/** One route position as the variants draw it. */
type StopView = {
  tile: TileType | null;
  target: boolean;
  onClick?: () => void;
  /** Borders the tile in hand or the previewed discard. */
  borders: boolean;
  /** Destination games: the tile in hand or the previewed discard can't go in this slot. */
  misfit: boolean;
  /** "Day 3 AM", or "Stop 4" in a continent game. */
  label: string;
  /** Trails and journeys: the slot's day is locked by the weather. */
  locked: boolean;
  /** Trails and journeys: the route is stuck and this placed tile can go back on a pile. */
  returnable: boolean;
};

type Props =
  | { variant: "row"; tileWidth: number; gap: number }
  | { variant: "strip"; direction?: "horizontal" | "vertical" }
  | { variant: "list"; compact?: boolean };

/**
 * The player's stops with a border link between each pair: 10 in a continent game, the trip's slots in a destination
 * game. Shared logic lives here; the variant only picks the item (tile, pill, stop) and how the link is drawn.
 * A destination route in the "row" variant is a day board: mornings above afternoons, full days spanning both.
 */
export function Route(props: Props) {
  const turn = useTurn();
  const { swap, putBack } = useGameActions();
  const { route, hand, slots, trip, weather } = turn;
  const { peek } = usePeek();
  // the tile you hold, or the discard top you are previewing: stops it borders light up, slots it can't fill dim
  const focus = hand ?? peek?.tile ?? null;

  const stop = (i: number): StopView => {
    const tile = route[i];
    const target = turn.canPlaceAt(i);
    const returnable = !!(tile && turn.canPutBack);
    // trails and journeys: the tile in hand dims every slot the server says it can't go in; a previewed discard dims
    // the slots of the wrong kind
    const tripMisfit = !!(
      trip &&
      focus &&
      !tile &&
      (hand && turn.openSlots && turn.myTurn ? !turn.openSlots.includes(i) : !tripKindFits(trip, focus, i))
    );
    return {
      tile,
      target,
      onClick: target
        ? () => swap(i)
        : returnable
          ? () => putBack(i, turn.discardTarget ?? "Discard1")
          : undefined,
      borders: !!(focus && tile && focus.bordersISOs.includes(tile.iso)),
      misfit: trip ? tripMisfit : !!(focus && slots && !turn.fitsAt(focus, i)),
      label: trip ? (tile ? tripLabel(trip, i) : slotHint(trip, i)) : slots ? slotLabel(slots, i) : `Stop ${i + 1}`,
      locked: !!(trip && weather && trip.slots[i]?.day === weather.day),
      returnable,
    };
  };

  if (props.variant === "row" && trip) {
    return <TripBoard tileWidth={props.tileWidth} gap={props.gap} stop={stop} />;
  }

  if (props.variant === "row" && slots) {
    return <DayBoard tileWidth={props.tileWidth} gap={props.gap} stop={stop} />;
  }

  const days = slots ? tripDays(slots) : null;

  const items = route.map((_, i) => {
    const s = stop(i);
    const prev = i > 0 ? route[i - 1] : null;

    let link = null;
    let heading: ReactNode = null;
    let item;
    switch (props.variant) {
      case "row":
        link = i > 0 && <BorderLink a={prev} b={s.tile} orientation="h" size={props.gap} />;
        item = (
          <Tile
            tile={s.tile}
            width={props.tileWidth}
            index={i}
            states={[s.target && "target", s.borders && "borders", s.misfit && "misfit", s.locked && "locked", s.returnable && "can"]}
            label={s.label}
            title={s.tile ? `${i + 1}. ${s.tile.name}` : `${s.label} (empty)`}
            onClick={s.onClick}
          />
        );
        break;
      case "strip":
        link = i > 0 && <BorderLink a={prev} b={s.tile} orientation="strip" />;
        item = (
          <TilePill
            tile={s.tile}
            index={i}
            target={s.target}
            borders={s.borders}
            misfit={s.misfit}
            label={trip ? tripShort(trip, i) : slots ? slotShort(slots, i) : undefined}
            onClick={s.onClick}
          />
        );
        break;
      case "list": {
        link = i > 0 && <BorderLink a={prev} b={s.tile} orientation="v" compact={props.compact} />;
        const day = days?.find((d) => d.first === i);
        const tripDay = trip ? tripDayGroups(trip).find((d) => d.first === i) : null;
        if (day) {
          heading = <DayHeading day={day} />;
        } else if (trip && tripDay) {
          heading = <TripDayHeading day={tripDay} name={tripDayName(trip, tripDay)} locked={weather?.day === tripDay.day} />;
        }
        item = (
          <RouteStop
            tile={s.tile}
            index={i}
            target={s.target}
            borders={s.borders}
            misfit={s.misfit}
            hand={hand}
            label={
              trip
                ? kindName(trip.slots[i].kind)
                : slots
                  ? slots[i] === DaySlot.Am
                    ? "AM"
                    : slots[i] === DaySlot.Pm
                      ? "PM"
                      : "Day"
                  : undefined
            }
            onClick={s.onClick}
          />
        );
        break;
      }
    }

    return (
      <Fragment key={i}>
        {link}
        {heading}
        {item}
      </Fragment>
    );
  });

  switch (props.variant) {
    case "row":
      return <div className="route-row">{items}</div>;
    case "strip":
      return props.direction === "vertical" ? (
        <div className="vstrip">
          <div className="strip">{items}</div>
        </div>
      ) : (
        <div className="strip">{items}</div>
      );
    case "list":
      return <div className={`route-list ${props.compact ? "compact" : ""}`}>{items}</div>;
  }
}

/** A trail day's stage names, a journey day's city, or "Travel day". */
function tripDayName(trip: NonNullable<ReturnType<typeof useTurn>["trip"]>, day: TripDayGroup): string {
  if (day.travel) {
    return "Travel day";
  }
  if (!isTrail(trip)) {
    return day.leg ? trip.sections[day.leg - 1] : "";
  }
  return "";
}

function TripDayHeading({ day, name, locked }: { day: TripDayGroup; name: string; locked: boolean }) {
  return (
    <div className={`day-heading ${day.travel ? "travel" : ""} ${locked ? "locked" : ""}`}>
      Day {day.day}
      {name && <span>{name}</span>}
      {locked && <span className="locked-note">Locked by weather</span>}
    </div>
  );
}

/**
 * A trail or journey as a board: one column per day, its slots top to bottom. Links run down a day and from the end of
 * one day to the start of the next. The day the weather has locked is shaded.
 */
function TripBoard({ tileWidth, gap, stop }: { tileWidth: number; gap: number; stop(i: number): StopView }) {
  const { route, trip, weather } = useTurn();
  const days = tripDayGroups(trip!);
  const rows = Math.max(...days.map((d) => d.last - d.first + 1));
  const column = (d: number) => 1 + 2 * d;
  const row = (k: number) => 2 + 2 * k;

  const style = {
    gridTemplateColumns: `${tileWidth}px repeat(${days.length - 1}, ${gap}px ${tileWidth}px)`,
    gridTemplateRows: `auto repeat(${rows - 1}, var(--db-w) 12px) var(--db-w)`,
    "--db-w": `${tileWidth}px`,
  } as CSSProperties;

  return (
    <div className="day-board trip-board" style={style}>
      {days.map((day, d) => {
        const prev = d > 0 ? days[d - 1] : null;
        const locked = weather?.day === day.day;
        const name = tripDayName(trip!, day);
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
                    <Tile
                      tile={s.tile}
                      width={tileWidth}
                      states={[s.target && "target", s.borders && "borders", s.misfit && "misfit", s.locked && "locked", s.returnable && "can"]}
                      label={s.label}
                      title={
                        s.returnable
                          ? `${tripLabel(trip!, i)}: ${s.tile!.name}. Your route can't be finished: put this back on a pile`
                          : s.tile
                            ? `${tripLabel(trip!, i)}: ${s.tile.name}`
                            : `${tripLabel(trip!, i)} (empty)`
                      }
                      onClick={s.onClick}
                      index={i}
                    />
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

function DayHeading({ day }: { day: TripDay }) {
  return (
    <div className={`day-heading ${day.full ? "full" : ""}`}>
      Day {day.day}
      <span>{day.full ? "Full day" : "Morning · afternoon"}</span>
    </div>
  );
}

/**
 * The destination route as a board: one column per day, the morning above the afternoon and a full day as one tall
 * tile. Links run morning → afternoon inside a day, and from the end of one day to the start of the next between them.
 */
function DayBoard({ tileWidth, gap, stop }: { tileWidth: number; gap: number; stop(i: number): StopView }) {
  const { route, slots } = useTurn();
  const days = tripDays(slots!);
  const column = (d: number) => 2 + 2 * d;

  const tile = (s: StopView, i: number, tall?: boolean) => (
    <Tile
      tile={s.tile}
      width={tileWidth}
      tall={tall}
      states={[s.target && "target", s.borders && "borders", s.misfit && "misfit"]}
      label={s.label}
      title={s.tile ? `${s.label}: ${s.tile.name}` : `${s.label} (empty)`}
      onClick={s.onClick}
      index={i}
    />
  );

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
                <BorderLink a={route[prev.last]} b={route[day.first]} orientation="h" size={gap} />
              </div>
            )}
            {day.full ? (
              <div className="db-cell" style={{ gridColumn: column(d), gridRow: "2 / span 3" }}>
                {tile(stop(day.first), day.first, true)}
              </div>
            ) : (
              <>
                <div className="db-cell" style={{ gridColumn: column(d), gridRow: 2 }}>
                  {tile(stop(day.first), day.first)}
                </div>
                <div className="db-mid" style={{ gridColumn: column(d), gridRow: 3 }}>
                  <BorderLink a={route[day.first]} b={route[day.last]} orientation="vs" />
                </div>
                <div className="db-cell" style={{ gridColumn: column(d), gridRow: 4 }}>
                  {tile(stop(day.last), day.last)}
                </div>
              </>
            )}
          </Fragment>
        );
      })}
    </div>
  );
}
