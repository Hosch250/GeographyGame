import { Link } from "react-router-dom";
import { useGame } from "../hooks/GameSessionContext";
import { useTurnStatus } from "../hooks/useTurnStatus";
import { StatusDot } from "../primitives/StatusDot";

/** Whose turn it is and what to do next, or who won and a way into the replay. `pill` puts it on its own glass pill. */
export function TurnStatus({ short, pill }: { short?: boolean; pill?: boolean }) {
  const { text, state } = useTurnStatus(short);
  const { id } = useGame();
  return (
    <div className={`status ${state} ${pill ? "glass status-pill" : ""}`}>
      <StatusDot state={state} />
      {/* the live region is the text alone, so the replay link isn't read out with every change */}
      <span role="status" aria-live="polite">
        {text}
      </span>
      {state === "won" && (
        <Link className="replay-link" to={`/${id}/replay`}>
          ▶ {short ? "Replay" : "Watch the replay"}
        </Link>
      )}
    </div>
  );
}
