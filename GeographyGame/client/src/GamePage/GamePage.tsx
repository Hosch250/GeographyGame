import {
  useContext,
  useEffect,
  useState,
} from "react";
import { useParams } from "react-router-dom";
import type { Game } from "../types/types";
import { gameContext } from "../contexts/GameContext";
import GameInProgress from "./GameInProgress";
import GameNotStarted from "./GameNotStarted";

export default function GamePage() {
  const { gameId } = useParams();
  const { getGame } = useContext(gameContext);

  const GameState = {
    NotStarted: 0,
    InProgress: 1,
    Finished: 2,
  };

  const [game, updateGame] = useState<Game>();
  useEffect(() => {
    const fetchData = async () => {
      updateGame(await getGame(gameId!));
    };

    fetchData();
  }, [gameId, getGame]);
  return (
    <>
      {game && game.gameState === GameState.NotStarted && (
        <GameNotStarted game={game} />
      )}
      {game && game.gameState === GameState.InProgress && (
        <GameInProgress game={game} />
      )}
    </>
  );
}
