import { useGame } from "../../hooks/GameSessionContext";
import { useTurn } from "../../hooks/useTurn";

/** Trails and journeys: the weather in play, and when it clears. */
export function WeatherNote({ compact }: { compact?: boolean }) {
  const game = useGame();
  const { weather, hand, canDraw, meIndex } = useTurn();
  // you just drew it: the instruction says so, and asks you to draw again
  if (!weather || (weather.player === meIndex && !hand && canDraw)) {
    return null;
  }
  const who = game.players[weather.player];
  const until = who?.isMe ? "your next turn" : `${who?.name ?? "its drawer"}'s next turn`;
  return compact ? (
    <span className="hint-weather">⛈ Day {weather.day} locked · </span>
  ) : (
    <div className="hd-warn hd-weather">
      ⛈ {weather.tile.name}: day {weather.day} is locked for everyone until {until}.
    </div>
  );
}
