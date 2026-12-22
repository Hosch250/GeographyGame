import { useState, type CSSProperties } from "react";
import { GameState, type Game, type Goal, type Player } from "../../api/types";
import { useGame } from "../hooks/GameSessionContext";
import { countLinks, useTurn } from "../hooks/useTurn";
import { GoalCard, GoalProgressView } from "./GoalCard";
import { FAMILY_COLOR, countingNames, progressShape, progressText } from "./goals";

/** "Route 7 of 9 links · Goal 2 of 3", amber once the route is complete but the goal isn't. Announced as it changes. */
function Readiness({ goal }: { goal: Goal }) {
  const game = useGame();
  const turn = useTurn();
  const total = (game.routeLength ?? 10) - 1;
  const links = countLinks(turn.route);
  const progress = goal.progress;
  const goalText = progress ? (progressShape(progress) === "check" ? (progress.met ? "met" : "not met") : progressText(progress)) : "";

  return (
    <div className={`g-ready${goal.routeComplete ? " amber" : ""}`} role="status" aria-live="polite">
      {goal.routeComplete ? (
        <span>Route complete, goal not met</span>
      ) : (
        <>
          <span>
            Route {links} of {total} links
          </span>
          <span aria-hidden="true">·</span>
          <span>Goal {progress?.met ? "met" : goalText}</span>
        </>
      )}
    </div>
  );
}

/** Once the game is over: everyone's goal and how their route did, the winner's first. */
function Reveal({ game }: { game: Game }) {
  const winner = game.winningPlayerIndex;
  const order = game.players.map((p, i) => ({ p, i })).filter(({ p }) => p.goal);
  order.sort((a, b) => (a.i === winner ? -1 : b.i === winner ? 1 : a.i - b.i));
  const won = winner != null ? game.players[winner] : null;
  const wonGoal = won?.goal;

  return (
    <div className="g-reveal">
      {won && wonGoal && (
        <p className="g-won" style={{ "--fam": FAMILY_COLOR[wonGoal.family] } as CSSProperties}>
          {won.isMe ? "Your" : `${won.name}'s`} route met{" "}
          <b>
            {wonGoal.icon} {wonGoal.title}
          </b>
          {wonGoal.progress?.counting.length ? `: ${countingNames(game, wonGoal.progress).join(", ")}` : "."}
        </p>
      )}
      <h3>Everyone's goals</h3>
      <ul>
        {order.map(({ p, i }) => (
          <RevealRow key={i} game={game} player={p} goal={p.goal!} />
        ))}
      </ul>
    </div>
  );
}

function RevealRow({ game, player, goal }: { game: Game; player: Player; goal: Goal }) {
  const progress = goal.progress;
  return (
    <li style={{ "--fam": FAMILY_COLOR[goal.family] } as CSSProperties} title={countingNames(game, progress).join(", ") || undefined}>
      <span className="who">
        {player.isMe ? "You" : player.name}
        {player.bot != null && <small> (bot)</small>}
      </span>
      <span className="what">
        <span aria-hidden="true">{goal.icon}</span> {goal.title}
      </span>
      <span className="how">
        {progress && <GoalProgressView progress={progress} words={false} />}
        {progress?.met ? "met" : progress ? progressText(progress) : ""}
        {goal.routeComplete && " · route complete"}
      </span>
    </li>
  );
}

/** The goal in a panel: your goal with live progress and how close the route is, or everyone's once the game is over. */
export function GoalPanelBody({ noLookIn }: { noLookIn?: boolean }) {
  const game = useGame();
  const goal = game.me?.goal;

  if (game.gameState === GameState.Finished && game.players.some((p) => p.goal)) {
    return <Reveal game={game} />;
  }
  if (game.me?.goalOffer) {
    return <p className="g-none">Pack your guidebook first: keep one of your three goals.</p>;
  }
  if (!goal) {
    return null;
  }
  return (
    <div className="g-panel">
      <GoalCard goal={goal} variant="compact" noLookIn={noLookIn} />
      <Readiness goal={goal} />
    </div>
  );
}

/** Desktop: the Goal glass panel in the right stack. */
export function GoalPanel() {
  const game = useGame();
  if (!game.goalsOn) return null;
  return (
    <section className="glass d-goal" aria-labelledby="goal-panel-title">
      <h3 id="goal-panel-title" className="g-head">
        {game.gameState === GameState.Finished ? "Goals" : "Your goal"}
      </h3>
      <GoalPanelBody />
    </section>
  );
}

/** Half desktop: the goal as a chip under the piles, opening the compact card in a popover. */
export function GoalChipPanel() {
  const game = useGame();
  const [open, setOpen] = useState(false);
  const goal = game.me?.goal;
  if (!game.goalsOn) return null;

  const finished = game.gameState === GameState.Finished;
  return (
    <section className="glass h-goal">
      <button type="button" className="g-chip-btn" aria-expanded={open} onClick={() => setOpen(!open)}>
        {finished ? (
          <span>🎯 Everyone's goals</span>
        ) : goal ? (
          <>
            <GoalCard goal={goal} variant="chip" />
            <span className="g-chip-title">{goal.title}</span>
            {goal.routeComplete && <span className="g-amber-note">route complete, goal not met</span>}
          </>
        ) : (
          <span>🎒 Pack your guidebook</span>
        )}
      </button>
      {open && (
        <div className="g-pop">
          <GoalPanelBody noLookIn={false} />
        </div>
      )}
    </section>
  );
}
