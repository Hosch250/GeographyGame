import { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { GameState, type Game } from "../types/types";
import { gameContext } from "../contexts/GameContext";
import GameInProgress from "./GameInProgress";
import GameNotStarted from "./GameNotStarted";
import GameFinished from "./GameFinished";
import * as signalR from "@microsoft/signalr";

export default function GamePage() {
  const { gameId } = useParams();
  const { getGame } = useContext(gameContext);

  const [game, updateGame] = useState<Game>();
  useEffect(() => {
    const fetchData = async () => {
      updateGame(await getGame(gameId!));
    };

    fetchData();
  }, [gameId, getGame]);

  useEffect(() => {
    const connection = new signalR.HubConnectionBuilder()
      .withUrl("/gameHub")
      .build();

    connection
      .start()
      .then(() => connection.send("JoinGame", gameId))
      .catch((err) => console.log("Error: " + err));

    connection.on("UpdateGame", async () => {
      updateGame(await getGame(gameId!));
    });

    return () => {
      connection.send("LeaveGame", gameId);
    };
  }, [gameId, getGame]);

  return (
    <>
      {game && game.gameState === GameState.NotStarted && (
        <GameNotStarted game={game} />
      )}
      {game && game.gameState === GameState.InProgress && (
        <GameInProgress game={game} />
      )}
      {game && game.gameState === GameState.Finished && (
        <GameFinished game={game} />
      )}
    </>
  );
}
