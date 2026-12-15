import type { CSSProperties, ReactNode } from "react";
import type { Tile as TileType } from "../../api/types";
import { useHoverIso } from "../hooks/useHoverIso";
import { displayCode, regionOf } from "../regions";

export type TileState = "can" | "target" | "inHand" | "stacked";

const STATE_CLASS: Record<TileState, string> = { can: "can", target: "target", inHand: "in-hand", stacked: "stacked" };

type Props = {
  tile?: TileType | null;
  width: number;
  /** Route position (0-based); printed as a 1-based number in the band. */
  index?: number;
  variant?: "face" | "back" | "empty";
  states?: (TileState | false | null | undefined)[];
  /** Text inside an empty slot. */
  label?: ReactNode;
  title?: string;
  onClick?(): void;
};

const Compass = () => (
  <svg viewBox="0 0 40 40" aria-hidden="true">
    <circle cx="20" cy="20" r="17" fill="none" stroke="currentColor" strokeWidth="1.5" opacity=".6" />
    <path d="M20 4l4 16-4 16-4-16z" fill="#ffb547" />
    <path d="M4 20l16-4 16 4-16 4z" fill="currentColor" opacity=".55" />
    <circle cx="20" cy="20" r="2.5" fill="#14233a" />
  </svg>
);

/** The single tile renderer: a face-up place, the deck's back, or an empty slot. Size classes follow `width`. */
export function Tile({ tile, width, index, variant, states = [], label, title, onClick }: Props) {
  const kind = variant ?? (tile ? "face" : "empty");
  const { highlighted, hoverProps } = useHoverIso(kind === "face" ? tile?.iso : null);

  const size = width < 60 ? "sm xs" : width < 80 ? "sm" : "";
  const classes = [
    "tile",
    kind === "face" ? size : kind,
    ...states.filter((s): s is TileState => !!s).map((s) => STATE_CLASS[s]),
    highlighted ? "hl" : "",
  ].join(" ");

  const region = tile ? regionOf(tile.iso) : undefined;
  const style = { "--w": `${width}px`, "--band": region?.color } as CSSProperties;

  let content: ReactNode;
  if (kind === "back") {
    content = <div className="back-art"><Compass /></div>;
  } else if (kind === "empty" || !tile) {
    content = <span>{label ?? "Empty"}</span>;
  } else {
    content = (
      <>
        <div className="t-band">
          <span>{region!.name}</span>
          {index != null && <b>{index + 1}</b>}
        </div>
        <div className="t-code">{displayCode(tile.iso)}</div>
        <div className="t-name">{tile.name}</div>
      </>
    );
  }

  const tooltip = title ?? tile?.name;
  if (onClick) {
    return (
      <button type="button" className={classes} style={style} title={tooltip} onClick={onClick} {...hoverProps}>
        {content}
      </button>
    );
  }

  return (
    <div className={classes} style={style} title={tooltip} {...hoverProps}>
      {content}
    </div>
  );
}
