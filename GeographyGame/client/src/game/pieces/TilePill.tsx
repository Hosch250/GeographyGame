import type { CSSProperties } from "react";
import type { Tile } from "../../api/types";
import { useLongPress } from "../../details/useLongPress";
import { usePlaceParam } from "../../details/usePlaceParam";
import { gamePlaceInfo } from "../geo/geo";
import { Locator } from "../geo/Locator";
import { useGame } from "../hooks/GameSessionContext";
import { useHoverIso } from "../hooks/useHoverIso";

type Props = {
  tile: Tile | null;
  index: number;
  target?: boolean;
  /** This stop borders the tile in hand. */
  borders?: boolean;
  /** Destination games: the held tile doesn't fit this slot. */
  misfit?: boolean;
  /** Replaces the stop number, e.g. "3 AM" on a destination route. */
  label?: string;
  onClick?(): void;
};

/** Small card used in collapsed route strips: the place's locator map and the stop number. The name is in the tooltip. */
export function TilePill({ tile, index, target, borders, misfit, label, onClick }: Props) {
  const game = useGame();
  const { highlighted, hoverProps } = useHoverIso(tile?.iso);
  const info = tile ? gamePlaceInfo(game, tile) : undefined;
  const [, openPlace] = usePlaceParam();
  const longPress = useLongPress(tile && !game.destination ? () => openPlace(tile.iso) : null);
  const number = label ?? `${index + 1}`;
  const className = ["pill", tile ? "" : "empty", info?.transport ? "link" : "", target ? "target" : "", borders ? "borders" : "", misfit ? "misfit" : "", highlighted ? "hl" : ""].join(" ");
  const style = { "--band": info?.subregion.color } as CSSProperties;
  const title = tile && info ? `${number}. ${info.name}` : `Stop ${number} (empty)`;
  const content = (
    <>
      {tile ? <Locator tile={tile} className="pill-map" /> : <b>—</b>}
      <span>{number}</span>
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
