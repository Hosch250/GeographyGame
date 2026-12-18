import { useState, type FormEvent, type ReactNode } from "react";
import { Dialog } from "../ui/Dialog";
import "./dialog.css";

/** A small confirm dialog for the account page. `onConfirm` may throw: its message is shown and the dialog stays open. */
export default function AccountDialog({
  open,
  title,
  text,
  confirm,
  danger = false,
  onConfirm,
  onClose,
}: {
  open: boolean;
  title: string;
  text: ReactNode;
  confirm: string;
  danger?: boolean;
  onConfirm(): Promise<void>;
  onClose(): void;
}) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string>();

  const close = () => {
    setError(undefined);
    onClose();
  };

  const submit = async (ev: FormEvent) => {
    ev.preventDefault();
    if (busy) return;
    setBusy(true);
    setError(undefined);
    try {
      await onConfirm();
      close();
    } catch (e) {
      setError(e instanceof Error ? e.message : "That didn't work");
    } finally {
      setBusy(false);
    }
  };

  return (
    <Dialog open={open} className="acct-dialog" aria-label={title} onClose={close}>
      <form onSubmit={submit}>
        <h3>{title}</h3>
        <p>{text}</p>
        {error && (
          <p className="acct-dialog-error" role="alert">
            {error}
          </p>
        )}
        <div className="acts">
          <button type="button" className="abtn" onClick={close}>
            Cancel
          </button>
          <button type="submit" className={danger ? "abtn danger" : "abtn gold"} disabled={busy}>
            {busy ? "…" : confirm}
          </button>
        </div>
      </form>
    </Dialog>
  );
}
