import { faEarthAmerica, faUsers } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  Box,
  CardActionArea,
  CardContent,
  Grid,
  List,
  ListItem,
  ListItemButton,
  Stack,
  Typography,
} from "@mui/material";
import { parseISO } from "date-fns";
import { useEffect, useState } from "react";
import { sortBy } from "lodash";
import env from "./environment";

export default function Home() {
  return (
    <Stack spacing={2}>
      <GameList />
      <JoinAGame />
    </Stack>
  );
}

function GameList() {
  return (
    <Box>
      <Typography component="h2" variant="h3">
        Games
      </Typography>
      <Stack direction="row">
        <Box sx={{ minWidth: 150 }}>
          <CardActionArea href={`/`}>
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
  type gameJson = {
    id: string;
    region: number;
    playerCount: number;
    lastActiveOn: string;
  };

  type game = {
    id: string;
    region: number;
    playerCount: number;
    lastActiveOn: Date;
  };

  const [games, updateGames] = useState<game[]>([]);
  useEffect(() => {
    const fetchData = async () => {
      const response = await fetch(
        `${env.apiServer}/api/games/joinable`
      );
      const json = await response.json();
      updateGames(
        json.map((m: gameJson) => ({
          ...m,
          lastActiveOn: parseISO(m.lastActiveOn),
        }))
      );
    };

    fetchData();
  }, []);

  return (
    <Box>
      <Typography component="h2" variant="h4">
        Join a Game
      </Typography>
      <nav aria-label="join a game">
        <List>
          {sortBy(games, ['lastActiveOn']).map((game) => (
            <ListItem disablePadding key={game.id}>
              <ListItemButton>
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
                  <Grid size="auto">
                    <FontAwesomeIcon icon={faUsers} />
                    <Typography component="span" sx={{ pl: 1 }} variant="body2">
                      {game.playerCount} Players
                    </Typography>
                  </Grid>
                </Grid>
              </ListItemButton>
            </ListItem>
          ))}
        </List>
      </nav>
    </Box>
  );
}
