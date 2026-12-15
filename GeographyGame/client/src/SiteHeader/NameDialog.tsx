import { useEffect, useRef, useState, type FormEvent } from "react";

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
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [value, setValue] = useState(name);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      inputRef.current?.select();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  const submit = (ev: FormEvent) => {
    ev.preventDefault();
    const trimmed = value.trim();
    if (trimmed) onSave(trimmed);
    onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      className="name-dialog"
      aria-labelledby="name-dialog-title"
      onClose={onClose}
      onClick={(ev) => {
        // a click on the backdrop lands on the dialog element itself
        if (ev.target === dialogRef.current) onClose();
      }}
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
    </dialog>
  );
}
