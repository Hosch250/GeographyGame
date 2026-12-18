import NameDialog from "../SiteHeader/NameDialog";
import AccountDialog from "./AccountDialog";
import AuthDialog, { type AuthMode } from "./AuthDialog";

export type AccountDialogKind = "name" | "forget" | "logout" | AuthMode;

type Props = {
  open: AccountDialogKind | undefined;
  name: string;
  username: string | null | undefined;
  onSaveName(name: string): void;
  /** Forgetting a guest and logging out both start this browser over as a new guest. */
  onLeave(message: string): void;
  onAuthDone(mode: AuthMode, message: string): void;
  onClose(): void;
};

/** The account page's dialogs, one open at a time. */
export function AccountDialogs({ open, name, username, onSaveName, onLeave, onAuthDone, onClose }: Props) {
  const auth = open === "login" || open === "register" || open === "password" ? open : undefined;
  return (
    <>
      <NameDialog key={open === "name" ? "open" : "closed"} open={open === "name"} name={name} onSave={onSaveName} onClose={onClose} />
      <AccountDialog
        open={open === "forget"}
        title="Forget me on this device?"
        text={
          <>
            This browser starts over as a new guest, and this guest's games and stamps can't be brought back.{" "}
            <b className="acct-accent">Create an account first</b> to keep them.
          </>
        }
        confirm="Forget me"
        danger
        onConfirm={async () => onLeave("This browser is a new player now")}
        onClose={onClose}
      />
      <AccountDialog
        open={open === "logout"}
        title={`Log out of ${username ?? "your account"}?`}
        text="This browser plays as a new guest until you log in again. Your account keeps everything."
        confirm="Log out"
        onConfirm={async () => onLeave("Logged out")}
        onClose={onClose}
      />
      <AuthDialog
        key={auth ?? "auth-closed"}
        open={!!auth}
        mode={auth ?? "register"}
        onDone={(message) => onAuthDone(auth ?? "register", message)}
        onClose={onClose}
      />
    </>
  );
}
