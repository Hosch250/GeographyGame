import "./App.css";
import { Container, createTheme, ThemeProvider } from "@mui/material";
import { Outlet } from "react-router-dom";
import GameProvider from "./contexts/GameContext";
import UserProvider from "./contexts/UserContext";
import HttpProvider from "./contexts/HttpContext";
import SiteHeader from "./SiteHeader";

export default function App() {
  const theme = createTheme({
    palette: {
      mode: "light",
    },
  });

  return (
    <UserProvider>
      <HttpProvider>
        <GameProvider>
          <ThemeProvider theme={theme}>
            <Container
              sx={{
                height: "100vh",
                width: "100vw",
                overflow: "hidden",
                padding: "0 !important",
                maxWidth: "none !important",
                display: "flex",
                flexDirection: "column",
              }}
            >
              <SiteHeader />
              <Container sx={{ display: "flex", flex: 1, paddingY: 2 }}>
                <Outlet />
              </Container>
            </Container>
          </ThemeProvider>
        </GameProvider>
      </HttpProvider>
    </UserProvider>
  );
}
