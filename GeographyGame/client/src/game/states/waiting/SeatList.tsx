import type { Game } from "../../../api/types";
import { templateLetter } from "../../destination";
import { Avatar } from "../../primitives/Avatar";

/** Every seat: who sits there, with their template in a destination game and the host marked, or open. */
export function SeatList({ game }: { game: Game }) {
  const seats = Array.from({ length: game.maxPlayers }, (_, i) => game.players[i]);
  const { destination } = game;
  return (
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
  );
}
