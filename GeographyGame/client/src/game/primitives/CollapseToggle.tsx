import { IconButton, type IconName } from "./IconButton";

/** The direction the panel moves when it collapses. */
export type CollapseDirection = "left" | "down" | "up";

const ICON: Record<CollapseDirection, { open: IconName; closed: IconName }> = {
  // route column: collapses to the left, expands to the right
  left: { open: "collapse-left", closed: "expand-right" },
  // route dock/tray and mobile sheet: collapse downward, expand upward
  down: { open: "collapse-down", closed: "expand-up" },
  // activity panel: expands downward, collapses upward
  up: { open: "collapse-up", closed: "expand-down" },
};

type Props = {
  open: boolean;
  direction: CollapseDirection;
  onToggle(): void;
  /** What the panel holds, for the button title ("Collapse route"). */
  label: string;
  size?: "sm" | "md";
};

/** The one collapse control every collapsible panel uses. */
export function CollapseToggle({ open, direction, onToggle, label, size }: Props) {
  return (
    <IconButton
      icon={open ? ICON[direction].open : ICON[direction].closed}
      title={`${open ? "Collapse" : "Expand"} ${label}`}
      onClick={onToggle}
      size={size}
      expanded={open}
    />
  );
}
