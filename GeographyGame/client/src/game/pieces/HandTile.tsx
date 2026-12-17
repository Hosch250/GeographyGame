import { useTurn } from "../hooks/useTurn";
import { Tile } from "./Tile";

/**
 * The tile in your hand, floating; flips in whenever a new tile arrives. With an empty hand it shows the
 * "No tile in hand" placeholder, even while you preview a discard: the previewed pile is outlined instead, so
 * the preview never looks like a tile you hold.
 */
export function HandTile({ width }: { width: number }) {
  const { hand } = useTurn();

  if (hand) {
    return (
      <div className="hand-flip" key={hand.iso}>
        <Tile tile={hand} width={width} states={["inHand"]} />
      </div>
    );
  }

  return (
    <Tile
      variant="empty"
      width={width}
      label={
        <>
          No tile
          <br />
          in hand
        </>
      }
      title="No tile in hand"
    />
  );
}
