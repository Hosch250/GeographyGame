import { Fragment } from "react";
import { useGameActions } from "../hooks/useGameActions";
import { usePeek } from "../hooks/usePeek";
import { useTurn } from "../hooks/useTurn";
import { BorderLink } from "../pieces/BorderLink";
import { Tile } from "../pieces/Tile";
import { TilePill } from "../pieces/TilePill";
import { RouteStop } from "./RouteStop";

type Props =
  | { variant: "row"; tileWidth: number; gap: number }
  | { variant: "strip"; direction?: "horizontal" | "vertical" }
  | { variant: "list"; compact?: boolean };

/**
 * The player's 10 stops with a border link between each pair. Shared logic lives here;
 * the variant only picks the item (tile, pill, stop) and how the link is drawn.
 */
export function Route(props: Props) {
  const turn = useTurn();
  const { swap } = useGameActions();
  const { route, hand } = turn;
  const { peek } = usePeek();
  // the tile you hold, or the discard top you are previewing: stops it borders light up
  const focus = hand ?? peek?.tile ?? null;

  const items = route.map((tile, i) => {
    const target = turn.canPlaceAt(i);
    const onClick = target ? () => swap(i) : undefined;
    const prev = i > 0 ? route[i - 1] : null;
    const borders = !!(focus && tile && focus.bordersISOs.includes(tile.iso));

    let link = null;
    let item;
    switch (props.variant) {
      case "row":
        link = i > 0 && <BorderLink a={prev} b={tile} orientation="h" size={props.gap} />;
        item = (
          <Tile
            tile={tile}
            width={props.tileWidth}
            index={i}
            states={[target && "target", borders && "borders"]}
            label={`Stop ${i + 1}`}
            title={tile ? `${i + 1}. ${tile.name}` : `Stop ${i + 1} (empty)`}
            onClick={onClick}
          />
        );
        break;
      case "strip":
        link = i > 0 && <BorderLink a={prev} b={tile} orientation="strip" />;
        item = <TilePill tile={tile} index={i} target={target} borders={borders} onClick={onClick} />;
        break;
      case "list":
        link = i > 0 && <BorderLink a={prev} b={tile} orientation="v" compact={props.compact} />;
        item = <RouteStop tile={tile} index={i} target={target} borders={borders} hand={hand} onClick={onClick} />;
        break;
    }

    return (
      <Fragment key={i}>
        {link}
        {item}
      </Fragment>
    );
  });

  switch (props.variant) {
    case "row":
      return <div className="route-row">{items}</div>;
    case "strip":
      return props.direction === "vertical" ? (
        <div className="vstrip">
          <div className="strip">{items}</div>
        </div>
      ) : (
        <div className="strip">{items}</div>
      );
    case "list":
      return <div className={`route-list ${props.compact ? "compact" : ""}`}>{items}</div>;
  }
}
