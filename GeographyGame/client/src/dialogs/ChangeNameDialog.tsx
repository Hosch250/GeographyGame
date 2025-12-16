import {
  Dialog,
  DialogTitle,
  DialogContent,
  Stack,
  FormControl,
  TextField,
  DialogActions,
  Button,
} from "@mui/material";
import { useContext, useState } from "react";
import { gameContext } from "../contexts/GameContext";
import { userContext } from "../contexts/UserContext";
import { useParams } from "react-router-dom";

export default function ChangeNameDialog({
  open,
  onClose,
}: {
  open: boolean;
  onClose: VoidFunction;
}) {
  const { gameId } = useParams();

  const { me, setName } = useContext(userContext);
  const { changeName } = useContext(gameContext);

  const [nameInput, setNameInput] = useState(me?.name ?? "<Player>");

  return (
    <Dialog
      fullWidth
      maxWidth="xs"
      open={open}
      onClose={onClose}
      aria-labelledby="change-name"
    >
      <DialogTitle id="change-name">Change Name</DialogTitle>
      <DialogContent>
        <Stack marginTop={1}>
          <FormControl size="small">
            <TextField
              label="Change Name"
              value={nameInput}
              onChange={(ev) => setNameInput(ev.target.value)}
            />
          </FormControl>
        </Stack>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button
          onClick={async () => {
            setName(nameInput);

            if (gameId) {
              await changeName(gameId, me.userId, nameInput);
            }

            onClose();
          }}
          autoFocus
        >
          Change Name
        </Button>
      </DialogActions>
    </Dialog>
  );
}
