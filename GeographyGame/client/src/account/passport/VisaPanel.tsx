import type { AuthMode } from "../AuthDialog";

type Props = {
  /** Set once the player has an account; a guest has none. */
  username: string | null | undefined;
  onOpen(dialog: AuthMode | "logout"): void;
};

/** Signing in, out and up: a guest is offered an account, a signed-in player can log out or change their password. */
export function VisaPanel({ username, onOpen }: Props) {
  return username ? (
    <div className="acct-visa">
      <div className="t">
        <b>Signed in as {username}</b>
        Log in with your username and password on any device to play as this account.
      </div>
      <button type="button" className="pbtn" onClick={() => onOpen("logout")}>
        Log out
      </button>
      <button type="button" className="pbtn alt" onClick={() => onOpen("password")}>
        Change password
      </button>
    </div>
  ) : (
    <div className="acct-visa">
      <div className="t">
        <b>Visa: keep your passport</b>
        You're playing as a guest. Create an account to keep your stamps and play on any device; your games so far come
        with you.
      </div>
      <button type="button" className="pbtn" onClick={() => onOpen("register")}>
        Create account
      </button>
      <button type="button" className="pbtn alt" onClick={() => onOpen("login")}>
        Log in
      </button>
    </div>
  );
}
