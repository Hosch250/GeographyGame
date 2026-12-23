import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import AuthDialog, { type AuthMode } from "../account/AuthDialog";
import { friendsApi, type FriendInvite } from "../api/friends";
import { useUser } from "../user/userContext";
import { FriendDot } from "./FriendDot";
import "../account/account.css";
import "../account/dialog.css";
import "./friends.css";

/**
 * What a friend link opens: whose it is, and a button to ask them to be friends. A guest signs up or logs in here
 * first, then asks.
 */
export default function InvitePage() {
  const code = useParams().code ?? "";
  const { me } = useUser();
  const [invite, setInvite] = useState<FriendInvite>();
  const [error, setError] = useState<string>();
  const [busy, setBusy] = useState(false);
  const [auth, setAuth] = useState<AuthMode>();
  const signedUp = !!me?.username;

  // the state depends on who's looking, so it loads again once a guest signs in
  useEffect(() => {
    if (!me) return;
    let live = true;
    friendsApi.invite(code).then(
      (i) => live && setInvite(i),
      (e: Error) => live && setError(e.message),
    );
    return () => {
      live = false;
    };
  }, [code, me]);

  useEffect(() => {
    document.title = invite ? `Be friends with ${invite.name} · Geo.Games` : "A friend link · Geo.Games";
  }, [invite]);

  const ask = async () => {
    setBusy(true);
    try {
      const result = await friendsApi.askByInvite(code);
      setInvite((i) => (i ? { ...i, ...result } : i));
    } catch (e) {
      setError(e instanceof Error ? e.message : "That didn't work. Try again.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <main id="main" className="acct fr-invite">
      <section className="paper fr-card" aria-labelledby="invite-title">
        {!invite ? (
          <h1 id="invite-title" className="fr-name">
            {error ? "This friend link doesn't work" : "Opening the friend link…"}
          </h1>
        ) : (
          <>
            <div className="fr-head">
              <FriendDot name={invite.name} color={invite.color} />
              <h1 id="invite-title" className="fr-name">
                {heading(invite)}
              </h1>
            </div>
            <p role="status">{message(invite, signedUp)}</p>
            <div className="fr-acts">
              {invite.state === "None" && signedUp && (
                <button type="button" className="abtn gold" disabled={busy} onClick={ask}>
                  Ask {invite.name} to be friends
                </button>
              )}
              {invite.state === "Received" && signedUp && (
                <button type="button" className="abtn gold" disabled={busy} onClick={ask}>
                  Accept {invite.name}'s request
                </button>
              )}
              {invite.state === "Friends" && invite.friendId && (
                <Link className="abtn gold" to={`/friends/${invite.friendId}`}>
                  See {invite.name}'s passport
                </Link>
              )}
              {!signedUp && invite.state !== "Self" && (
                <>
                  <button type="button" className="abtn gold" onClick={() => setAuth("register")}>
                    Sign up
                  </button>
                  <button type="button" className="abtn" onClick={() => setAuth("login")}>
                    Log in
                  </button>
                </>
              )}
              <Link className="abtn" to="/">
                Go to the game
              </Link>
            </div>
          </>
        )}
        {error && (
          <p className="fr-status error" role="alert">
            {error}
          </p>
        )}
      </section>
      <AuthDialog key={auth ?? "closed"} open={!!auth} mode={auth ?? "register"} onDone={() => setAuth(undefined)} onClose={() => setAuth(undefined)} />
    </main>
  );
}

function heading(invite: FriendInvite) {
  switch (invite.state) {
    case "Self":
      return "This is your friend link";
    case "Friends":
      return `${invite.name} is your friend`;
    case "Sent":
      return `You asked ${invite.name}`;
    default:
      return `Be friends with ${invite.name}?`;
  }
}

function message(invite: FriendInvite, signedUp: boolean) {
  switch (invite.state) {
    case "Self":
      return "Send it to someone you've played with, so they can ask to be your friend.";
    case "Friends":
      return `You and ${invite.name} are friends.`;
    case "Sent":
      return `You asked ${invite.name} to be friends. They'll see it on their account page.`;
    case "Received":
      return `${invite.name} has already asked to be your friend.`;
    default:
      return signedUp
        ? `${invite.name} sent you their friend link. Friends can see each other's stats, stamps and games.`
        : `${invite.name} sent you their friend link. Sign up or log in to ask them to be friends.`;
  }
}
