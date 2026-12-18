import { useRef, useState, type FormEvent } from "react";
import { Dialog } from "../ui/Dialog";

const MAX_NAME_LENGTH = 40;

export default function NameDialog({
  open,
  name,
  onSave,
  onClose,
}: {
  open: boolean;
  name: string;
  onSave(name: string): void;
  onClose(): void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [value, setValue] = useState(name);

  const submit = (ev: FormEvent) => {
    ev.preventDefault();
    const trimmed = value.trim();
    if (trimmed) onSave(trimmed);
    onClose();
  };

  return (
    <Dialog
      open={open}
      className="name-dialog"
      aria-labelledby="name-dialog-title"
      onClose={onClose}
      onOpen={() => inputRef.current?.select()}
    >
      <form onSubmit={submit}>
        <h2 id="name-dialog-title">Your name</h2>
        <p>Other players see this in the game.</p>
        <input
          ref={inputRef}
          aria-label="Your name"
          value={value}
          maxLength={MAX_NAME_LENGTH}
          onChange={(ev) => setValue(ev.target.value)}
        />
        <div className="actions">
          <button type="button" className="btn-ghost" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className="btn-gold" disabled={!value.trim()}>
            Save
          </button>
        </div>
      </form>
    </Dialog>
  );
}
