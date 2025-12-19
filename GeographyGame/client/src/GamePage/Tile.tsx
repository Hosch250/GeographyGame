import { Card, CardContent, Typography, Stack, IconButton, Divider } from "@mui/material";
import { createElement } from "react";
import type { Tile as TileType } from "../types/types";
import InfoOutlineIcon from "@mui/icons-material/InfoOutline";
import * as MuiIcon from "@mui/icons-material";

export function Deck() {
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

export function Tile({ tile }: { tile: TileType | undefined }) {
  if (!tile) {
    return <></>;
  }

  return (
    <Card variant="outlined" sx={{ width: 150, height: 175, display: "block" }}>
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
        {tile.icon.startsWith("/") && (
          <img
            src={tile.icon}
            style={{
              padding: '5px',
              height: "100px",
              width: "100px",
            }}
          />
        )}
        {!tile.icon.startsWith("/") &&
          createElement(MuiIcon[tile.icon as keyof typeof MuiIcon], {
            sx: { fontSize: "70px", padding: "20px" },
          })}
      </CardContent>
    </Card>
  );
}
