import { faEarthAmerica, faUsers } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  Box,
  CardActionArea,
  CardContent,
  Divider,
  Grid,
  IconButton,
  List,
  ListItem,
  Stack,
  Typography,
} from "@mui/material";
import { useCallback, useContext, useEffect, useState } from "react";
import { orderBy } from "lodash";
import type { JoinableGame } from "./types/types";
import PlayCircleOutlineIcon from "@mui/icons-material/PlayCircleOutline";
import { useNavigate } from "react-router-dom";
import { gameContext } from "./contexts/GameContext";

export default function Home() {
  return (
    <Stack spacing={2}>
      <GameList />
      <JoinAGame />
    </Stack>
  );
}

function GameList() {
  const navigate = useNavigate();
  const { createGame } = useContext(gameContext);

  const createGameClick = useCallback(
    (tileSet: number) => {
      const fetchData = async () => {
        const game = await createGame(tileSet);

        navigate(`/${game.id}`);
      };

      fetchData();
    },
    [navigate, createGame]
  );

  return (
    <Box>
      <Typography component="h2" variant="h3">
        Games
      </Typography>
      <Stack direction="row">
        <Box sx={{ minWidth: 150 }}>
          <CardActionArea onClick={() => createGameClick(0)}>
            <CardContent
              sx={{
                alignItems: "center",
                display: "flex",
                flexDirection: "column",
              }}
            >
              <FontAwesomeIcon icon={faEarthAmerica} size="3x" />
              <Typography>North America</Typography>
            </CardContent>
          </CardActionArea>
        </Box>
      </Stack>
    </Box>
  );
}

function JoinAGame() {
  const navigate = useNavigate();
  const { getJoinableGames, joinGame } = useContext(gameContext);

  const [games, updateGames] = useState<JoinableGame[]>([]);
  useEffect(() => {
    const fetchData = async () => {
      updateGames(await getJoinableGames());
    };

    fetchData();
  }, [getJoinableGames]);

  const joinGameClick = useCallback(
    (gameId: string) => {
      const fetchData = async () => {
        const game = await joinGame(
          gameId,
          "AB3B0683-68E2-4A58-A799-B72AD29CB582",
          "<Player 2>"
        );

        navigate(`/${game.id}`);
      };

      fetchData();
    },
    [navigate, joinGame]
  );

  return (
    <Box>
      <Typography component="h2" variant="h4">
        Join a Game
      </Typography>
      <nav aria-label="join a game">
        <List>
          {orderBy(games, ["lastActiveOn"], ['desc']).map((game, index) => (
            <>
              <ListItem disablePadding key={game.id}>
                <Grid
                  container
                  spacing={2}
                  size="grow"
                  sx={{ alignItems: "center" }}
                >
                  <Grid size={3}>
                    {game.region === 0 && (
                      <>
                        <FontAwesomeIcon icon={faEarthAmerica} />
                        <Typography component="span" sx={{ pl: 1 }}>
                          North America
                        </Typography>
                      </>
                    )}
                  </Grid>
                  <Grid size={3}>
                    <FontAwesomeIcon icon={faUsers} />
                    <Typography component="span" sx={{ pl: 1 }} variant="body2">
                      {game.playerCount} Players
                    </Typography>
                  </Grid>
                  <Grid size="auto">
                    <IconButton
                      color="primary"
                      aria-label="join game"
                      onClick={() => joinGameClick(game.id)}
                    >
                      <PlayCircleOutlineIcon aria-hidden />
                    </IconButton>
                  </Grid>
                </Grid>
              </ListItem>
              {index !== games.length - 1 && <Divider />}
            </>
          ))}
        </List>
      </nav>
    </Box>
  );
}
