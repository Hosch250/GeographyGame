import { GameMode, type JoinableGame } from "../../api/types";
import type { PendingAction } from "../hooks/useLobbyActions";
import EmptyState from "./EmptyState";
import OpenGameRow from "./OpenGameRow";
import QuickJoinButton from "./QuickJoinButton";

export default function OpenGamesPanel({
  games,
  loading,
  error,
  disabled,
  pending,
  onRefresh,
  onJoin,
  onQuickJoin,
}: {
  games: JoinableGame[];
  loading: boolean;
  error: string | undefined;
  disabled: boolean;
  pending: PendingAction | undefined;
  onRefresh(): void;
  onJoin(gameId: string, tileSet: number): void;
  onQuickJoin(): void;
}) {
  const firstLoad = loading && games.length === 0;
  // one list for both modes, Grand Tour games first; the server leaves out those the player has no visa for
  const sorted = [...games].sort((a, b) => a.mode - b.mode);

  return (
    <section id="open-games" className="open-games" aria-labelledby="open-games-title">
      <QuickJoinButton
        tourFirst={games.some((game) => game.mode === GameMode.GrandTour)}
        openCount={games.length}
        disabled={disabled || firstLoad}
        pending={pending?.kind === "quick" && pending.tileSet === undefined}
        onClick={onQuickJoin}
      />
      <div className="open-games-head">
        <h2 id="open-games-title">
          Open games<span>{firstLoad ? "" : games.length}</span>
        </h2>
        <button type="button" className="btn-ghost" onClick={onRefresh} disabled={loading}>
          {loading ? "Refreshing…" : "↻ Refresh"}
        </button>
      </div>
      {error && (
        <p className="list-error" role="alert">
          Couldn't load open games: {error}
        </p>
      )}
      {firstLoad ? (
        <p className="list-loading">Loading open games…</p>
      ) : games.length ? (
        <ul className="open-games-list">
          {sorted.map((game) => (
            <OpenGameRow
              key={game.id}
              game={game}
              disabled={disabled}
              pending={pending?.kind === "join" && pending.gameId === game.id}
              onJoin={onJoin}
            />
          ))}
        </ul>
      ) : (
        !error && <EmptyState />
      )}
    </section>
  );
}
