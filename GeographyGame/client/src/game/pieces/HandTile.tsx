import { useTurn } from "../hooks/useTurn";
import { Tile } from "./Tile";

/** The tile in your hand, floating, or the "No tile in hand" placeholder. */
export function HandTile({ width }: { width: number }) {
  const { hand } = useTurn();
  return hand ? (
    <Tile tile={hand} width={width} states={["inHand"]} />
  ) : (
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
