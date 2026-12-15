import type { CSSProperties } from "react";
import type { Tile } from "../../api/types";
import { useLongPress } from "../../details/useLongPress";
import { usePlaceParam } from "../../details/usePlaceParam";
import { placeInfo } from "../geo/geo";
import { Locator } from "../geo/Locator";
import { useGame } from "../hooks/GameSessionContext";
import { useHoverIso } from "../hooks/useHoverIso";

type Props = {
  tile: Tile | null;
  index: number;
  target?: boolean;
  /** This stop borders the tile in hand. */
  borders?: boolean;
  onClick?(): void;
};

/** Small card used in collapsed route strips: the place's locator map and the stop number. The name is in the tooltip. */
export function TilePill({ tile, index, target, borders, onClick }: Props) {
  const { tileSet } = useGame();
  const { highlighted, hoverProps } = useHoverIso(tile?.iso);
  const info = tile ? placeInfo(tileSet, tile) : undefined;
  const [, openPlace] = usePlaceParam();
  const longPress = useLongPress(tile ? () => openPlace(tile.iso) : null);
  const className = ["pill", tile ? "" : "empty", info?.transport ? "link" : "", target ? "target" : "", borders ? "borders" : "", highlighted ? "hl" : ""].join(" ");
  const style = { "--band": info?.subregion.color } as CSSProperties;
  const title = tile && info ? `${index + 1}. ${info.name}` : `Stop ${index + 1} (empty)`;
  const content = (
    <>
      {tile ? <Locator tile={tile} className="pill-map" /> : <b>—</b>}
      <span>{index + 1}</span>
    </>
  );

  return onClick ? (
    <button type="button" className={className} style={style} title={title} aria-label={title} onClick={onClick} {...hoverProps} {...longPress}>
      {content}
    </button>
  ) : (
    <div className={className} style={style} title={title} {...hoverProps} {...longPress}>
      {content}
    </div>
  );
}
