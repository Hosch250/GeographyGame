import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  IconButton,
  Link,
  List,
  ListItem,
  ListItemText,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { useCallback, useContext, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import type { Game } from "./types/types";
import { gameContext } from "./contexts/GameContext";
import LogoutIcon from "@mui/icons-material/Logout";
import { userContext } from "./contexts/UserContext";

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
  const { me, setName } = useContext(userContext);
  const { leaveGame, changeName, startGame } = useContext(gameContext);

  const [open, setOpen] = useState(false);
  const [nameInput, setNameInput] = useState(me.name);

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
      <Dialog
        fullWidth
        maxWidth="xs"
        open={open}
        onClose={() => setOpen(false)}
        aria-labelledby="change-name"
      >
        <DialogTitle id="change-name">Change Name</DialogTitle>
        <DialogContent>
          <Stack marginTop={1}>
            <FormControl size="small">
              <TextField
                label="Change Name"
                value={nameInput}
                onChange={(ev) => setNameInput(ev.target.value)}
              />
            </FormControl>
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>Cancel</Button>
          <Button
            onClick={async () => {
              setName(nameInput);
              await changeName(game.id, me.userId, nameInput);
              setOpen(false);
            }}
            autoFocus
          >
            Change Name
          </Button>
        </DialogActions>
      </Dialog>

      <List>
        {game.players.map((player, index) => (
          <ListItem
            key={player.name}
            disablePadding
            secondaryAction={
              <IconButton
                edge="end"
                aria-label="leave game"
                onClick={() => leaveGameClick(game.id)}
              >
                <LogoutIcon />
              </IconButton>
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

      {game.players[0].isMe && (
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
