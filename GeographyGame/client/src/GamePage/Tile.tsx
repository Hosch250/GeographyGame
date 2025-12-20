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
  action?: () => Promise<void>;
}) {
  return (
    <Card
      variant="outlined"
      onClick={action}
      sx={{
        width: 150,
        height: 175,
        display: "block",
        alignContent: "center",
        background:
          "repeating-linear-gradient(135deg, #606dbc, #606dbc 2px, transparent 2px, transparent 20px)",
        borderColor: "grey.300",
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
  action,
}: {
  tile?: TileType;
  action?: () => Promise<void>;
}) {
  if (!tile) {
    return <TileBack />;
  }

  return (
    <Card
      variant="outlined"
      onClick={action}
      sx={{ width: 150, height: 175, display: "block" }}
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
