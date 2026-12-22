import type { CSSProperties } from "react";
import { GameState, type Game, type Goal, type Player } from "../../api/types";
import { useGame } from "../hooks/GameSessionContext";
import { countLinks, useTurn } from "../hooks/useTurn";
import { CollapseToggle } from "../primitives/CollapseToggle";
import { GoalCard, GoalProgressView } from "./GoalCard";
import { FAMILY_COLOR, countingNames, progressText } from "./goals";

/** "Route 7 of 9 links · Goal 2 of 3" in every layout, amber once the route is complete but the goal isn't. Announced as it changes. */
function Readiness({ goal }: { goal: Goal }) {
  const game = useGame();
  const turn = useTurn();
  const total = (game.routeLength ?? 10) - 1;
  const links = countLinks(turn.route);
  const progress = goal.progress;

  return (
    <div className={`g-ready${goal.routeComplete ? " amber" : ""}`} role="status" aria-live="polite">
      <span>
        Route {links} of {total} links
      </span>
      <span aria-hidden="true">·</span>
      <span>Goal {progress ? progressText(progress) : ""}</span>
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

/** Collapsed: the goal on one line, with its progress in words ("2 of 3"). */
function GoalSummary() {
  const game = useGame();
  const goal = game.me?.goal;
  if (game.gameState === GameState.Finished) return <span className="fp-txt">Everyone's goals</span>;
  if (!goal) return <span className="fp-txt">🎒 Pack your guidebook</span>;
  const progress = goal.progress;
  return (
    <span className={`g-sum${goal.routeComplete ? " amber" : ""}`} style={{ "--fam": FAMILY_COLOR[goal.family] } as CSSProperties}>
      <span aria-hidden="true">{goal.icon}</span>
      <span className="fp-txt">{goal.title}</span>
      {progress && <span className="g-sum-prog">{progressText(progress)}</span>}
    </span>
  );
}

type PanelProps = {
  open: boolean;
  onToggle(): void;
  /** `d-goal` in desktop's right stack, `h-goal` in half desktop's. */
  className: string;
};

/** Desktop and half desktop: the Goal glass panel, collapsible like Activity. Expands downward, so it collapses up. */
export function GoalPanel({ open, onToggle, className }: PanelProps) {
  const game = useGame();
  if (!game.goalsOn) return null;
  const finished = game.gameState === GameState.Finished;
  return (
    <section className={`glass ${className}${open ? " open" : ""}`} aria-labelledby={`${className}-title`}>
      <div className="fp-head" onClick={onToggle}>
        <h3 id={`${className}-title`} className="fp-title">
          {finished ? "Goals" : "Your goal"}
        </h3>
        {!open && (
          <span className="fp-last">
            <GoalSummary />
          </span>
        )}
        <span className="g-toggle">
          <CollapseToggle open={open} direction="up" onToggle={onToggle} label="goal" size="sm" />
        </span>
      </div>
      {open && <GoalPanelBody />}
    </section>
  );
}
