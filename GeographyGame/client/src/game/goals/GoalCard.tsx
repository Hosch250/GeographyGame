import type { CSSProperties } from "react";
import "./goals.css";
import type { Goal, GoalProgress } from "../../api/types";
import { usePlaceParam } from "../../details/usePlaceParam";
import { useGame } from "../hooks/GameSessionContext";
import { DIFFICULTY_TEXT, FAMILY_COLOR, countingNames, difficulty, lookInText, progressShape, progressText, useGoalHover } from "./goals";

/** Pips, a bar or a tick for a goal's progress, with the same thing in words beside it. */
export function GoalProgressView({ progress, words = true }: { progress: GoalProgress; words?: boolean }) {
  const shape = progressShape(progress);
  const text = progressText(progress);
  return (
    <span className="g-prog" aria-label={`Goal ${text}`}>
      {shape === "pips" && (
        <span className="pips" aria-hidden="true">
          {Array.from({ length: progress.need }, (_, i) => (
            <i key={i} className={i < progress.have ? "on" : ""} />
          ))}
        </span>
      )}
      {shape === "bar" && (
        <span className="g-bar" aria-hidden="true">
          <i
            style={{
              width: `${Math.min(100, (100 * progress.have) / progress.need)}%`,
            }}
          />
        </span>
      )}
      {shape === "check" && (
        <span className="g-check" aria-hidden="true">
          {progress.met ? "✓" : "✗"}
        </span>
      )}
      {words && shape !== "check" && <span>{text}</span>}
    </span>
  );
}

function Difficulty({ rate }: { rate: number }) {
  const n = difficulty(rate);
  return (
    <span className="g-diff" title={`${DIFFICULTY_TEXT[n]}: about ${Math.round(rate)}% of routes on this deck meet it`}>
      <span aria-hidden="true">{"●".repeat(n) + "○".repeat(3 - n)}</span>
      <span className="visually-hidden">{DIFFICULTY_TEXT[n]}</span>
    </span>
  );
}

/** "📖 Look in: Trade › Exports": opens the Guidebook on a place that counts, or else the first place on the route. */
function LookIn({ goal }: { goal: Goal }) {
  const game = useGame();
  const [, openPlace] = usePlaceParam();
  const first = goal.progress?.counting[0] ?? game.me?.tileSet.find((t) => t && !t.iso.startsWith("$"))?.iso;
  if (!first) return <span className="g-look">📖 Look in: {lookInText(goal)}</span>;
  return (
    <button type="button" className="g-look" onClick={() => openPlace(first)}>
      📖 Look in: {lookInText(goal)}
    </button>
  );
}

type Props = {
  goal: Goal;
  /**
   * `full`: the guidebook-page card (picker, details). `compact`: a panel row. `chip`: the icon and progress only.
   */
  variant: "full" | "compact" | "chip";
  /** The picker: the card is a radio in the "Keep 1 goal" group. */
  pick?: { selected: boolean; onSelect(): void };
  /** Leave out the "Look in" line (tight layouts). */
  noLookIn?: boolean;
};

/** A goal card in one of its three sizes. Hovering or focusing it lights up the tiles that count toward it. */
export function GoalCard({ goal, variant, pick, noLookIn }: Props) {
  const game = useGame();
  const hover = useGoalHover();
  const color = FAMILY_COLOR[goal.family];
  const style = { "--fam": color } as CSSProperties;
  const progress = goal.progress;
  const names = countingNames(game, progress);
  const met = !!progress?.met;
  const hoverProps = progress?.counting.length
    ? {
        onMouseEnter: () => hover.set(progress.counting, color),
        onMouseLeave: () => hover.set([], null),
        onFocus: () => hover.set(progress.counting, color),
        onBlur: () => hover.set([], null),
      }
    : {};

  if (variant === "chip") {
    return (
      <span className={`g-chip${goal.routeComplete ? " amber" : ""}${met ? " met" : ""}`} style={style} {...hoverProps}>
        <span aria-hidden="true">{goal.icon}</span>
        <span className="visually-hidden">{goal.title}:</span>
        {progress ? <GoalProgressView progress={progress} words={false} /> : null}
      </span>
    );
  }

  if (variant === "compact") {
    return (
      <div className={`g-compact${met ? " met" : ""}`} style={style} tabIndex={progress?.counting.length ? 0 : undefined} {...hoverProps}>
        <div className="g-row">
          <span className="ic" aria-hidden="true">
            {goal.icon}
          </span>
          <b>
            {met && <span aria-hidden="true">✓ </span>}
            {goal.title}
          </b>
          {progress && <GoalProgressView progress={progress} words={false} />}
        </div>
        <div className="g-rule">{goal.rule}</div>
        {names.length > 0 && <div className="g-who">{names.join(", ")}</div>}
        {!noLookIn && <LookIn goal={goal} />}
      </div>
    );
  }

  const body = (
    <>
      <div className="g-band">
        <span>{goal.family}</span>
        {pick && <Difficulty rate={goal.rate} />}
        {met && <span className="g-met">✓ met</span>}
      </div>
      <div className="g-body">
        <div className="g-title">
          <span className="ic" aria-hidden="true">
            {goal.icon}
          </span>
          {goal.title}
        </div>
        <div className="g-rule">{goal.rule}</div>
        {progress && <GoalProgressView progress={progress} />}
        {names.length > 0 && <div className="g-who">{names.join(", ")}</div>}
        {!noLookIn && !pick && <LookIn goal={goal} />}
        {pick && (
          <span className="g-radio" aria-hidden="true">
            <i /> Keep
          </span>
        )}
      </div>
    </>
  );

  if (pick) {
    return (
      <button
        type="button"
        role="radio"
        aria-checked={pick.selected}
        className={`goal pick${pick.selected ? " sel" : ""}`}
        style={style}
        onClick={pick.onSelect}
      >
        {body}
      </button>
    );
  }

  return (
    <div className={`goal${met ? " met" : ""}`} style={style} {...hoverProps}>
      {body}
    </div>
  );
}
