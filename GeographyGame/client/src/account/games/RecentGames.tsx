import { useState } from "react";
import type { AccountGame } from "../../api/account";
import { destinationFor } from "../../HomePage/destinations";
import { GameRow } from "./GameRow";

type Filter = "all" | "chain" | "trip";

const FILTERS: [Filter, string][] = [
  ["all", "All"],
  ["chain", "Border chain"],
  ["trip", "Trips"],
];

/** The player's recent games (or a friend's), filtered by game type; `empty` says why there are none. */
export function RecentGames({ games, empty = "No games yet. Your games show up here." }: { games: AccountGame[]; empty?: string }) {
  const [filter, setFilter] = useState<Filter>("all");
  const shown = games.filter((g) => filter === "all" || (filter === "trip") === !!destinationFor(g.tileSet));

  return (
    <section className="acct-card acct-games" aria-labelledby="games-title">
      <div className="hist-head">
        <h2 id="games-title">Recent games</h2>
        <div className="gseg" role="group" aria-label="Game type">
          {FILTERS.map(([id, label]) => (
            <button key={id} type="button" aria-pressed={filter === id} onClick={() => setFilter(id)}>
              {label}
            </button>
          ))}
        </div>
      </div>
      {shown.length ? (
        <ul className="grows">
          {shown.map((g) => (
            <GameRow key={g.id} game={g} />
          ))}
        </ul>
      ) : (
        <p className="acct-empty">{games.length ? "No games of this type yet." : empty}</p>
      )}
    </section>
  );
}
