import type { CSSProperties } from "react";
import type { Tile } from "../../api/types";
import { useHoverIso } from "../hooks/useHoverIso";
import { displayCode, regionOf } from "../regions";

type Props = {
  tile: Tile | null;
  index: number;
  target?: boolean;
  onClick?(): void;
};

/** Small card used in collapsed route strips. */
export function TilePill({ tile, index, target, onClick }: Props) {
  const { highlighted, hoverProps } = useHoverIso(tile?.iso);
  const className = ["pill", tile ? "" : "empty", target ? "target" : "", highlighted ? "hl" : ""].join(" ");
  const style = { "--band": tile ? regionOf(tile.iso).color : undefined } as CSSProperties;
  const title = tile ? `${index + 1}. ${tile.name}` : `Stop ${index + 1} (empty)`;
  const content = (
    <>
      <b>{tile ? displayCode(tile.iso) : "—"}</b>
      <span>{index + 1}</span>
    </>
  );

  return onClick ? (
    <button type="button" className={className} style={style} title={title} onClick={onClick} {...hoverProps}>
      {content}
    </button>
  ) : (
    <div className={className} style={style} title={title} {...hoverProps}>
      {content}
    </div>
  );
}
