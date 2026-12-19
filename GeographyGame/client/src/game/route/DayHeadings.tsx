import type { TripDay } from "../destination";
import type { TripDayGroup } from "../trip";

/** A destination day's heading in the route list: full, or morning and afternoon. */
export function DayHeading({ day }: { day: TripDay }) {
  return (
    <div className={`day-heading ${day.full ? "full" : ""}`}>
      Day {day.day}
      <span>{day.full ? "Full day" : "Morning · afternoon"}</span>
    </div>
  );
}

/** A trail or journey day's heading in the route list, with its name and whether the weather has locked it. */
export function TripDayHeading({ day, name, locked }: { day: TripDayGroup; name: string; locked: boolean }) {
  return (
    <div className={`day-heading ${day.travel ? "travel" : ""} ${locked ? "locked" : ""}`}>
      Day {day.day}
      {name && <span>{name}</span>}
      {locked && <span className="locked-note">Locked by weather</span>}
    </div>
  );
}
