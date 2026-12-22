import type { CSSProperties } from "react";
import { Link } from "react-router-dom";
import type { AccountGame } from "../../api/account";
import { destinationFor, gameRegionFor } from "../../HomePage/destinations";
import { activeAgo } from "../../HomePage/utils/format";

const RESULT_LABELS: Record<AccountGame["result"], string> = {
  Waiting: "Waiting",
  Playing: "In progress",
  Won: "Won",
  Lost: "Lost",
  Left: "Left",
};

const gameNote = (game: AccountGame) => {
  const turns = `${game.turns} turn${game.turns === 1 ? "" : "s"}`;
  switch (game.result) {
    case "Waiting":
      return "Waiting for players";
    case "Playing":
      return `${turns} so far`;
    case "Left":
      return game.turns ? `Left after ${turns}` : "Left before starting";
    default:
      return turns;
  }
};

/** One past or running game, with a link to resume or view it. */
export function GameRow({ game }: { game: AccountGame }) {
  const deck = gameRegionFor(game.tileSet);
  const live = game.result === "Playing" || game.result === "Waiting";
  return (
    <li className="grow" style={{ "--band": deck.color } as CSSProperties}>
      <div className="gi">
        <b>
          {deck.name} <span className={`rpill ${game.result.toLowerCase()}`}>{RESULT_LABELS[game.result]}</span>
        </b>
        <small>
          {destinationFor(game.tileSet) ? "Trip" : "Border chain"} · {game.players} player
          {game.players === 1 ? "" : "s"} · {activeAgo(game.lastActiveOn)} · {gameNote(game)}
        </small>
      </div>
      <Link to={`/${game.id}`} className={live ? "abtn gold" : "abtn"}>
        {live ? "Resume" : "View"}
      </Link>
      {(game.result === "Won" || game.result === "Lost") && (
        <Link to={`/${game.id}/replay`} className="abtn">
          ▶ Replay
        </Link>
      )}
    </li>
  );
}
