import type { CSSProperties } from "react";
import { useGame } from "../hooks/GameSessionContext";
import { countLinks, useTurn } from "../hooks/useTurn";
import { Avatar } from "../primitives/Avatar";
import { playerColor } from "./colors";

type PlayerView = {
  index: number;
  name: string;
  you: boolean;
  turn: boolean;
  state: string;
  /** Border count, only once someone has won, and only for players we can see (you and the winner). */
  links: number | null;
  /** Links in a complete route: one fewer than the stops. */
  total: number;
};

function usePlayers(): PlayerView[] {
  const game = useGame();
  const turn = useTurn();
  const n = game.players.length;
  const maxLinks = (game.routeLength ?? 10) - 1;

  return game.players.map((player, index) => {
    const isTurn = !turn.finished && index === game.currentPlayerIndex;
    let state: string;
    if (turn.finished) {
      state = index === game.winningPlayerIndex ? "Winner" : "Final";
    } else if (isTurn) {
      state = player.isMe ? "Your turn" : player.bot != null ? "Thinking…" : "Playing…";
    } else {
      state = index === (game.currentPlayerIndex + 1) % n ? "Up next" : "Waiting";
    }

    let links: number | null = null;
    if (turn.finished) {
      if (index === game.winningPlayerIndex && game.winningPlayer) {
        links = countLinks(game.winningPlayer.tileSet);
      } else if (player.isMe) {
        links = countLinks(turn.route);
      }
    }

    return { index, name: player.name, you: player.isMe, turn: isTurn, state, links, total: maxLinks };
  });
}

/**
 * `cards`: desktop bottom mode. `stack`: overlapping avatars with the active player expanded.
 * `avatars`: a row (or column) of avatars, for mobile and slim columns.
 * Progress stays hidden until someone wins.
 */
export function PlayerList({ style, column }: { style: "cards" | "stack" | "avatars"; column?: boolean }) {
  const players = usePlayers();
  const game = useGame();
  const unit = game.destination || game.route ? "links" : "borders";

  if (style === "cards") {
    return (
      <div className="pcards">
        {players.map((p) => (
          <div key={p.index} className={`pcard ${p.turn ? "turn" : ""}`} style={{ "--pc": playerColor(p.index) } as CSSProperties}>
            <Avatar name={p.name} index={p.index} />
            <div className="pinfo">
              <div className="pname">
                {p.name}
                {p.you && <em> (you)</em>}
              </div>
              <div className="psub">
                {p.turn ? <b>{p.state}</b> : p.state}
                {p.links != null && ` · ${p.links}/${p.total} ${unit}`}
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (style === "stack") {
    return (
      <div className="pstack">
        {players.map((p) =>
          p.turn ? (
            <div key={p.index} className="pstk" style={{ "--pc": playerColor(p.index) } as CSSProperties}>
              <Avatar name={p.name} index={p.index} />
              <div>
                {p.you ? "You" : p.name}
                <small>{p.state}</small>
              </div>
            </div>
          ) : (
            <Avatar key={p.index} name={p.name} index={p.index} title={`${p.name}${p.you ? " (you)" : ""} · ${p.state}${p.links != null ? ` · ${p.links}/${p.total}` : ""}`} />
          ),
        )}
      </div>
    );
  }

  return (
    <div className={`pavs ${column ? "column" : ""}`}>
      {players.map((p) => (
        <Avatar
          key={p.index}
          name={p.name}
          index={p.index}
          size="lg"
          turn={p.turn}
          title={`${p.name}${p.you ? " (you)" : ""} · ${p.state}`}
          badge={p.links ?? undefined}
        />
      ))}
    </div>
  );
}
