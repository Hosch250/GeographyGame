import type { CSSProperties, ReactNode } from "react";
import type { Tile as TileType } from "../../api/types";
import { placeInfo } from "../geo/geo";
import { Locator } from "../geo/Locator";
import { useGame } from "../hooks/GameSessionContext";
import { useHoverIso } from "../hooks/useHoverIso";

export type TileState = "can" | "target" | "inHand" | "stacked" | "borders" | "peek";

const STATE_CLASS: Record<TileState, string> = {
  can: "can",
  target: "target",
  inHand: "in-hand",
  stacked: "stacked",
  borders: "borders",
  peek: "peek",
};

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

/** Longer names get smaller type so they fit in two or three lines. */
const nameSize = (name: string) => (name.length > 20 ? 0.72 : name.length > 14 ? 0.84 : name.length > 9 ? 0.98 : 1.12);

/**
 * The single tile renderer: a face-up place, the deck's back, or an empty slot. Size classes follow `width`.
 * A face leads with where the place is (a locator map) and its full name; there is no ISO code.
 */
export function Tile({ tile, width, index, variant, states = [], label, title, onClick }: Props) {
  const { tileSet } = useGame();
  const kind = variant ?? (tile ? "face" : "empty");
  const { highlighted, hoverProps } = useHoverIso(kind === "face" ? tile?.iso : null);

  const info = tile && kind === "face" ? placeInfo(tileSet, tile) : undefined;
  const size = width < 60 ? "sm xs" : width < 84 ? "sm" : "";
  const classes = [
    "tile",
    kind === "face" ? size : kind,
    info?.transport ? "link" : "",
    ...states.filter((s): s is TileState => !!s).map((s) => STATE_CLASS[s]),
    highlighted ? "hl" : "",
  ].join(" ");

  const style = {
    "--w": `${width}px`,
    "--band": info?.subregion.color,
    "--name": info ? `${nameSize(info.name)}em` : undefined,
  } as CSSProperties;

  let content: ReactNode;
  if (kind === "back") {
    content = (
      <div className="back-art">
        <Compass />
      </div>
    );
  } else if (kind === "empty" || !tile || !info) {
    content = <span>{label ?? "Empty"}</span>;
  } else {
    content = (
      <>
        <div className="t-band">
          <span>{info.subregion.name}</span>
          {index != null && <b>{index + 1}</b>}
        </div>
        <div className="t-map">
          <Locator tile={tile} />
        </div>
        <div className="t-name">{info.name}</div>
        <div className="t-foot">{info.transport ? `Links ${info.borders} ${info.borders === 1 ? "country" : "countries"}` : `${info.borders} ${info.borders === 1 ? "border" : "borders"}`}</div>
      </>
    );
  }

  const tooltip = title ?? (info ? `${info.name}${info.subregion.name ? ` · ${info.subregion.name}` : ""}` : undefined);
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
