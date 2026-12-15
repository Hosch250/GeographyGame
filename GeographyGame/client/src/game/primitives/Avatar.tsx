import type { CSSProperties, ReactNode } from "react";
import { initialOf, playerColor } from "../players/colors";

type Props = {
  name: string;
  index: number;
  size?: "sm" | "md" | "lg";
  turn?: boolean;
  title?: string;
  badge?: ReactNode;
};

/** Initial in a circle of the player's colour; `turn` adds the pulsing ring. */
export function Avatar({ name, index, size = "md", turn, title, badge }: Props) {
  return (
    <span
      className={`av ${size === "md" ? "" : size} ${turn ? "turn" : ""}`}
      style={{ "--pc": playerColor(index) } as CSSProperties}
      title={title}
      aria-label={title ?? name}
    >
      {initialOf(name, index)}
      {badge != null && <span className="badge">{badge}</span>}
    </span>
  );
}
