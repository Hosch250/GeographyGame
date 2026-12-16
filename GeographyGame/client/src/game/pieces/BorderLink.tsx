import type { CSSProperties } from "react";
import type { Tile } from "../../api/types";
import { borders } from "../route/borders";

type Props = {
  a: Tile | null;
  b: Tile | null;
  /** "vs": a short vertical link, between a morning and an afternoon on the day board. */
  orientation: "h" | "v" | "vs" | "strip";
  /** Width of a horizontal link: the gap between two tiles. */
  size?: number;
  /** Hides the text on a vertical link. */
  compact?: boolean;
};

/** Solid green when `a` borders `b`, dashed red when it does not, dashed grey while a stop is still empty. */
export function BorderLink({ a, b, orientation, size = 20, compact }: Props) {
  const known = !!(a && b);
  const ok = borders(a, b);
  const state = !known ? "none" : ok ? "ok" : "bad";
  const title = !known ? "Empty stop" : `${a!.name} ${ok ? "borders" : "does not border"} ${b!.name}`;
  const text = !known ? "Empty stop" : ok ? "Shares a border" : "No shared border";

  return (
    <div
      className={`link ${orientation} ${state} ${compact ? "compact" : ""}`}
      style={{ "--ls": `${size}px` } as CSSProperties}
      title={title}
      role="img"
      aria-label={title}
    >
      {orientation === "v" && !compact && <span>{text}</span>}
    </div>
  );
}
