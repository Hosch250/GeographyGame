import { Stack, Grid, Card, CardContent, Typography, Box } from "@mui/material";
import type { Game, Tile as TileType } from "../types/types";
import { Tile } from "./Tile";
import { Fragment } from "react";
import RemoveIcon from "@mui/icons-material/Remove";
import CloseIcon from "@mui/icons-material/Close";

export default function GameFinished({ game }: { game: Game }) {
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
                  backgroundColor:
                    index === game.currentPlayerIndex
                      ? "success.main"
                      : undefined,
                  [":last-child"]: {
                    paddingBottom: 2,
                  },
                }}
              >
                <Typography
                  gutterBottom
                  sx={{
                    color:
                      index === game.currentPlayerIndex
                        ? "primary.contrastText"
                        : "text.secondary",
                    fontSize: 14,
                  }}
                >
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
              <Deck />
            </Grid>
            <Grid>
              <Discard game={game} discard={1} />
            </Grid>
            <Grid size="auto">
              <Discard game={game} discard={2} />
            </Grid>
            <Grid size="auto">
              <Discard game={game} discard={3} />
            </Grid>
          </Grid>
        </Grid>
        <Grid size="auto" sx={{ marginTop: `${175 / 2}px` }}>
          <Tile tile={game.winningPlayer.tileInHand} />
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

      <Box sx={{ flexGrow: 0, alignSelf: "center", maxWidth: "100%" }}>
        <Stack
          direction="row"
          spacing={2}
          sx={{ overflowX: "auto", padding: 1 }}
        >
          {game.winningPlayer &&
            game.winningPlayer.tileSet.map((tile, index) => (
              <Fragment key={`${tile?.iso}-${index}`}>
                {index !== 0 &&
                  tile &&
                  game.me.tileSet[index - 1] &&
                  game.me.tileSet[index - 1]!.bordersISOs.indexOf(tile.iso) >
                    -1 && (
                    <RemoveIcon
                      sx={{ color: "success.main", alignSelf: "center" }}
                    />
                  )}
                {index !== 0 &&
                  (!tile ||
                    !game.me.tileSet[index - 1] ||
                    game.me.tileSet[index - 1]!.bordersISOs.indexOf(
                      tile.iso
                    ) === -1) && (
                    <CloseIcon
                      sx={{ color: "error.main", alignSelf: "center" }}
                    />
                  )}
                <PlayerTile tile={tile!} />
              </Fragment>
            ))}
        </Stack>
      </Box>
    </Stack>
  );
}

function Deck() {
  return <Tile cardBack="Deck" />;
}

function Discard({ game, discard }: { game: Game; discard: 1 | 2 | 3 }) {
  return <Tile tile={game.discards[discard - 1].at(-1)} />;
}

function PlayerTile({ tile }: { tile: TileType }) {
  return <Tile tile={tile} />;
}
