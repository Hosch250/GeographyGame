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

/** How a link between `a` and `b` looks and reads: ok, bad, or none while a stop is still empty. */
function linkOf(a: Tile | null, b: Tile | null) {
  const known = !!(a && b);
  const ok = borders(a, b);
  return {
    state: !known ? "none" : ok ? "ok" : "bad",
    title: !known ? "Empty stop" : `${a!.name} ${ok ? "borders" : "does not border"} ${b!.name}`,
    text: !known ? "Empty stop" : ok ? "Shares a border" : "No shared border",
  };
}

/** Solid green when `a` borders `b`, dashed red when it does not, dashed grey while a stop is still empty. */
export function BorderLink({ a, b, orientation, size = 20, compact }: Props) {
  const { state, title, text } = linkOf(a, b);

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

type ElbowProps = {
  a: Tile | null;
  b: Tile | null;
  /** The gap the link crosses. */
  width: number;
  height: number;
  /** Where it leaves `a`'s side and meets `b`'s, from the top. */
  fromY: number;
  toY: number;
};

/**
 * A link between two tiles in neighbouring columns at different heights, as from one day's afternoon to the next
 * day's morning: out of `a`'s side, along the middle of the gap, and into `b`'s side. Coloured as BorderLink.
 */
export function ElbowLink({ a, b, width, height, fromY, toY }: ElbowProps) {
  const { state, title } = linkOf(a, b);
  const mid = width / 2;
  return (
    <svg className={`link elbow ${state}`} width={width} height={height} role="img" aria-label={title}>
      <title>{title}</title>
      <path d={`M-2 ${fromY}H${mid}V${toY}H${width + 2}`} />
    </svg>
  );
}
