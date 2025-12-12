import {
  List,
  ListItem,
  ListItemText,
  Stack,
} from "@mui/material";
import { useEffect, useState } from "react";
import env from "./environment";
import { useParams } from "react-router-dom";
import type { Game } from "./types/types";

export default function GamePending() {
  const { gameId } = useParams();

  const GameState = {
    NotStarted: 0,
    InProgress: 1,
    Finished: 2,
  };

  const [game, updateGame] = useState<Game>();
  useEffect(() => {
    const fetchData = async () => {
      const response = await fetch(`${env.apiServer}/api/games/${gameId}`);
      const json = await response.json();
      updateGame(json);
    };

    fetchData();
  }, [gameId]);
  return (
    <Stack spacing={2}>
      {game && game.gameState === GameState.NotStarted && (
        <GameNotStarted game={game} />
      )}
    </Stack>
  );
}

function GameNotStarted({ game }: { game: Game }) {
  return (
    <List>
      {game.playerNames.map((player) => (
        <ListItem key={player} disablePadding>
          <ListItemText primary={player} />
        </ListItem>
      ))}
    </List>
  );
}
