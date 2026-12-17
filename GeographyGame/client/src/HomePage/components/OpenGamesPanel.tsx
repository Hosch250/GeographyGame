import type { JoinableGame } from "../../api/types";
import { scopeTileSets, type DeckScope, type PendingAction } from "../hooks/useLobbyActions";
import EmptyState from "./EmptyState";
import OpenGameRow from "./OpenGameRow";
import QuickJoinButton from "./QuickJoinButton";

export default function OpenGamesPanel({
  games,
  loading,
  error,
  disabled,
  pending,
  scope,
  onRefresh,
  onJoin,
  onQuickJoin,
}: {
  games: JoinableGame[];
  loading: boolean;
  error: string | undefined;
  disabled: boolean;
  pending: PendingAction | undefined;
  scope: DeckScope;
  onRefresh(): void;
  onJoin(gameId: string, tileSet: number): void;
  onQuickJoin(): void;
}) {
  const firstLoad = loading && games.length === 0;
  const tileSets = scopeTileSets(scope);

  return (
    <section className="open-games" aria-labelledby="open-games-title">
      <QuickJoinButton
        scope={scope}
        openCount={games.filter((game) => tileSets.includes(game.region)).length}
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
          {games.map((game) => (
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
