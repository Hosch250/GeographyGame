import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useUser } from "../../../user/userContext";
import { useGame, useGameSessionContext } from "../../hooks/GameSessionContext";
import { InviteLinkButton } from "./InviteLinkButton";

/**
 * The waiting room's own controls: your name (renamed once seated), join, leave, the invite link, and for the host,
 * start, with what start still needs. `joinTemplate` is the itinerary a visitor picked in a destination game.
 */
export function SeatControls({ joinTemplate }: { joinTemplate: number | null }) {
  const game = useGame();
  const { run, busy } = useGameSessionContext();
  const { me: user, setName } = useUser();
  const navigate = useNavigate();

  const meIndex = game.players.findIndex((p) => p.isMe);
  const inGame = meIndex !== -1;
  const isHost = meIndex === 0;
  const full = game.players.length >= game.maxPlayers;
  // the host took this visitor out of the waiting room; the server won't let them join again
  const removed = !inGame && !!game.removedMe;
  const canStart = isHost && game.players.length >= game.minPlayers;
  const missing = game.minPlayers - game.players.length;
  // destination games: the server requires a template to join
  const needsTemplate = !!game.destination && joinTemplate == null;

  const [draftName, setDraftName] = useState(user?.name ?? "");
  const currentName = inGame ? game.players[meIndex].name : (user?.name ?? "");
  const nameChanged = draftName.trim() !== currentName && draftName.trim() !== "";

  const join = async () => {
    const name = draftName.trim();
    if (await run((api) => api.joinGame(game.id, name, game.destination ? (joinTemplate ?? undefined) : undefined))) setName(name);
  };
  const rename = async () => {
    const name = draftName.trim();
    if (await run((api) => api.changeName(game.id, name))) setName(name);
  };
  const leave = async () => {
    if (await run((api) => api.leaveGame(game.id))) navigate("/");
  };

  return (
    <>
      {!removed && (
        <label className="row">
          <input className="field" value={draftName} maxLength={40} placeholder="Your name" aria-label="Your name" onChange={(e) => setDraftName(e.target.value)} />
          {inGame && (
            <button type="button" className="btn" disabled={busy || !nameChanged} onClick={rename}>
              Rename
            </button>
          )}
        </label>
      )}

      <div className="row">
        {removed && <p>The host removed you from this game.</p>}
        {!inGame && !removed && (
          <button type="button" className="btn primary" disabled={busy || full || !user || needsTemplate} onClick={join}>
            {full ? "Game is full" : needsTemplate ? "Pick a template to join" : "Join game"}
          </button>
        )}
        {isHost && (
          <button type="button" className="btn primary" disabled={busy || !canStart} onClick={() => run((api) => api.startGame(game.id))}>
            Start game
          </button>
        )}
        {inGame && !isHost && <p>Waiting for the host to start…</p>}
        {!removed && <InviteLinkButton />}
        {inGame && (
          <button type="button" className="btn" disabled={busy} onClick={leave}>
            Leave
          </button>
        )}
      </div>
      {isHost && missing > 0 && (
        <p className="start-why">
          Start needs {missing === 1 ? "one more player" : `${missing} more players`}. Share the invite link, or add a bot to an open
          seat.
        </p>
      )}
    </>
  );
}
