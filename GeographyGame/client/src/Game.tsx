import {
  Box,
  Button,
  Card,
  CardContent,
  Divider,
  Grid,
  Icon,
  IconButton,
  Link,
  List,
  ListItem,
  ListItemText,
  Stack,
  SvgIcon,
  Typography,
} from "@mui/material";
import { useCallback, useContext, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import type { Game, Tile as TileType } from "./types/types";
import { gameContext } from "./contexts/GameContext";
import LogoutIcon from "@mui/icons-material/Logout";
import CircleIcon from "@mui/icons-material/Circle";
import InfoOutlineIcon from "@mui/icons-material/InfoOutline";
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
    <Stack spacing={2} sx={{ overflow: "hidden" }}>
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

      <Box sx={{ flexGrow: 0 }}>
        <Stack direction="row" spacing={2} sx={{ overflowX: "auto" }}>
          <Tile tile={game.discards[0][0]} />
          <Tile tile={game.discards[1][0]} />
          <Tile tile={game.discards[2][0]} />
          <Tile tile={game.discards[0][0]} />
          <Tile tile={game.discards[1][0]} />
          <Tile tile={game.discards[2][0]} />
          <Tile tile={game.discards[0][0]} />
          <Tile tile={game.discards[1][0]} />
          <Tile tile={game.discards[2][0]} />
          <Tile tile={game.discards[0][0]} />
        </Stack>
      </Box>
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

function Tile({ tile }: { tile: TileType }) {
  return (
    <Card variant="outlined" sx={{ width: 150, height: 175, display: 'block' }}>
      <CardContent
        sx={{
          [":last-child"]: {
            paddingBottom: 2,
          },
        }}
      >
        <Stack direction="row" sx={{ alignItems: "center" }}>
          <Typography
            gutterBottom
            sx={{ color: "text.primary", fontSize: 14, flexGrow: 1 }}
          >
            {tile.name}
          </Typography>
          <IconButton>
            <InfoOutlineIcon />
          </IconButton>
        </Stack>
        <Divider />
        <img
          src={tile.icon}
          style={{
            height: "100px",
            width: "100px",
          }}
        />
      </CardContent>
    </Card>
  );
}
