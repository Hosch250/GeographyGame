import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ATLAS_DECK_IDS } from "../../atlas/data";
import { DECK_LABELS, deckForTileSet } from "../../details/decks";
import { GamePlaceSheet } from "../../details/GamePlaceSheet";
import { gameRegionFor } from "../../HomePage/destinations";
import { ActionType } from "../../api/types";
import { useUser } from "../../user/userContext";
import { useGame, useGameSessionContext } from "../hooks/GameSessionContext";
import { useViewState } from "../hooks/useViewState";
import { GameBackdrop } from "../map/GameMap";
import { Brand } from "../primitives/Brand";
import { DeckChip } from "../primitives/DeckChip";
import { GlassPanel } from "../primitives/GlassPanel";
import { TemplatePicker } from "./TemplatePicker";
import { InviteLinkButton } from "./waiting/InviteLinkButton";
import { SeatList } from "./waiting/SeatList";

/**
 * Before the game starts: seats, join or leave, change your name, and (host only) start. In a destination game each
 * player also picks an itinerary template.
 */
export function WaitingRoom() {
  const game = useGame();
  const { run, busy } = useGameSessionContext();
  const { me: user, setName } = useUser();
  const navigate = useNavigate();
  const view = useViewState();
  const factsDeck = deckForTileSet(game.tileSet);
  const atlasDeck = ATLAS_DECK_IDS[game.tileSet];

  const meIndex = game.players.findIndex((p) => p.isMe);
  const inGame = meIndex !== -1;
  const isHost = meIndex === 0;
  const full = game.players.length >= game.maxPlayers;
  // the host took this visitor out of the waiting room; the server won't let them join again
  const removed = !inGame && !!game.removedMe;
  const canStart = isHost && game.players.length >= game.minPlayers;
  // the server offers goal cards on continent decks only
  const canSetGoals = isHost && !!game.me?.nextActionTypes.includes(ActionType.SetGoals);

  const [draftName, setDraftName] = useState(user?.name ?? "");
  const currentName = inGame ? game.players[meIndex].name : (user?.name ?? "");
  const nameChanged = draftName.trim() !== currentName && draftName.trim() !== "";

  // destination games: the template a visitor picks before joining (the server requires one)
  const [joinTemplate, setJoinTemplate] = useState<number | null>(null);
  const needsTemplate = !!game.destination && joinTemplate == null;

  const join = async () => {
    const name = draftName.trim();
    if (await run((api) => api.joinGame(game.id, name, game.destination ? (joinTemplate ?? undefined) : undefined))) {
      setName(name);
    }
  };

  const rename = async () => {
    const name = draftName.trim();
    if (await run((api) => api.changeName(game.id, name))) {
      setName(name);
    }
  };

  const leave = async () => {
    if (await run((api) => api.leaveGame(game.id))) {
      navigate("/");
    }
  };

  const { destination } = game;
  const deckName = destination?.title ?? gameRegionFor(game.tileSet).name;
  const missing = game.minPlayers - game.players.length;

  return (
    <>
      <GameBackdrop />
      <GlassPanel className={`center-card ${destination ? "wide" : ""}`}>
        <Brand />
        <div>
          <h2>{deckName}: waiting for players</h2>
          <DeckChip />
          <p>
            {game.players.length} of {game.maxPlayers} seats taken. The host starts the game once at least {game.minPlayers} players have
            joined{isHost ? ", and can fill any open seat with a bot" : ""}.
            {game.isPrivate && !isHost && " This game is private: it isn't listed on the home page."}
          </p>
        </div>

        <SeatList
          game={game}
          host={
            isHost
              ? {
                  busy,
                  onAddBot: (bot) => run((api) => api.addBot(game.id, bot)),
                  onRemoveBot: (botId) => run((api) => api.removeBot(game.id, botId)),
                  onRemovePlayer: (seat, name) => run((api) => api.removePlayer(game.id, seat, name)),
                }
              : undefined
          }
        />

        {isHost && (
          <label className="privacy">
            <input
              type="checkbox"
              checked={!!game.isPrivate}
              disabled={busy}
              onChange={(e) => run((api) => api.setPrivate(game.id, e.target.checked))}
            />
            <span>
              <strong>Private game.</strong> It isn't listed on the home page, so only people you send the invite link to can join.
            </span>
          </label>
        )}

        {canSetGoals && (
          <label className="privacy">
            <input
              type="checkbox"
              checked={!!game.goalsOn}
              disabled={busy}
              onChange={(e) => run((api) => api.setGoals(game.id, e.target.checked))}
            />
            <span>
              <strong>🎒 Goal cards.</strong> Everyone is dealt three secret goals at the start and keeps one, like "3 places exporting
              coffee". A finished route only wins if it meets your goal.
            </span>
          </label>
        )}
        {game.goalsOn && !isHost && (
          <p className="goals-on">
            🎒 <strong>Goal cards are on.</strong> You'll keep one of three secret goals at the start, and your route only wins if it
            meets it.
          </p>
        )}

        {destination && (
          <TemplatePicker
            game={game}
            destination={destination}
            busy={busy}
            onPick={
              inGame
                ? (template) => run((api) => api.chooseTemplate(game.id, template))
                : full || !user || removed
                  ? null
                  : setJoinTemplate
            }
            joining={inGame || full || removed ? undefined : { template: joinTemplate }}
          />
        )}

        {!removed && (
          <label className="row">
            <input
              className="field"
              value={draftName}
              maxLength={40}
              placeholder="Your name"
              aria-label="Your name"
              onChange={(e) => setDraftName(e.target.value)}
            />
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

        <a className="btn explore" href={`/deck/${game.tileSet}`} target="_blank" rel="noopener">
          🧩 See every tile in the deck
        </a>
        {atlasDeck && (
          <a className="btn explore" href={`/atlas?deck=${atlasDeck}&tab=route`} target="_blank" rel="noopener">
            🧭 Explore the {factsDeck ? DECK_LABELS[factsDeck] : ""} deck on the atlas
          </a>
        )}
      </GlassPanel>
      <GamePlaceSheet view={view} />
    </>
  );
}
