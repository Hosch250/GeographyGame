import { CollapseToggle } from "../primitives/CollapseToggle";
import { Route } from "../route/Route";

type Props = {
  open: boolean;
  onToggle(): void;
  tileWidth: number;
  gap: number;
  /** Half desktop's raised tile-tray look instead of a glass panel. */
  tray?: boolean;
};

/** Bottom route: full tiles when open, a strip of small cards when collapsed. Collapses downward. */
export function RouteDock({ open, onToggle, tileWidth, gap, tray }: Props) {
  return (
    <div className={`dock ${tray ? "tray" : "glass"} ${open ? "" : "min"}`} aria-label="Your route">
      {open ? <Route variant="row" tileWidth={tileWidth} gap={gap} /> : <Route variant="strip" />}
      <CollapseToggle open={open} direction="down" onToggle={onToggle} label="route" />
    </div>
  );
}
