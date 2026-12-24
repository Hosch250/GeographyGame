import { Fragment, type ReactNode } from "react";
import { DaySlot } from "../../api/types";
import { slotShort, tripDays } from "../destination";
import { useTurn } from "../hooks/useTurn";
import { BorderLink } from "../pieces/BorderLink";
import { Tile } from "../pieces/Tile";
import { TilePill } from "../pieces/TilePill";
import { kindName, trailStageBounds, tripDayGroups, tripDayName, tripShort } from "../trip";
import { DayBoard } from "./DayBoard";
import { DayHeading, TripDayHeading } from "./DayHeadings";
import { RouteStop } from "./RouteStop";
import { TrailStages } from "./TrailStages";
import { TripBoard } from "./TripBoard";
import { stopStates, useStops } from "./useStops";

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
  const { route, hand, slots, trip, weather } = useTurn();
  const stop = useStops();

  if (props.variant === "row" && trip) {
    return (
      <>
        <TrailStages trip={trip} tiles={route} />
        <TripBoard tileWidth={props.tileWidth} gap={props.gap} stop={stop} />
      </>
    );
  }

  if (props.variant === "row" && slots) {
    return <DayBoard tileWidth={props.tileWidth} gap={props.gap} stop={stop} />;
  }

  const days = slots ? tripDays(slots) : null;
  const bounds = trip ? trailStageBounds(trip, route) : undefined;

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
            states={stopStates(s)}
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
          heading = <TripDayHeading day={tripDay} name={tripDayName(trip, tripDay, bounds)} locked={weather?.day === tripDay.day} />;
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
          <div className="strip" tabIndex={0} role="group" aria-label="Route">{items}</div>
        </div>
      ) : (
        <div className="strip" tabIndex={0} role="group" aria-label="Route">{items}</div>
      );
    case "list":
      return (
        <>
          {trip && !props.compact && <TrailStages trip={trip} tiles={route} />}
          <div className={`route-list ${props.compact ? "compact" : ""}`}>{items}</div>
        </>
      );
  }
}
