import { useTurnStatus } from "../hooks/useTurnStatus";
import { StatusDot } from "../primitives/StatusDot";

/** Whose turn it is and what to do next. `pill` puts it on its own glass pill. */
export function TurnStatus({ short, pill }: { short?: boolean; pill?: boolean }) {
  const { text, state } = useTurnStatus(short);
  return (
    <div className={`status ${state} ${pill ? "glass status-pill" : ""}`} role="status" aria-live="polite">
      <StatusDot state={state} />
      <span>{text}</span>
    </div>
  );
}
