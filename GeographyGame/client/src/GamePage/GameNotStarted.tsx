import {
  Stack,
  List,
  ListItem,
  IconButton,
  ListItemText,
  Typography,
  Box,
  Button,
  Link,
  Container,
} from "@mui/material";
import { useContext, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { gameContext } from "../contexts/GameContext";
import { userContext } from "../contexts/UserContext";
import ChangeNameDialog from "../dialogs/ChangeNameDialog";
import type { Game } from "../types/types";
import LogoutIcon from "@mui/icons-material/Logout";

export default function GameNotStarted({ game }: { game: Game }) {
  const navigate = useNavigate();
  const { me } = useContext(userContext);
  const { leaveGame, startGame } = useContext(gameContext);

  const [open, setOpen] = useState(false);

  const leaveGameClick = useCallback(
    (gameId: string) => {
      const fetchData = async () => {
        await leaveGame(gameId, me.userId);

        navigate(`/`);
      };

      fetchData();
    },
    [navigate, leaveGame, me]
  );

  return (
    <Container sx={{ display: "flex", flex: 1, paddingY: 2 }}>
      <Stack sx={{ flex: 1 }} spacing={2}>
        <ChangeNameDialog open={open} onClose={() => setOpen(false)} />
        <List>
          {game.players.map((player, index) => (
            <ListItem
              key={player.name}
              disablePadding
              secondaryAction={
                player.isMe && (
                  <IconButton
                    edge="end"
                    aria-label="leave game"
                    onClick={() => leaveGameClick(game.id)}
                  >
                    <LogoutIcon />
                  </IconButton>
                )
              }
            >
              <ListItemText>
                <Typography component="span">{player.name}</Typography>
                {player.isMe && (
                  <Link
                    component="button"
                    variant="button"
                    onClick={() => setOpen(true)}
                    underline="none"
                    sx={{
                      fontSize: ".75rem",
                      paddingLeft: 2,
                    }}
                  >
                    change name
                  </Link>
                )}
                {!player.isMe && index === 0 && (
                  <Typography
                    sx={{
                      fontSize: ".75rem",
                      paddingLeft: 2,
                    }}
                    variant="button"
                  >
                    host
                  </Typography>
                )}
              </ListItemText>
            </ListItem>
          ))}
        </List>

        {game.players[0].isMe &&
          game.minPlayers <= game.players.length &&
          game.maxPlayers >= game.players.length && (
            <Box sx={{ alignSelf: "center" }}>
              <Button
                variant="outlined"
                onClick={async () => {
                  await startGame(game.id);
                }}
              >
                Start Game
              </Button>
            </Box>
          )}
      </Stack>
    </Container>
  );
}
