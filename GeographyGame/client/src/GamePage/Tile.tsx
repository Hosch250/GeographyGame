import {
  Card,
  CardContent,
  Typography,
  Stack,
  IconButton,
  Divider,
  Paper,
} from "@mui/material";
import { createElement } from "react";
import type { Tile as TileType } from "../types/types";
import InfoOutlineIcon from "@mui/icons-material/InfoOutline";
import * as MuiIcon from "@mui/icons-material";

export function TileBack({
  label,
  action,
}: {
  label?: string;
  action?: (() => Promise<void>) | (() => void);
}) {
  return (
    <Card
      variant="outlined"
      onClick={action}
      sx={{
        width: 150,
        height: 175,
        display: "block",
        flexShrink: 0,
        alignContent: "center",
        background:
          "repeating-linear-gradient(135deg, var(--mui-palette-primary-main), var(--mui-palette-primary-main) 2px, transparent 2px, transparent 20px)",
        borderColor: "grey.300",
        boxShadow: action
          ? "0px 2px 4px -1px rgba(var(--mui-palette-primary-lightChannel) / 0.3), 0px 4px 5px 0px rgba(var(--mui-palette-primary-lightChannel) / 0.3), 0px 1px 10px 0px rgba(var(--mui-palette-primary-lightChannel) / 0.3)"
          : "none",
      }}
    >
      <CardContent
        sx={{
          [":last-child"]: {
            paddingBottom: 2,
            display: "flex",
            justifyContent: "center",
          },
        }}
      >
        {label && (
          <Paper>
            <Typography
              variant="body2"
              sx={{ textAlign: "center", paddingX: 2, paddingY: 1 }}
            >
              {label}
            </Typography>
          </Paper>
        )}
      </CardContent>
    </Card>
  );
}

export function Tile({
  tile,
  cardBack,
  action,
}: {
  tile?: TileType;
  cardBack?: string;
  action?: (() => Promise<void>) | (() => void);
}) {
  if (!tile) {
    return <TileBack label={cardBack} action={action} />;
  }

  return (
    <Card
      variant="outlined"
      onClick={action}
      sx={{
        width: 150,
        height: 175,
        flexShrink: 0,
        boxShadow: action
          ? "0px 2px 4px -1px rgba(var(--mui-palette-primary-lightChannel) / 0.3), 0px 4px 5px 0px rgba(var(--mui-palette-primary-lightChannel) / 0.3), 0px 1px 10px 0px rgba(var(--mui-palette-primary-lightChannel) / 0.3)"
          : "none",
      }}
    >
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
              padding: "5px",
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
