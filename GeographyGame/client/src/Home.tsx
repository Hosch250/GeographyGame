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
import { parseISO } from "date-fns";
import { useCallback, useEffect, useState } from "react";
import { sortBy } from "lodash";
import env from "./environment";
import type { JoinableGame, Game } from "./types/types";
import PlayCircleOutlineIcon from "@mui/icons-material/PlayCircleOutline";
import { useNavigate } from "react-router-dom";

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

  const createGame = useCallback(
    (tileSet: number) => {
      const fetchData = async () => {
        const response = await fetch(
          `${env.apiServer}/api/games/create/${tileSet}`,
          {
            method: "POST",
          }
        );
        const json: Game = await response.json();

        navigate(`/${json.id}`);
      };

      fetchData();
    },
    [navigate]
  );

  return (
    <Box>
      <Typography component="h2" variant="h3">
        Games
      </Typography>
      <Stack direction="row">
        <Box sx={{ minWidth: 150 }}>
          <CardActionArea onClick={() => createGame(0)}>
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

  const [games, updateGames] = useState<JoinableGame[]>([]);
  useEffect(() => {
    const fetchData = async () => {
      const response = await fetch(`${env.apiServer}/api/games/joinable`);
      const json = await response.json();

      type gameJson = Omit<JoinableGame, "lastActiveOn"> & {
        lastActiveOn: string;
      };
      updateGames(
        json.map((m: gameJson) => ({
          ...m,
          lastActiveOn: parseISO(m.lastActiveOn),
        }))
      );
    };

    fetchData();
  }, []);

  const joinGame = useCallback(
    (gameId: string) => {
      const fetchData = async () => {
        const response = await fetch(
          `${env.apiServer}/api/games/${gameId}/act/2`,
          {
            method: "POST",
            body: JSON.stringify({
              id: "AB3B0683-68E2-4A58-A799-B72AD29CB582",
              name: "<Player 2>",
            }),
            headers: [["content-type", "application/json"]],
          }
        );
        const json: Game = await response.json();

        navigate(`/${json.id}`);
      };

      fetchData();
    },
    [navigate]
  );

  return (
    <Box>
      <Typography component="h2" variant="h4">
        Join a Game
      </Typography>
      <nav aria-label="join a game">
        <List>
          {sortBy(games, ["lastActiveOn"]).map((game, index) => (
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
                      onClick={() => joinGame(game.id)}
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
