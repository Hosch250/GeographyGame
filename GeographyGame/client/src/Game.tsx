import {
  Box,
  Button,
  IconButton,
  Link,
  List,
  ListItem,
  ListItemText,
  Stack,
  Typography,
} from "@mui/material";
import { useCallback, useContext, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import type { Game } from "./types/types";
import { gameContext } from "./contexts/GameContext";
import LogoutIcon from "@mui/icons-material/Logout";
import { userContext } from "./contexts/UserContext";
import ChangeNameDialog from "./dialogs/ChangeNameDialog";

export default function Game() {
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
      {game && game.gameState === GameState.InProgress && (
        <GameInProgress game={game} />
      )}
    </Stack>
  );
}

function GameNotStarted({ game }: { game: Game }) {
  const navigate = useNavigate();
  const { me } = useContext(userContext);
  const { leaveGame, startGame } = useContext(gameContext);

  const [open, setOpen] = useState(false);

  const leaveGameClick = useCallback(
    (gameId: string) => {
      const fetchData = async () => {
        await leaveGame(gameId, me.userId);

        navigate(`/`);
      };

      fetchData();
    },
    [navigate, leaveGame, me]
  );

  return (
    <>
      <ChangeNameDialog open={open} onClose={() => setOpen(false)} />

      <List>
        {game.players.map((player, index) => (
          <ListItem
            key={player.name}
            disablePadding
            secondaryAction={
              player.isMe && (
                <IconButton
                  edge="end"
                  aria-label="leave game"
                  onClick={() => leaveGameClick(game.id)}
                >
                  <LogoutIcon />
                </IconButton>
              )
            }
          >
            <ListItemText>
              <Typography component="span">{player.name}</Typography>
              {player.isMe && (
                <Link
                  component="button"
                  variant="button"
                  onClick={() => setOpen(true)}
                  underline="none"
                  sx={{
                    fontSize: ".75rem",
                    paddingLeft: 2,
                  }}
                >
                  change name
                </Link>
              )}
              {!player.isMe && index === 0 && (
                <Typography
                  sx={{
                    fontSize: ".75rem",
                    paddingLeft: 2,
                  }}
                  variant="button"
                >
                  host
                </Typography>
              )}
            </ListItemText>
          </ListItem>
        ))}
      </List>

      {game.players[0].isMe &&
        game.minPlayers >= game.players.length &&
        game.maxPlayers <= game.players.length && (
          <Box sx={{ alignSelf: "center" }}>
            <Button
              variant="outlined"
              onClick={async () => {
                await startGame(game.id);
              }}
            >
              Start Game
            </Button>
          </Box>
        )}
    </>
  );
}

function GameInProgress({ game }: { game: Game }) {
  const navigate = useNavigate();
  const { drawTile } = useContext(gameContext);

  return <></>;
}
