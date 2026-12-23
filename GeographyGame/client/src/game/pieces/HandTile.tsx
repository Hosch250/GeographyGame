import { useTurn } from "../hooks/useTurn";
import { Tile } from "./Tile";
import { WeatherCard } from "./WeatherCard";

/**
 * The tile in your hand, floating; flips in whenever a new tile arrives. With an empty hand it shows the
 * "No tile in hand" placeholder, even while you preview a discard: the previewed pile is outlined instead, so
 * the preview never looks like a tile you hold.
 * Weather you drew stays in your hand area until your next turn, when it clears: on its own while you draw again,
 * then pinned to the corner of the tile you drew after it.
 */
export function HandTile({ width }: { width: number }) {
  const { hand, weather, meIndex, finished } = useTurn();
  const held = weather && weather.player === meIndex && !finished ? weather : null;

  if (hand) {
    return (
      <div className={held ? "hand-with-weather" : undefined}>
        <div className="hand-flip" key={hand.iso}>
          <Tile tile={hand} width={width} states={["inHand"]} />
        </div>
        {held && <WeatherCard weather={held} width={Math.max(30, Math.round(width * 0.42))} small />}
      </div>
    );
  }

  if (held) {
    return (
      <div className="hand-flip" key={held.tile.iso}>
        <WeatherCard weather={held} width={width} />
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
