import { Stack, Grid, Card, CardContent, Typography, Box } from "@mui/material";
import { ActionTypes, type Game } from "../types/types";
import CircleIcon from "@mui/icons-material/Circle";
import { Tile, TileBack } from "./Tile";
import { useContext } from "react";
import { gameContext } from "../contexts/GameContext";

export default function GameInProgress({ game }: { game: Game }) {
  const { drawTile } = useContext(gameContext);

  return (
    <Stack spacing={2} sx={{ padding: 2, overflow: "hidden", flexGrow: 1 }}>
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

      <Grid container spacing={2} columnGap={2} sx={{ flexGrow: 1 }}>
        <Grid size={3}>
          <Grid
            container
            columns={3}
            columnGap={4}
            spacing={2}
            sx={{ flexGrow: 1 }}
          >
            <Grid size="auto">
              <TileBack
                label="Deck"
                action={async () => {
                  if (
                    game.me &&
                    game.me.nextActionTypes.indexOf(ActionTypes.DrawTile) !== -1
                  ) {
                    await drawTile(game.id, "Deck");
                  }
                }}
              />
            </Grid>
            <Grid>
              <Tile
                tile={game.discards[0][0]}
                cardBack="Discard 1"
                action={async () => {
                  if (
                    game.me &&
                    !!game.discards[0][0] &&
                    game.me.nextActionTypes.indexOf(ActionTypes.DrawTile) !== -1
                  ) {
                    await drawTile(game.id, "Discard1");
                  }
                }}
              />
            </Grid>
            <Grid size="auto">
              <Tile
                tile={game.discards[1][0]}
                cardBack="Discard 2"
                action={async () => {
                  if (
                    game.me &&
                    !!game.discards[1][0] &&
                    game.me.nextActionTypes.indexOf(ActionTypes.DrawTile) !== -1
                  ) {
                    await drawTile(game.id, "Discard2");
                  }
                }}
              />
            </Grid>
            <Grid size="auto">
              <Tile
                tile={game.discards[2][0]}
                cardBack="Discard 3"
                action={async () => {
                  if (
                    game.me &&
                    !!game.discards[2][0] &&
                    game.me.nextActionTypes.indexOf(ActionTypes.DrawTile) !== -1
                  ) {
                    await drawTile(game.id, "Discard3");
                  }
                }}
              />
            </Grid>
          </Grid>
        </Grid>
        <Grid size="auto" sx={{ marginTop: `${175 / 2}px` }}>
          <Tile tile={game.me?.tileInHand} cardBack="Tile In Hand" action={() => {}} />
        </Grid>
        <Grid size="grow" sx={{ flexGrow: 1 }}>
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

      <Box sx={{ flexGrow: 0, alignSelf: "center", maxWidth: '100%' }}>
        <Stack direction="row" spacing={2} sx={{ overflowX: "auto", padding: 1 }}>
          {game.me && game.me.tileSet.map((tile) => <Tile tile={tile} action={() => {}} />)}
        </Stack>
      </Box>
    </Stack>
  );
}
