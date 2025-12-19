import { Stack, Grid, Card, CardContent, Typography, Box } from "@mui/material";
import type { Game } from "../types/types";
import CircleIcon from "@mui/icons-material/Circle";
import { Tile, TileBack } from "./Tile";

export default function GameInProgress({ game }: { game: Game }) {
  // const { drawTile } = useContext(gameContext);

  return (
    <Stack spacing={2} sx={{ overflow: "hidden", flexGrow: 1 }}>
      <Grid
        container
        spacing={2}
        columns={game.players.length}
        sx={{ flexGrow: 0 }}
      >
        {game.players.map((player, index) => (
          <Grid key={index} size={1}>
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
          <Grid container columns={2} spacing={2} sx={{ flexGrow: 1 }}>
            <Grid>
              <TileBack label="Deck" />
            </Grid>
            <Grid>
              <Tile tile={game.discards[0][0]} />
            </Grid>
            <Grid>
              <Tile tile={game.discards[1][0]} />
            </Grid>
            <Grid>
              <Tile tile={game.discards[2][0]} />
            </Grid>
          </Grid>
        </Grid>
        <Grid size={8} sx={{ flexGrow: 1 }}>
          <Box
            sx={{
              background: "lightblue",
              height: "100%",
              alignContent: "center",
            }}
          >
            <Typography sx={{ textAlign: "center" }}>Map</Typography>
          </Box>
        </Grid>
      </Grid>

      <Box sx={{ flexGrow: 0 }}>
        <Stack direction="row" spacing={2} sx={{ overflowX: "auto" }}>
          {game.me && game.me.tileSet.map((tile) => <Tile tile={tile} />)}
        </Stack>
      </Box>
    </Stack>
  );
}
