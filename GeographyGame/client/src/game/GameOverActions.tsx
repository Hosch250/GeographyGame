import { Link } from "react-router-dom";
import { AddFriends } from "../friends/AddFriends";
import { useGame } from "./hooks/GameSessionContext";
import { usePlayAgain } from "./hooks/usePlayAgain";

/** The final board's way on: a new game on the same deck, or back to the lobby, and the other players to befriend. */
export function GameOverActions({ compact }: { compact?: boolean }) {
  const game = useGame();
  const { playAgain, starting } = usePlayAgain(game.tileSet, game.mode, game.isPrivate, game.goalsOn);
  const inGame = game.players.some((p) => p.isMe);
  return (
    <div className={`over-acts ${compact ? "compact" : ""}`}>
      <button type="button" className="btn primary" disabled={starting} onClick={playAgain}>
        {inGame ? "Play again" : "Play this deck"}
      </button>
      <Link className="btn" to="/">
        Lobby
      </Link>
      {inGame && !compact && <AddFriends gameId={game.id} />}
    </div>
  );
}
