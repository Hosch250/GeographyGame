import "./App.css";
import {
  Container,
  createTheme,
  ThemeProvider,
} from "@mui/material";
import Home from "./Home";

export default function App() {
  const theme = createTheme({
    palette: {
      mode: "light",
    },
  });

  return (
    <ThemeProvider theme={theme}>
      <Container sx={{ height: "100vh", width: "100vw", overflow: "hidden" }}>
        <Home />
      </Container>
    </ThemeProvider>
  );
}