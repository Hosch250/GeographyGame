import { faEarthAmerica, faUsers } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  Box,
  CardActionArea,
  CardContent,
  Divider,
  Grid,
  IconButton,
  Stack,
  Typography,
} from "@mui/material";
import { useCallback, useContext, useEffect, useState } from "react";
import { orderBy } from "lodash";
import type { JoinableGame } from "./types/types";
import PlayCircleOutlineIcon from "@mui/icons-material/PlayCircleOutline";
import { useNavigate } from "react-router-dom";
import { gameContext } from "./contexts/GameContext";
import { userContext } from "./contexts/UserContext";

export default function Home() {
  return (
    <Stack spacing={2}>
      <GameList />
      <Divider />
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
    <Box sx={{ paddingTop: 2 }}>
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
              <Typography pt={1}>North America</Typography>
            </CardContent>
          </CardActionArea>
        </Box>
      </Stack>
    </Box>
  );
}

function JoinAGame() {
  const navigate = useNavigate();
  const { me } = useContext(userContext);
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
        const game = await joinGame(gameId, me.userId, me.name);

        navigate(`/${game.id}`);
      };

      fetchData();
    },
    [navigate, joinGame, me]
  );

  const gridItemSx = (index: number) =>
    index !== games.length - 1
      ? {
          alignContent: "center",
          borderBottom: "var(--Grid-borderWidth) solid",
          borderColor: "divider",
        }
      : { alignContent: "center" };

  return (
    <Box>
      <Typography component="h2" variant="h4">
        Join a Game
      </Typography>
      <Grid
        container
        size="grow"
        sx={{
          "--Grid-borderWidth": "1px",
          borderColor: "divider",
        }}
      >
        {orderBy(games, ["lastActiveOn"], ["desc"]).map((game, index) => (
          <>
            <Grid key={game.id} size={3} sx={gridItemSx(index)}>
              {game.region === 0 && (
                <>
                  <FontAwesomeIcon icon={faEarthAmerica} />
                  <Typography component="span" sx={{ pl: 1 }}>
                    North America
                  </Typography>
                </>
              )}
            </Grid>
            <Grid size={3} sx={gridItemSx(index)}>
              <FontAwesomeIcon icon={faUsers} />
              <Typography component="span" sx={{ pl: 1 }} fontSize="small">
                {game.playerCount} Players
              </Typography>
            </Grid>
            <Grid size={1} sx={gridItemSx(index)}>
              <IconButton
                color="primary"
                aria-label="join game"
                onClick={() => joinGameClick(game.id)}
              >
                <PlayCircleOutlineIcon aria-hidden />
              </IconButton>
            </Grid>
            <Grid size={5} sx={gridItemSx(index)}></Grid>
          </>
        ))}
      </Grid>
    </Box>
  );
}
