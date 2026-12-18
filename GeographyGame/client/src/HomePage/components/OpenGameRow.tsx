import type { CSSProperties } from "react";
import { GameMode, MAX_PLAYERS, type JoinableGame } from "../../api/types";
import { gameRegionFor } from "../destinations";
import { activeAgo, roomCode } from "../utils/format";
import RegionArt from "./RegionArt";
import SeatMeter from "./SeatMeter";

export default function OpenGameRow({
  game,
  disabled,
  pending,
  onJoin,
}: {
  game: JoinableGame;
  disabled: boolean;
  pending: boolean;
  onJoin(gameId: string, tileSet: number): void;
}) {
  const region = gameRegionFor(game.region);

  return (
    <li className="open-game" style={{ "--band": region.color } as CSSProperties}>
      <RegionArt region={region} tone="dark" />
      <div className="info">
        <b>
          {region.name}
          {game.mode === GameMode.FreePlay ? <span className="badge free">🎲 Free play</span> : <span className="badge tour">🛂 Grand Tour</span>}{" "}
          <small>· {roomCode(game.id)}</small>
        </b>
        <small>
          {game.playerCount} of {MAX_PLAYERS} players · active {activeAgo(game.lastActiveOn)}
        </small>
        <SeatMeter playerCount={game.playerCount} />
      </div>
      <button
        type="button"
        className="btn-gold"
        disabled={disabled}
        onClick={() => onJoin(game.id, game.region)}
        aria-label={`Join ${region.name} game ${roomCode(game.id)}`}
      >
        {pending ? "Joining…" : "Join"}
      </button>
    </li>
  );
}
