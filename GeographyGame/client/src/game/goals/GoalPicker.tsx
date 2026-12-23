import { useEffect, useRef, useState } from "react";
import { ActivityType, GameState } from "../../api/types";
import { Toast } from "../../ui/Toast";
import { useGame, useGameSessionContext } from "../hooks/GameSessionContext";
import type { ViewState } from "../hooks/useViewState";
import { Route } from "../route/Route";
import { GoalCard } from "./GoalCard";

/** "Waiting for Ben and Chloe": the players who haven't kept a goal yet, by the activity feed. */
function waitingFor(names: string[]): string {
  if (names.length === 0) return "Packed.";
  const list = names.length === 1 ? names[0] : `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`;
  return `Packed. Waiting for ${list}.`;
}

/**
 * "Pack your guidebook": the three goals dealt to the player at the start, to keep one. A tray over the map on desktop
 * and half desktop, a sheet on a phone. It can be closed to look at the map, and a pill brings it back. Shown until the
 * player has chosen; only drawing waits on it.
 */
export function GoalPicker({ view }: { view: ViewState }) {
  const game = useGame();
  const { run, busy } = useGameSessionContext();
  const [selected, setSelected] = useState<string | null>(null);
  const [closed, setClosed] = useState(false);
  const [toast, setToast] = useState<string>();

  const offer = game.me?.goalOffer;
  const choosing = !!offer && game.gameState === GameState.InProgress;

  const dialog = useRef<HTMLDivElement>(null);
  const reopen = useRef<HTMLButtonElement>(null);
  const wasOpen = useRef(false);
  useEffect(() => {
    if (!choosing) return;
    if (!closed) dialog.current?.focus();
    else if (wasOpen.current) reopen.current?.focus();
    wasOpen.current = !closed;
  }, [choosing, closed]);

  const keep = async () => {
    if (!selected) return;
    const next = await run((api) => api.chooseGoal(game.id, selected));
    if (next) {
      const chose = new Set(next.activity.filter((a) => a.type === ActivityType.ChoseGoal).map((a) => a.player));
      setToast(waitingFor(next.players.filter((p, i) => !p.isMe && !chose.has(i)).map((p) => p.name)));
    }
  };

  const notice = <Toast message={toast} onDismiss={() => setToast(undefined)} ms={4000} className="game-toast" />;
  if (!choosing) return notice;

  if (closed) {
    return (
      <button type="button" className="goal-reopen" ref={reopen} onClick={() => setClosed(false)}>
        🎒 Pack your guidebook
      </button>
    );
  }

  const chosen = offer.find((g) => g.id === selected);
  const mobile = view === "mobile";
  return (
    <>
      {!mobile && <div className="goal-scrim" onClick={() => setClosed(true)} />}
      <div className={`goal-picker gp-${view}`} role="dialog" aria-labelledby="goal-picker-title" tabIndex={-1} ref={dialog}>
        <div className="gp-head">
          <div>
            <h2 id="goal-picker-title">Pack your guidebook</h2>
            <p>Keep 1 goal. Your route only wins if it meets it. It's secret until the end.</p>
          </div>
          <button type="button" className="gp-close" onClick={() => setClosed(true)} aria-label="Close, to look at the map">
            ✕
          </button>
        </div>
        <div className="gp-cards" role="radiogroup" aria-label="Keep 1 goal">
          {offer.map((goal) => (
            <GoalCard
              key={goal.id}
              goal={goal}
              variant="full"
              noLookIn={view !== "desktop"}
              pick={{
                selected: goal.id === selected,
                onSelect: () => setSelected(goal.id),
              }}
            />
          ))}
        </div>
        {mobile && (
          <div className="gp-route">
            <Route variant="strip" />
          </div>
        )}
        <div className="gp-foot">
          <span>Your choice is final for this game.</span>
          <button type="button" className="btn primary" disabled={busy || !chosen} onClick={keep}>
            {chosen ? `Keep ${chosen.title}` : "Pick a goal to keep"}
          </button>
        </div>
        {notice}
      </div>
    </>
  );
}
