import { BotKind, type Game } from "../../../api/types";
import { templateLetter } from "../../destination";
import { Avatar } from "../../primitives/Avatar";

/** How each bot is offered: one simple, one stronger, and nothing about how they play. */
const BOT_LABELS: Record<BotKind, string> = {
  [BotKind.Basic]: "Basic bot",
  [BotKind.Counting]: "Advanced bot",
};

type Props = {
  game: Game;
  /** The host can seat a bot in an open seat and take one out again. */
  host?: { busy: boolean; onAddBot: (bot: BotKind) => void; onRemoveBot: (botId: string) => void };
};

/**
 * Every seat: who sits there, with their template in a destination game and the host marked, or open. The host can
 * put a bot in any open seat; the bot then plays that seat's turns.
 */
export function SeatList({ game, host }: Props) {
  const seats = Array.from({ length: game.maxPlayers }, (_, i) => game.players[i]);
  const { destination } = game;
  return (
    <ul className="seats">
      {seats.map((player, i) =>
        player ? (
          <li key={i} className={`seat ${player.bot != null ? "bot" : ""}`}>
            <Avatar name={player.name} index={i} />
            <span>
              {player.name}
              {player.isMe && " (you)"}
            </span>
            {player.bot != null && (
              <span className="tag bot-tag">🤖 Bot</span>
            )}
            {destination && (
              <span className={`tag tpl-tag ${player.template == null ? "none" : ""}`}>
                {player.template == null ? "No template yet" : `Template ${templateLetter(player.template)}`}
              </span>
            )}
            {i === 0 && <span className={`tag ${destination ? "host" : ""}`}>Host</span>}
            {host && player.bot != null && player.botId && (
              <button
                type="button"
                className="btn seat-remove"
                disabled={host.busy}
                aria-label={`Remove ${player.name}`}
                onClick={() => host.onRemoveBot(player.botId!)}
              >
                Remove
              </button>
            )}
          </li>
        ) : (
          <li key={i} className="seat open">
            <span>Open seat</span>
            {host && (
              <select
                className="field seat-bot"
                aria-label={`Seat ${i + 1}: add a bot`}
                value=""
                disabled={host.busy}
                onChange={(e) => e.target.value !== "" && host.onAddBot(Number(e.target.value) as BotKind)}
              >
                <option value="">Add a bot…</option>
                {Object.values(BotKind).map((kind) => (
                  <option key={kind} value={kind}>
                    {BOT_LABELS[kind]}
                  </option>
                ))}
              </select>
            )}
          </li>
        ),
      )}
    </ul>
  );
}
