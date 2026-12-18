import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { GameState } from "../api/types";
import { GameInProgress } from "./GameInProgress";
import { GameSessionContext } from "./hooks/GameSessionContext";
import { useGameSession } from "./hooks/useGameSession";
import { GameMap } from "./map/GameMap";
import { Brand } from "./primitives/Brand";
import { GlassPanel } from "./primitives/GlassPanel";
import { WaitingRoom } from "./states/WaitingRoom";
import GameOver from "./GameOver";
import "./game.css";

function Message({ title, text }: { title: string; text: string }) {
  return (
    <>
      <GameMap />
      <GlassPanel className="center-card">
        <Brand />
        <div>
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
      </GlassPanel>
    </>
  );
}

export default function GamePage() {
  const { gameId } = useParams();
  const session = useGameSession(gameId!);
  const { game, loadError, actionError, clearActionError } = session;

  useEffect(() => {
    if (!actionError) {
      return;
    }
    const timer = setTimeout(clearActionError, 5000);
    return () => clearTimeout(timer);
  }, [actionError, clearActionError]);

  let content;
  if (!game) {
    content = loadError ? (
      <Message
        title={loadError.status === 404 ? "Game not found" : "Could not load the game"}
        text={loadError.status === 404 ? "Check the link, or start a new game from the lobby." : loadError.message}
      />
    ) : (
      <Message title="Loading game…" text="Fetching the latest state." />
    );
  } else {
    content = (
      <GameSessionContext.Provider value={{ game, log: session.log, busy: session.busy, run: session.run }}>
        {game.gameState === GameState.NotStarted ? <WaitingRoom /> : <GameInProgress />}
        {/* keyed so Play again starts the next game fresh */}
        <GameOver key={game.id} game={game} />
      </GameSessionContext.Provider>
    );
  }

  return (
    <div className="gg">
      {content}
      {session.actionError && (
        <div className="toast game-toast" role="alert" onClick={session.clearActionError}>
          {session.actionError}
        </div>
      )}
    </div>
  );
}
