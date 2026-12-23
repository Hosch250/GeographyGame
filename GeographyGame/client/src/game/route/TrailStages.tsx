import type { Route } from "../../api/types";
import type { CSSProperties } from "react";
import { isTrail, stageColor } from "../trip";

/**
 * A trail's stages in the order the route must take them, and the rule that orders them. Only for trails with more
 * than one stage: a journey's legs are fixed to their days and named in the day headings.
 */
export function TrailStages({ trip }: { trip: Route }) {
  if (!isTrail(trip) || trip.sections.length < 2) {
    return null;
  }
  return (
    <div className="trail-stages" aria-label="Stages in order">
      <h4>Stages, in order</h4>
      <ol>
        {trip.sections.map((name, i) => (
          <li key={name}>
            <b style={{ "--stage": stageColor(i + 1) } as CSSProperties}>{i + 1}</b> {name}
          </li>
        ))}
      </ol>
      <p>
        Stages go in order: no place can come before one from an earlier stage, and a place can link only to its own stage and
        the next. Places marked “any stage” fit in any of them.
      </p>
    </div>
  );
}
