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
  target: boolean;
  /** This stop borders the tile in hand. */
  borders?: boolean;
  /** The tile in hand, for the "⇄ name" swap hint. */
  hand: Tile | null;
  /** Destination games: the held tile doesn't fit this slot. */
  misfit?: boolean;
  /** Replaces the stop number, e.g. "AM" under a day heading. */
  label?: string;
  onClick?(): void;
};

/** One row of the itinerary list: number, locator map, name, subregion and the swap hint. */
export function RouteStop({ tile, index, target, borders, hand, misfit, label, onClick }: Props) {
  const game = useGame();
  const { highlighted, hoverProps } = useHoverIso(tile?.iso);
  const info = tile ? gamePlaceInfo(game, tile) : undefined;
  const [, openPlace] = usePlaceParam();
  const longPress = useLongPress(tile && !game.destination ? () => openPlace(tile.iso) : null);
  const handName = hand ? gamePlaceInfo(game, hand).name : "";
  const className = ["stop", tile ? "" : "empty", target ? "target" : "", borders ? "borders" : "", misfit ? "misfit" : "", highlighted ? "hl" : "", label ? "labelled" : ""].join(" ");
  const style = { "--band": info?.subregion.color } as CSSProperties;

  const content = (
    <>
      <div className="stop-n">{label ?? index + 1}</div>
      <div className={`stop-map ${info?.transport ? "link" : ""}`}>{tile ? <Locator tile={tile} /> : "—"}</div>
      <div className="stop-meta">
        <b>{info ? info.name : "Empty stop"}</b>
        <span>{info ? info.subregion.name : " "}</span>
      </div>
      <div className="stop-swap">{target && hand ? `${tile ? "⇄" : "+"} ${handName}` : borders ? "Borders" : ""}</div>
    </>
  );

  return onClick ? (
    <button type="button" className={className} style={style} onClick={onClick} {...hoverProps} {...longPress}>
      {content}
    </button>
  ) : (
    <div className={className} style={style} {...hoverProps} {...longPress}>
      {content}
    </div>
  );
}
