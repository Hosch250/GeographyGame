import { AppBar, Box, Link, Toolbar, Typography } from "@mui/material";
import { useContext, useState } from "react";
import ChangeNameDialog from "./dialogs/ChangeNameDialog";
import { userContext } from "./contexts/UserContext";

export default function SiteHeader() {
  const { me } = useContext(userContext);

  const [open, setOpen] = useState(false);

  return (
    <AppBar position="static">
      <ChangeNameDialog open={open} onClose={() => setOpen(false)} />
      <Toolbar>
        <Box sx={{ flexGrow: 1 }}>
          <Link
            href="/"
            underline="none"
            sx={{
              padding: 2,
            }}
          >
            <Typography
              component="h1"
              variant="h3"
              color="primary.contrastText"
            >
              Geo.Games
            </Typography>
          </Link>
        </Box>

        <Box>
          <Typography variant="h6" color="primary.contrastText">
            {me?.name}
            <Link
              component="button"
              variant="button"
              color="primary.contrastText"
              onClick={() => setOpen(true)}
              underline="none"
              sx={{
                fontSize: ".75rem",
                paddingLeft: 2,
              }}
            >
              change name
            </Link>
          </Typography>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
