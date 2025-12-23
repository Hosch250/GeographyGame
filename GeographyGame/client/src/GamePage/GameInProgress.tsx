import { Stack, Grid, Card, CardContent, Typography, Box } from "@mui/material";
import { ActionTypes, type Game } from "../types/types";
import CircleIcon from "@mui/icons-material/Circle";
import { Tile } from "./Tile";
import { Fragment, useContext } from "react";
import { gameContext } from "../contexts/GameContext";
import RemoveIcon from "@mui/icons-material/Remove";
import CloseIcon from "@mui/icons-material/Close";

export default function GameInProgress({ game }: { game: Game }) {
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
                        color: "success.main",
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
              <Deck game={game} />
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
          <Tile tile={game.me?.tileInHand} cardBack="Tile In Hand" />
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
          spacing={0}
          sx={{ overflowX: "auto", padding: 1 }}
        >
          {game.me &&
            game.me.tileSet.map((tile, index) => (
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
                <PlayerTile game={game} tileIndex={index} />
              </Fragment>
            ))}
        </Stack>
      </Box>
    </Stack>
  );
}

function Deck({ game }: { game: Game }) {
  const { drawTile } = useContext(gameContext);

  const canDrawTile =
    game.me && game.me.nextActionTypes.indexOf(ActionTypes.DrawTile) !== -1;

  const action = async () => {
    if (canDrawTile) {
      await drawTile(game.id, "Deck");
    }
  };

  return <Tile cardBack="Deck" action={canDrawTile ? action : undefined} />;
}

function Discard({ game, discard }: { game: Game; discard: 1 | 2 | 3 }) {
  const { drawTile, discardTile } = useContext(gameContext);

  const isSeedingTile = game.me && !game.me.tileSet.every((tile) => tile);

  const canDrawTile =
    game.me &&
    !!game.discards[discard - 1][0] &&
    game.me.nextActionTypes.indexOf(ActionTypes.DrawTile) !== -1;

  const canDiscardTile =
    game.me &&
    !isSeedingTile &&
    game.me.nextActionTypes.indexOf(ActionTypes.DiscardTile) !== -1 &&
    (game.discards.every((tile) => tile.length > 0) ||
      game.discards[discard - 1].length === 0);

  const action = async () => {
    if (canDrawTile) {
      await drawTile(game.id, `Discard${discard}`);
    } else if (canDiscardTile) {
      await discardTile(game.id, `Discard${discard}`);
    }
  };

  return (
    <Tile
      tile={game.discards[discard - 1].at(-1)}
      cardBack={`Discard ${discard}`}
      action={canDrawTile || canDiscardTile ? action : undefined}
    />
  );
}

function PlayerTile({ game, tileIndex }: { game: Game; tileIndex: number }) {
  const { playTile } = useContext(gameContext);

  const isSeedingTile = game.me && !game.me.tileSet.every((tile) => tile);

  const canPlayTile =
    game.me &&
    game.me.nextActionTypes.indexOf(ActionTypes.PlayTile) !== -1 &&
    (!isSeedingTile || (isSeedingTile && !game.me.tileSet[tileIndex]));

  const action = async () => {
    if (canPlayTile) {
      await playTile(game.id, tileIndex);
    }
  };

  return (
    <Tile
      tile={game.me.tileSet[tileIndex]}
      cardBack={`Tile ${tileIndex + 1}`}
      action={canPlayTile ? action : undefined}
    />
  );
}
