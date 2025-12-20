import {
  Box,
  CardActionArea,
  CardContent,
  Container,
  Divider,
  Grid,
  IconButton,
  Stack,
  Typography,
} from "@mui/material";
import { useCallback, useContext, useEffect, useState } from "react";
import { orderBy } from "lodash";
import type { JoinableGame } from "../types/types";
import PlayCircleOutlineIcon from "@mui/icons-material/PlayCircleOutline";
import GroupIcon from "@mui/icons-material/Group";
import { useNavigate } from "react-router-dom";
import { gameContext } from "../contexts/GameContext";
import { userContext } from "../contexts/UserContext";

export default function HomePage() {
  return (
    <Container sx={{ display: "flex", flex: 1, paddingY: 2 }}>
      <Stack spacing={2} sx={{ flexGrow: 1 }}>
        <GameList />
        <Divider />
        <JoinAGame />
      </Stack>
    </Container>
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
              <img
                src="/north-america-svgs/cover.svg"
                style={{
                  height: "100px",
                  width: "100px",
                }}
              />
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
                  <img
                    src="/north-america-svgs/cover.svg"
                    style={{
                      height: "25px",
                      width: "25px",
                      verticalAlign: "middle",
                    }}
                  />
                  <Typography
                    component="span"
                    sx={{ pl: 1, verticalAlign: "middle" }}
                  >
                    North America
                  </Typography>
                </>
              )}
            </Grid>
            <Grid size={3} sx={gridItemSx(index)}>
              <GroupIcon sx={{ verticalAlign: "middle" }} />
              <Typography
                component="span"
                sx={{ pl: 1, verticalAlign: "middle" }}
                fontSize="small"
              >
                {game.playerCount} Players
              </Typography>
            </Grid>
            <Grid size={1} sx={gridItemSx(index)}>
              <IconButton
                color="primary"
                aria-label="join game"
                onClick={() => joinGameClick(game.id)}
                sx={{ verticalAlign: "middle" }}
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
