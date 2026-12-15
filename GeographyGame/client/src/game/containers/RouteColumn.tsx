import type { ReactNode } from "react";
import { CollapseToggle } from "../primitives/CollapseToggle";
import { Route } from "../route/Route";

type Props = {
  open: boolean;
  onToggle(): void;
  /** Shown above the route when open (desktop: the player stack). */
  header?: ReactNode;
  /** Shown above the strip when slim (desktop: player avatars). */
  slimHeader?: ReactNode;
};

/** Left itinerary column: the stop list when open, a slim vertical strip when collapsed. Collapses to the left. */
export function RouteColumn({ open, onToggle, header, slimHeader }: Props) {
  if (!open) {
    return (
      <div className="rcol slim glass" aria-label="Your route">
        <CollapseToggle open={false} direction="left" onToggle={onToggle} label="route" />
        {slimHeader}
        <Route variant="strip" direction="vertical" />
      </div>
    );
  }

  return (
    <div className="rcol glass" aria-label="Your route">
      {header && <div className="rcol-players">{header}</div>}
      <div className="rcol-head">
        <h3>Your route</h3>
        <CollapseToggle open direction="left" onToggle={onToggle} label="route" size="sm" />
      </div>
      <Route variant="list" />
    </div>
  );
}
