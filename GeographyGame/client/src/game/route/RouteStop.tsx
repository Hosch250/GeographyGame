import type { CSSProperties } from "react";
import type { Tile } from "../../api/types";
import { useHoverIso } from "../hooks/useHoverIso";
import { displayCode, regionOf } from "../regions";

type Props = {
  tile: Tile | null;
  index: number;
  target: boolean;
  /** The tile in hand, for the "⇄ XXX" swap hint. */
  hand: Tile | null;
  onClick?(): void;
};

/** One row of the itinerary list: number, code, name, region and the swap hint. */
export function RouteStop({ tile, index, target, hand, onClick }: Props) {
  const { highlighted, hoverProps } = useHoverIso(tile?.iso);
  const region = tile ? regionOf(tile.iso) : undefined;
  const className = ["stop", tile ? "" : "empty", target ? "target" : "", highlighted ? "hl" : ""].join(" ");
  const style = { "--band": region?.color } as CSSProperties;

  const content = (
    <>
      <div className="stop-n">{index + 1}</div>
      <div className="stop-code">{tile ? displayCode(tile.iso) : "—"}</div>
      <div className="stop-meta">
        <b>{tile ? tile.name : "Empty stop"}</b>
        <span>{region ? region.name : " "}</span>
      </div>
      <div className="stop-swap">{target && hand ? `${tile ? "⇄" : "+"} ${displayCode(hand.iso)}` : ""}</div>
    </>
  );

  return onClick ? (
    <button type="button" className={className} style={style} onClick={onClick} {...hoverProps}>
      {content}
    </button>
  ) : (
    <div className={className} style={style} {...hoverProps}>
      {content}
    </div>
  );
}
