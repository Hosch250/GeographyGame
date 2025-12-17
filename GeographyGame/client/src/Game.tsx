import {
  Box,
  Button,
  Card,
  CardContent,
  Grid,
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
import type { Game, Tile } from "./types/types";
import { gameContext } from "./contexts/GameContext";
import LogoutIcon from "@mui/icons-material/Logout";
import CircleIcon from "@mui/icons-material/Circle";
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
    <Stack sx={{ flex: 1 }} spacing={2}>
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
        game.minPlayers <= game.players.length &&
        game.maxPlayers >= game.players.length && (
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
    </Stack>
  );
}

function GameInProgress({ game }: { game: Game }) {
  const { drawTile } = useContext(gameContext);

  return (
    <Stack spacing={2}>
      <Grid container spacing={2} sx={{ flexGrow: 0 }}>
        {game.players.map((player, index) => (
          <Grid key={index} size={12 / game.players.length}>
            <Card variant="outlined">
              <CardContent
                sx={{
                  [":last-child"]: {
                    paddingBottom: 2,
                  },
                }}
              >
                <Typography
                  gutterBottom
                  sx={{ color: "text.secondary", fontSize: 14 }}
                >
                  {index === game.currentPlayerIndex && (
                    <CircleIcon
                      sx={{
                        color: "green",
                        fontSize: "10px",
                        verticalAlign: "middle",
                        paddingRight: 1,
                      }}
                    />
                  )}
                  {player.name}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Grid container spacing={2} sx={{ flexGrow: 1 }}>
        <Grid size={4}>
          <Stack spacing={2}>
            <Deck />
            <Tile tile={game.discards[0][0]} />
            <Tile tile={game.discards[1][0]} />
            <Tile tile={game.discards[2][0]} />
          </Stack>
        </Grid>
        <Grid size={8} sx={{ flexGrow: 1 }}></Grid>
      </Grid>

      <Grid container spacing={2} columns={10} sx={{ flexGrow: 0 }}>
        <Grid size={1}>
          <Deck />
        </Grid>
        <Grid size={1}>
          <Tile tile={game.discards[0][0]} />
        </Grid>
        <Grid size={1}>
          <Tile tile={game.discards[1][0]} />
        </Grid>
        <Grid size={1}>
          <Tile tile={game.discards[2][0]} />
        </Grid>
        <Grid size={1}>
          <Deck />
        </Grid>
        <Grid size={1}>
          <Tile tile={game.discards[0][0]} />
        </Grid>
        <Grid size={1}>
          <Tile tile={game.discards[1][0]} />
        </Grid>
        <Grid size={1}>
          <Tile tile={game.discards[2][0]} />
        </Grid>
        <Grid size={1}>
          <Deck />
        </Grid>
        <Grid size={1}>
          <Tile tile={game.discards[0][0]} />
        </Grid>
      </Grid>
    </Stack>
  );
}

function Deck() {
  return (
    <Card variant="outlined">
      <CardContent
        sx={{
          [":last-child"]: {
            paddingBottom: 2,
          },
        }}
      >
        <Typography gutterBottom sx={{ color: "text.primary", fontSize: 14 }}>
          Deck
        </Typography>
      </CardContent>
    </Card>
  );
}

function Tile({ tile }: { tile: Tile }) {
  return (
    <Card variant="outlined">
      <CardContent
        sx={{
          [":last-child"]: {
            paddingBottom: 2,
          },
        }}
      >
        <Typography gutterBottom sx={{ color: "text.primary", fontSize: 14 }}>
          {tile.name}
        </Typography>
      </CardContent>
    </Card>
  );
}
