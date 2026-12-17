import type { DeckScope } from "../hooks/useLobbyActions";

const SCOPE_NOUN = { all: "game", chain: "border chain", trip: "trip" } as const;
const SCOPE_RANDOM = { all: "with a random deck", chain: "in a random region", trip: "to a random destination" } as const;

export default function QuickJoinButton({
  scope,
  openCount,
  disabled,
  pending,
  onClick,
}: {
  scope: DeckScope;
  openCount: number;
  disabled: boolean;
  pending: boolean;
  onClick(): void;
}) {
  const subtitle = pending
    ? "Finding you a seat…"
    : openCount
      ? `Join the next open ${SCOPE_NOUN[scope]} · ${openCount} waiting`
      : `No open ${SCOPE_NOUN[scope]}s: starts one ${SCOPE_RANDOM[scope]}`;

  return (
    <button type="button" className="quick-join" disabled={disabled} onClick={onClick}>
      {/* a fanned pair of face-down tiles */}
      <svg className="icon" viewBox="0 0 40 40" aria-hidden="true">
        <rect x="6" y="9" width="17" height="23" rx="3" transform="rotate(-12 14 20)" fill="#0e1a2b" opacity=".45" />
        <rect x="15" y="7" width="17" height="23" rx="3" transform="rotate(10 23 18)" fill="#0e1a2b" />
        <circle cx="23.5" cy="18.5" r="4" fill="none" stroke="#f5b13d" strokeWidth="1.6" />
      </svg>
      <span className="text">
        <b>Quick join</b>
        <small>{subtitle}</small>
      </span>
      <span className="go" aria-hidden="true">
        →
      </span>
    </button>
  );
}
