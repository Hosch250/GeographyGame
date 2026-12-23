import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Link } from "react-router-dom";
import { getGameAchievements, type GameAchievements } from "../api/achievements";
import { GameMode, GameState, type Game } from "../api/types";
import { ACHIEVEMENT_BY_ID, categoryOf } from "../achievements/catalog";
import Medal from "../achievements/Medal";
import { deckLabel, earnedTitle, progressText } from "../achievements/model";
import { useUser } from "../user/userContext";
import { usePlayAgain } from "./hooks/usePlayAgain";
import "../achievements/achievements.css";

const SEEN_KEY = (gameId: string) => `achievements-seen-${gameId}`;

/**
 * The achievements a finished Grand Tour game earned the player, fetched once per game; `onDone` runs straight away
 * when there's nothing to show.
 */
function useGameAchievements(game: Game, onDone: () => void) {
  const { me } = useUser();
  const [result, setResult] = useState<GameAchievements>();
  const asked = useRef(false);

  const ended = game.gameState === GameState.Finished && game.winningPlayerIndex !== null;
  const inGame = game.players.some((p) => p.isMe);
  const applies = ended && inGame && game.mode === GameMode.GrandTour;

  useEffect(() => {
    if (!ended || asked.current) return;
    if (!applies || !me || localStorage.getItem(SEEN_KEY(game.id))) {
      asked.current = true;
      onDone();
      return;
    }
    asked.current = true;
    getGameAchievements(game.id).then(
      (loaded) => {
        localStorage.setItem(SEEN_KEY(game.id), "1");
        // nothing earned and nothing under way: no card
        if (loaded.earned.length || loaded.nearly) setResult(loaded);
        else onDone();
      },
      // no card is better than an error over the final board; the account page lists them anyway
      () => onDone(),
    );
  }, [ended, applies, me, game.id, onDone]);
  return [result, setResult] as const;
}

/** Who won, the deck, and the goal the winner's route met. */
function WinHead({ game }: { game: Game }) {
  const winner = game.players[game.winningPlayerIndex!];
  const won = winner?.isMe === true;
  const trip = game.destination != null;
  const route = game.route ?? null;
  const done = route ? (route.kind === 0 ? "Trail complete" : "Journey complete") : trip ? "Trip planned" : "Route complete";
  const finished = route ? (route.kind === 0 ? "finished the trail" : "finished the journey") : trip ? "planned their trip" : "completed their route";
  const title = won ? `${done}. You win!` : `${winner?.name ?? "Someone"} ${finished} and wins!`;
  return (
    <div className="win-head">
      <div className="trophy" aria-hidden="true">
        {won ? "🏆" : "🧭"}
      </div>
      <div>
        <h2 id="win-title">{title}</h2>
        <p>
          {deckLabel(game.tileSet)} · {game.players.length} players
        </p>
        {winner?.goal && (
          <p className="win-goal">
            {won ? "Your" : `${winner.name}'s`} route met {winner.goal.icon} {winner.goal.title}.
          </p>
        )}
      </div>
    </div>
  );
}

/** The achievements earned, each turning up after the one before. */
function EarnedList({ earned }: { earned: GameAchievements["earned"] }) {
  return (
    <ul className="earned">
      {earned.map((e, i) => {
        const def = ACHIEVEMENT_BY_ID[e.id];
        if (!def) return null;
        return (
          <li
            key={`${e.id}-${e.deck}`}
            className="earned-item"
            style={{ animationDelay: `${0.25 + i * 0.45}s`, "--c": categoryOf(def).color } as CSSProperties}
          >
            <Medal def={def} />
            <div>
              <b>
                {earnedTitle(def, e)}
                <span className="new">NEW</span>
              </b>
              <small>{e.why ?? def.how}</small>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

/**
 * When a Grand Tour game the player is in ends, says who won and shows the achievements the game earned them, one
 * after another, with the one they're closest to next. Once per game, and only when there's something to show; `onDone` runs when it's closed or not shown.
 */
export default function GameOverCard({ game, onDone }: { game: Game; onDone(): void }) {
  const [result, setResult] = useGameAchievements(game, onDone);
  const { playAgain, starting } = usePlayAgain(game.tileSet, game.mode, game.isPrivate, game.goalsOn);

  if (!result) return null;

  const close = () => {
    setResult(undefined);
    onDone();
  };
  const won = game.players[game.winningPlayerIndex!]?.isMe === true;
  const nearly = result.nearly && ACHIEVEMENT_BY_ID[result.nearly.id];

  return (
    <div className="ach-scrim" onClick={(e) => e.target === e.currentTarget && close()}>
      <div className="win-card" role="dialog" aria-modal="true" aria-labelledby="win-title">
        <WinHead game={game} />
        <div className="earned-title">
          <h3>Achievements earned</h3>
          <span>{result.earned.length ? `${result.earned.length} new` : "None new this time"}</span>
        </div>
        {result.earned.length > 0 && <EarnedList earned={result.earned} />}
        {!won && result.earned.length > 0 && <p className="loser-note">Losing still counts: every finished game moves you along.</p>}
        {nearly && result.nearly && (
          <div className="nearly">
            <span aria-hidden="true">{nearly.icon}</span>
            <span>{progressText(nearly, result.nearly)}</span>
            <span className="bar" aria-hidden="true">
              <i style={{ width: `${(100 * result.nearly.have) / result.nearly.need}%` }} />
            </span>
          </div>
        )}
        <div className="win-actions">
          <button type="button" className="wbtn gold" onClick={playAgain} disabled={starting} autoFocus>
            Play again
          </button>
          <Link className="wbtn" to={`/${game.id}/replay`}>
            ▶ Watch the replay
          </Link>
          <Link className="wbtn" to="/account#achievements">
            See all achievements
          </Link>
          <button type="button" className="wbtn ghost" onClick={close}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
