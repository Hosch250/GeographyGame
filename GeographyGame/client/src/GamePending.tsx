import {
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
  MenuItem,
  Select,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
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
  const { leaveGame, changeName } = useContext(gameContext);

  const [open, setOpen] = useState(false);
  const [name, setName] = useState(game.playerNames[0]);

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
                id="standard-basic"
                label="Change Name"
                value={name}
                onChange={(ev) => setName(ev.target.value)}
              />
            </FormControl>
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>Cancel</Button>
          <Button
            onClick={() => {
              changeName(game.id, "AB3B0683-68E2-4A58-A799-B72AD29CB582", name);
              setOpen(false);
            }}
            autoFocus
          >
            Change Name
          </Button>
        </DialogActions>
      </Dialog>

      <List>
        {game.playerNames.map((player) => (
          <ListItem
            key={player}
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
              <Typography component="span">{player}</Typography>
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
            </ListItemText>
          </ListItem>
        ))}
      </List>
    </>
  );
}
