import { useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { friendsApi, inviteUrl, type Friend } from "../api/friends";
import { activeAgo } from "../HomePage/utils/format";
import { FriendDot } from "./FriendDot";
import { dayText } from "./format";
import type { FriendsState } from "./useFriends";
import "./friends.css";

/**
 * The account page's friends, for a signed-up player: requests waiting for an answer, friends (each opening their
 * profile), requests sent, and the player's friend link. Each change is announced in the status line under it. The
 * account page loads them (`useFriends`), so its tab can count the requests.
 */
export function FriendsSection({ state: { friends, error, reload: load } }: { state: FriendsState }) {
  const [status, setStatus] = useState<{ text: string; error?: boolean }>();
  const [busy, setBusy] = useState<string>();
  // the friend whose Remove was pressed once: a second press removes them
  const [removing, setRemoving] = useState<string>();

  const act = async (key: string, work: () => Promise<unknown>, done: string) => {
    setBusy(key);
    try {
      await work();
      await load();
      setStatus({ text: done });
    } catch (e) {
      setStatus({ text: e instanceof Error ? e.message : "That didn't work. Try again.", error: true });
    } finally {
      setBusy(undefined);
      setRemoving(undefined);
    }
  };

  const copy = async (code: string) => {
    try {
      await navigator.clipboard.writeText(inviteUrl(code));
      setStatus({ text: "Friend link copied." });
    } catch {
      setStatus({ text: "Couldn't copy the link: select it and copy it yourself.", error: true });
    }
  };

  return (
    <section id="friends" className="acct-card fr-section" aria-labelledby="friends-title">
      <div className="hist-head">
        <h2 id="friends-title">Friends{friends ? ` · ${friends.friends.length}` : ""}</h2>
      </div>
      {error && (
        <p className="fr-status error" role="alert">
          {error}
        </p>
      )}
      {!friends && !error && <p>Loading your friends…</p>}
      {friends && (
        <>
          {friends.incoming.length > 0 && (
            <>
              <h3>Asked to be your friend</h3>
              <ul className="fr-list">
                {friends.incoming.map((f) => (
                  <Row key={f.id} friend={f} note={`Asked ${activeAgo(f.since)}`}>
                    <button
                      type="button"
                      className="abtn gold"
                      disabled={!!busy}
                      onClick={() => act(f.id, () => friendsApi.accept(f.id), `You and ${f.name} are friends now.`)}
                    >
                      Accept
                    </button>
                    <button
                      type="button"
                      className="abtn"
                      disabled={!!busy}
                      onClick={() => act(f.id, () => friendsApi.remove(f.id), `Declined ${f.name}'s request.`)}
                    >
                      Decline
                    </button>
                  </Row>
                ))}
              </ul>
            </>
          )}

          <h3>Your friends</h3>
          {friends.friends.length ? (
            <ul className="fr-list">
              {friends.friends.map((f) => (
                <Row key={f.id} friend={f} note={`Friends since ${dayText(f.since)}`} link>
                  {removing === f.id ? (
                    <>
                      <button
                        type="button"
                        className="abtn danger"
                        disabled={!!busy}
                        // the button pressed has gone: focus stays on the choice that replaced it
                        autoFocus
                        onClick={() => act(f.id, () => friendsApi.remove(f.id), `Removed ${f.name} from your friends.`)}
                      >
                        Remove {f.name}
                      </button>
                      <button type="button" className="abtn" onClick={() => setRemoving(undefined)}>
                        Keep
                      </button>
                    </>
                  ) : (
                    <button type="button" className="abtn" disabled={!!busy} onClick={() => setRemoving(f.id)}>
                      Remove
                    </button>
                  )}
                </Row>
              ))}
            </ul>
          ) : (
            <p className="acct-empty">No friends yet. Add the players you meet when a game ends, or send someone your friend link.</p>
          )}

          {friends.outgoing.length > 0 && (
            <>
              <h3>Waiting for an answer</h3>
              <ul className="fr-list">
                {friends.outgoing.map((f) => (
                  <Row key={f.id} friend={f} note={`Asked ${activeAgo(f.since)}`}>
                    <button
                      type="button"
                      className="abtn"
                      disabled={!!busy}
                      onClick={() => act(f.id, () => friendsApi.remove(f.id), `Took back your request to ${f.name}.`)}
                    >
                      Take back
                    </button>
                  </Row>
                ))}
              </ul>
            </>
          )}

          <h3>Your friend link</h3>
          <p>Whoever opens it can ask to be your friend; you still choose whether to accept. Make a new link to stop the old one working.</p>
          <div className="fr-link">
            <input id="friend-link" type="text" readOnly value={inviteUrl(friends.inviteCode)} aria-label="Your friend link" onFocus={(e) => e.target.select()} />
            <button type="button" className="abtn gold" onClick={() => copy(friends.inviteCode)}>
              Copy link
            </button>
            <button type="button" className="abtn" disabled={!!busy} onClick={() => act("invite", friendsApi.newInvite, "Made a new friend link. The old one no longer works.")}>
              New link
            </button>
          </div>
        </>
      )}
      <p className={`fr-status ${status?.error ? "error" : ""}`} role="status">
        {status?.text}
      </p>
    </section>
  );
}

function Row({ friend, note, link, children }: { friend: Friend; note: string; link?: boolean; children: ReactNode }) {
  return (
    <li className="fr-row">
      <FriendDot name={friend.name} color={friend.color} />
      <div className="fr-who">
        {link ? <Link to={`/friends/${friend.id}`}>{friend.name}</Link> : <b>{friend.name}</b>}
        <small>{note}</small>
      </div>
      {children}
    </li>
  );
}

/** For a guest: why there's no friends list, and the way to one. */
export function FriendsSignUp({ onSignUp }: { onSignUp(): void }) {
  return (
    <section id="friends" className="acct-card fr-section" aria-labelledby="friends-title">
      <div className="hist-head">
        <h2 id="friends-title">Friends</h2>
      </div>
      <p>Sign up to add the players you meet as friends and see each other's passports.</p>
      <button type="button" className="abtn gold" onClick={onSignUp}>
        Sign up
      </button>
    </section>
  );
}
