import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ATLAS_DECK_IDS } from "../../atlas/data";
import { DECK_LABELS, deckForTileSet } from "../../details/decks";
import { GamePlaceSheet } from "../../details/GamePlaceSheet";
import { useUser } from "../../user/userContext";
import { templateLetter } from "../destination";
import { useGame, useGameSessionContext } from "../hooks/GameSessionContext";
import { useViewState } from "../hooks/useViewState";
import { GameBackdrop } from "../map/GameMap";
import { Avatar } from "../primitives/Avatar";
import { Brand } from "../primitives/Brand";
import { GlassPanel } from "../primitives/GlassPanel";
import { TemplatePicker } from "./TemplatePicker";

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
  const canStart = isHost && game.players.length >= game.minPlayers;

  const [draftName, setDraftName] = useState(user?.name ?? "");
  const [copied, setCopied] = useState(false);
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

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard blocked: the address bar still has the link
    }
  };

  const seats = Array.from({ length: game.maxPlayers }, (_, i) => game.players[i]);
  const { destination } = game;

  return (
    <>
      <GameBackdrop />
      <GlassPanel className={`center-card ${destination ? "wide" : ""}`}>
        <Brand />
        <div>
          <h2>{destination ? `${destination.title}: waiting for players` : "Waiting for players"}</h2>
          <p>
            {game.players.length} of {game.maxPlayers} seats taken. The host starts the game once at least {game.minPlayers} players have
            joined.
          </p>
        </div>

        <ul className="seats">
          {seats.map((player, i) =>
            player ? (
              <li key={i} className="seat">
                <Avatar name={player.name} index={i} />
                <span>
                  {player.name}
                  {player.isMe && " (you)"}
                </span>
                {destination && (
                  <span className={`tag tpl-tag ${player.template == null ? "none" : ""}`}>
                    {player.template == null ? "No template yet" : `Template ${templateLetter(player.template)}`}
                  </span>
                )}
                {i === 0 && <span className={`tag ${destination ? "host" : ""}`}>Host</span>}
              </li>
            ) : (
              <li key={i} className="seat open">
                Open seat
              </li>
            ),
          )}
        </ul>

        {destination && (
          <TemplatePicker
            game={game}
            destination={destination}
            busy={busy}
            onPick={
              inGame
                ? (template) => run((api) => api.chooseTemplate(game.id, template))
                : full || !user
                  ? null
                  : setJoinTemplate
            }
            joining={inGame || full ? undefined : { template: joinTemplate }}
          />
        )}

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

        <div className="row">
          {!inGame && (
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
          <button type="button" className="btn" onClick={copyLink}>
            {copied ? "Link copied" : "Copy invite link"}
          </button>
          {inGame && (
            <button type="button" className="btn" disabled={busy} onClick={leave}>
              Leave
            </button>
          )}
        </div>

        {atlasDeck && (
          <a className="btn explore" href={`/atlas?deck=${atlasDeck}&tab=route`} target="_blank" rel="noopener">
            🧭 Explore the {factsDeck ? DECK_LABELS[factsDeck] : ""} deck
          </a>
        )}
      </GlassPanel>
      <GamePlaceSheet view={view} />
    </>
  );
}
