import { Fragment, type CSSProperties, type ReactNode } from "react";
import { DaySlot, type Tile as TileType } from "../../api/types";
import { slotLabel, slotShort, tripDays, type TripDay } from "../destination";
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
  const { swap } = useGameActions();
  const { route, hand, slots } = turn;
  const { peek } = usePeek();
  // the tile you hold, or the discard top you are previewing: stops it borders light up, slots it can't fill dim
  const focus = hand ?? peek?.tile ?? null;

  const stop = (i: number): StopView => {
    const tile = route[i];
    const target = turn.canPlaceAt(i);
    return {
      tile,
      target,
      onClick: target ? () => swap(i) : undefined,
      borders: !!(focus && tile && focus.bordersISOs.includes(tile.iso)),
      misfit: !!(focus && slots && !turn.fitsAt(focus, i)),
      label: slots ? slotLabel(slots, i) : `Stop ${i + 1}`,
    };
  };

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
            states={[s.target && "target", s.borders && "borders"]}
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
            label={slots ? slotShort(slots, i) : undefined}
            onClick={s.onClick}
          />
        );
        break;
      case "list": {
        link = i > 0 && <BorderLink a={prev} b={s.tile} orientation="v" compact={props.compact} />;
        const day = days?.find((d) => d.first === i);
        if (day) {
          heading = <DayHeading day={day} />;
        }
        item = (
          <RouteStop
            tile={s.tile}
            index={i}
            target={s.target}
            borders={s.borders}
            misfit={s.misfit}
            hand={hand}
            label={slots ? (slots[i] === DaySlot.Am ? "AM" : slots[i] === DaySlot.Pm ? "PM" : "Day") : undefined}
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
