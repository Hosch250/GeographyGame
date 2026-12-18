/** Joins the next open game, Grand Tour first; with none open, starts one on a random deck the player can play. */
export default function QuickJoinButton({
  tourFirst,
  openCount,
  disabled,
  pending,
  onClick,
}: {
  /** Whether a Grand Tour game is among the open ones. */
  tourFirst: boolean;
  openCount: number;
  disabled: boolean;
  pending: boolean;
  onClick(): void;
}) {
  const subtitle = pending
    ? "Finding you a seat…"
    : openCount
      ? `${tourFirst ? "Grand Tour first · " : ""}${openCount} open`
      : "No open games: starts one with a random deck";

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
