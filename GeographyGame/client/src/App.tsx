import "./App.css";
import {
  Container,
  createTheme,
  ThemeProvider,
} from "@mui/material";
import { Outlet } from "react-router-dom";

export default function App() {
  const theme = createTheme({
    palette: {
      mode: "light",
    },
  });

  return (
    <ThemeProvider theme={theme}>
      <Container sx={{ height: "100vh", width: "100vw", overflow: "hidden" }}>
        <Outlet />
      </Container>
    </ThemeProvider>
  );
}