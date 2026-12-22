/**
 * The open games in one row above the tree, where the full list sits below a long tree: how many are open, a jump
 * down to them, and quick join. On a phone the two share the row; wider screens put Quick join first, at its own width.
 */
export default function GamesStrip({
  openCount,
  loading,
  disabled,
  pending,
  onQuickJoin,
}: {
  openCount: number;
  loading: boolean;
  disabled: boolean;
  pending: boolean;
  onQuickJoin(): void;
}) {
  const count = loading && !openCount ? "Open games" : `${openCount} open game${openCount === 1 ? "" : "s"}`;
  return (
    <div className="games-strip">
      <button
        type="button"
        className="games-strip-see"
        onClick={() => document.getElementById("open-games")?.scrollIntoView({ behavior: "smooth", block: "start" })}
      >
        {count} <span aria-hidden="true">↓</span>
      </button>
      <button type="button" className="games-strip-join" disabled={disabled} onClick={onQuickJoin}>
        {pending ? "Finding a seat…" : "Quick join"} <span aria-hidden="true">→</span>
      </button>
    </div>
  );
}
