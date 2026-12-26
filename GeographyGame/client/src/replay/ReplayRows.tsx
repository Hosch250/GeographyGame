import type { CSSProperties } from "react";
import type { Replay } from "../api/replay";
import { GameSessionContext } from "../game/hooks/GameSessionContext";
import { Tile } from "../game/pieces/Tile";
import { Avatar } from "../game/primitives/Avatar";
import { playerColor } from "../game/players/colors";
import { Route } from "../game/route/Route";
import { MovedStopContext } from "../game/route/useStops";
import { frameGame, idleSession, placedAt, sees, unitOf, type View } from "./model";

/** A day board stacks a day's slots, so it has room for larger tiles than a continent's row of ten. */
const tileWidth = (replay: Replay) => (replay.destination || replay.route ? 62 : 52);
const GAP = 12;

type Props = { replay: Replay; at: number; view: View; links: number[][]; publicHands: boolean[][] };

/**
 * Every seat's route at the frame, drawn with the game's own board (a row, a day board or a trail board), each inside
 * a game whose `me` is that seat. In one seat's view, the other routes are face down, as they were in play, until the
 * winner's is shown at the end.
 */
export function ReplayRows({ replay, at, view, links, publicHands }: Props) {
  const frame = replay.frames[at];
  const won = at === replay.frames.length - 1;
  const placed = placedAt(frame);
  const unit = unitOf(replay);
  const total = replay.routeLength - 1;
  const TILE = tileWidth(replay);

  return (
    <div className="rpl-rows">
      {replay.players.map((player, seat) => {
        const winner = won && seat === replay.winningPlayerIndex;
        const shown = sees(view, seat) || winner;
        const hand = frame.hands[seat];
        const handShown = sees(view, seat) || publicHands[at][seat];
        const active = frame.player === seat;
        const n = links[at][seat];
        const status = winner ? `Winner · ${n}/${total} ${unit}` : shown ? `${n}/${total} ${unit}` : "Route hidden";
        return (
          <div
            key={seat}
            className={`rpl-row ${active ? "active" : ""} ${winner ? "winner" : ""}`}
            style={{ "--pc": playerColor(seat) } as CSSProperties}
          >
            <div className="rpl-who">
              <Avatar name={player.name} index={seat} turn={active} />
              <div>
                <b>
                  {player.name}
                  {player.isMe && <em> (you)</em>}
                </b>
                <span>{status}</span>
                <div className="rpl-meter" aria-hidden="true">
                  {Array.from({ length: total }, (_, i) => (
                    <i key={i} className={shown && i < n ? "on" : ""} />
                  ))}
                </div>
              </div>
            </div>
            {/* scrolls sideways on a phone, so it takes focus for the arrow keys */}
            <div className="rpl-route" tabIndex={0} role="group" aria-label={`${player.name}'s route`}>
              {shown ? (
                <GameSessionContext.Provider value={{ ...idleSession, game: frameGame(replay, frame, seat) }}>
                  <MovedStopContext.Provider value={sees(view, seat) ? (placed.get(seat) ?? null) : null}>
                    <Route variant="row" tileWidth={TILE} gap={GAP} />
                  </MovedStopContext.Provider>
                </GameSessionContext.Provider>
              ) : (
                <div className="rpl-backs">
                  {frame.routes[seat].map((t, i) => (
                    <Tile key={i} variant={t ? "back" : "empty"} width={TILE * 0.8} label={`${i + 1}`} />
                  ))}
                </div>
              )}
            </div>
            <div className="rpl-hand">
              {hand ? <Tile tile={hand} width={TILE} variant={handShown ? "face" : "back"} /> : <Tile width={TILE} label="—" />}
              <span>In hand</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
