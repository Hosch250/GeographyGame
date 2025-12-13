import { IconButton, List, ListItem, ListItemText, Stack } from "@mui/material";
import { useCallback, useContext, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import type { Game } from "./types/types";
import { gameContext } from "./contexts/GameContext";
import LogoutIcon from "@mui/icons-material/Logout";

export default function GamePending() {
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
    <Stack spacing={2}>
      {game && game.gameState === GameState.NotStarted && (
        <GameNotStarted game={game} />
      )}
    </Stack>
  );
}

function GameNotStarted({ game }: { game: Game }) {
  const navigate = useNavigate();
  const { leaveGame } = useContext(gameContext);

  const leaveGameClick = useCallback(
    (gameId: string) => {
      const fetchData = async () => {
        await leaveGame(gameId, "AB3B0683-68E2-4A58-A799-B72AD29CB582");

        navigate(`/`);
      };

      fetchData();
    },
    [navigate, leaveGame]
  );

  return (
    <List>
      {game.playerNames.map((player) => (
        <ListItem
          key={player}
          disablePadding
          secondaryAction={
            <IconButton edge="end" aria-label="leave game" onClick={() => leaveGameClick(game.id)}>
              <LogoutIcon />
            </IconButton>
          }
        >
          <ListItemText primary={player} />
        </ListItem>
      ))}
    </List>
  );
}
