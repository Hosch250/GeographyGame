import type { StatusState } from "../hooks/useTurnStatus";

/** Accent for your turn, green once someone has won, grey while waiting. Colour comes from the parent `.status` class. */
export function StatusDot({ state }: { state: StatusState }) {
  return <span className="dot" data-state={state} aria-hidden="true" />;
}
