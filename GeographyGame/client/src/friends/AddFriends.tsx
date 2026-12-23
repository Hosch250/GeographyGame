import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { friendsApi, type GameFriend, type GameFriends } from "../api/friends";
import { useUser } from "../user/userContext";
import "./friends.css";

/**
 * The other signed-up players in a game the player was in, each with a way to ask them to be friends: after the game
 * and in its replay. Nothing shows when there's no one to add, and a guest is pointed to signing up.
 */
export function AddFriends({ gameId }: { gameId: string }) {
  const { me } = useUser();
  const [seen, setSeen] = useState<GameFriends>();
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!me) return;
    let live = true;
    // a game the player wasn't in has no one for them to add: nothing shows
    friendsApi.inGame(gameId).then(
      (s) => live && setSeen(s),
      () => live && setSeen(undefined),
    );
    return () => {
      live = false;
    };
  }, [gameId, me]);

  if (!seen || seen.players.length === 0) return null;

  if (!seen.signedUp) {
    return (
      <p className="fr-game-note">
        <Link to="/account">Sign up</Link> to add {list(seen.players.map((p) => p.name))} as {seen.players.length === 1 ? "a friend" : "friends"}.
      </p>
    );
  }

  const ask = async (player: GameFriend) => {
    setBusy(true);
    try {
      const result = await friendsApi.askFromGame(gameId, player.seat);
      setSeen((s) => s && { ...s, players: s.players.map((p) => (p.seat === player.seat ? { ...p, ...result } : p)) });
      setStatus(result.state === "Friends" ? `You and ${player.name} are friends now.` : `Asked ${player.name} to be friends.`);
    } catch (e) {
      setStatus(e instanceof Error ? e.message : "That didn't work. Try again.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="fr-game" role="group" aria-labelledby={`fr-game-${gameId}`}>
      <span id={`fr-game-${gameId}`} className="fr-game-label">
        Friends:
      </span>
      {seen.players.map((p) =>
        p.state === "Friends" && p.friendId ? (
          <Link key={p.seat} className="btn" to={`/friends/${p.friendId}`}>
            <span aria-hidden="true">✓ </span>
            <span className="visually-hidden">Friends with </span>
            {p.name}
          </Link>
        ) : p.state === "Sent" ? (
          <span key={p.seat} className="fr-asked">
            Asked {p.name}
          </span>
        ) : (
          <button key={p.seat} type="button" className="btn" disabled={busy} onClick={() => ask(p)}>
            {p.state === "Received" ? `Accept ${p.name}` : `Add ${p.name}`}
          </button>
        ),
      )}
      <span className="visually-hidden" role="status">
        {status}
      </span>
    </div>
  );
}

const list = (names: string[]) => (names.length <= 1 ? names.join("") : `${names.slice(0, -1).join(", ")} and ${names.at(-1)}`);
