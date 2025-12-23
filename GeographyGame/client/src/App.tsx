import { Container, createTheme, ThemeProvider } from "@mui/material";
import { Outlet } from "react-router-dom";
import GameProvider from "./contexts/GameContext";
import UserProvider from "./contexts/UserContext";
import HttpProvider from "./contexts/HttpContext";
import SiteHeader from "./SiteHeader";
import { AzureMapsProvider } from "react-azure-maps";
import 'azure-maps-control/dist/atlas.min.css'

export default function App() {
  const theme = createTheme({
    cssVariables: true,
    palette: {
      mode: "light",
    },
  });

  return (
    <UserProvider>
      <HttpProvider>
        <GameProvider>
          <ThemeProvider theme={theme}>
            <AzureMapsProvider>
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
                <Outlet />
              </Container>
            </AzureMapsProvider>
          </ThemeProvider>
        </GameProvider>
      </HttpProvider>
    </UserProvider>
  );
}
