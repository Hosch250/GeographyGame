import { usePeek } from "../hooks/usePeek";
import { useTurn } from "../hooks/useTurn";
import { Tile } from "./Tile";

/**
 * The tile in your hand, floating; flips in whenever a new tile arrives. With an empty hand it previews the
 * discard you are hovering, or shows the "No tile in hand" placeholder.
 */
export function HandTile({ width }: { width: number }) {
  const { hand } = useTurn();
  const { peek } = usePeek();

  if (hand) {
    return (
      <div className="hand-flip" key={hand.iso}>
        <Tile tile={hand} width={width} states={["inHand"]} />
      </div>
    );
  }

  if (peek) {
    return <Tile tile={peek.tile} width={width} states={["peek"]} title={`Top of Discard ${peek.pile + 1}`} />;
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
