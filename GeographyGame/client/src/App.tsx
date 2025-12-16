import "./App.css";
import { Container, createTheme, ThemeProvider } from "@mui/material";
import { Outlet } from "react-router-dom";
import GameProvider from "./contexts/GameContext";
import UserProvider from "./contexts/UserContext";
import HttpProvider from "./contexts/HttpContext";

export default function App() {
  const theme = createTheme({
    palette: {
      mode: "light",
    },
  });

  return (
    <HttpProvider>
      <UserProvider>
        <GameProvider>
          <ThemeProvider theme={theme}>
            <Container
              sx={{ height: "100vh", width: "100vw", overflow: "hidden" }}
            >
              <Outlet />
            </Container>
          </ThemeProvider>
        </GameProvider>
      </UserProvider>
    </HttpProvider>
  );
}
