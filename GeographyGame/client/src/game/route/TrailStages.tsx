import type { Route, Tile } from "../../api/types";
import type { CSSProperties } from "react";
import { isTrail, stageColor, stageName, trailBranch } from "../trip";

/**
 * A trail's stages in the order the route must take them, and the rule that orders them. Only for trails with more
 * than one stage: a journey's legs are fixed to their days and named in the day headings. On a trail that splits, the
 * branches are named until the route's tiles commit it to one; then only that branch's stage names show.
 */
export function TrailStages({ trip, tiles }: { trip: Route; tiles: (Tile | null)[] }) {
  if (!isTrail(trip) || trip.sections.length < 2) {
    return null;
  }
  const branches = trip.branches ?? [];
  const branch = trailBranch(trip, tiles);
  const chosen = branch != null ? branches[branch] : null;
  return (
    <div className="trail-stages" aria-label="Stages in order">
      <h4>Stages, in order</h4>
      <ol>
        {trip.sections.map((_, i) => (
          <li key={i}>
            <b style={{ "--stage": stageColor(i + 1) } as CSSProperties}>{i + 1}</b> {stageName(trip, i + 1, branch)}
          </li>
        ))}
      </ol>
      <p>
        Stages go in order: no place can come before one from an earlier stage, and a place can link only to its own stage and
        the next. Places marked “any stage” fit in any of them.
      </p>
      {branches.length > 1 &&
        (chosen ? (
          <p>
            Your route is on the {chosen.name} branch ({chosen.about}). The other branch&apos;s places don&apos;t link to it,
            so they won&apos;t fit in your route.
          </p>
        ) : (
          <p>
            The trail splits: {branches.map((b) => `${b.name} (${b.about})`).join(" or ")}. Once your route has a place on
            one branch, it stays on that branch: the other&apos;s places won&apos;t link to it.
          </p>
        ))}
    </div>
  );
}
