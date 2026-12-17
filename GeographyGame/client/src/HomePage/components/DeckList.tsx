import type { CSSProperties } from "react";
import {
  deckName,
  deckSummary,
  deckTileSet,
  visibleDeckGroups,
} from "../decks";
import type { DeckScope } from "../hooks/useLobbyActions";
import RegionArt from "./RegionArt";

const SCOPES: { id: DeckScope; label: string }[] = [
  { id: "all", label: "All decks" },
  { id: "chain", label: "⛓ Border chains" },
  { id: "trip", label: "✈ Trips" },
];

/**
 * Every deck in a searchable list, grouped by continent, each with its count of open games. Picking one shows it in
 * the preview; the game-type chips are the lobby's scope, which its quick join follows too.
 */
export default function DeckList({
  scope,
  onScopeChange,
  query,
  onQueryChange,
  selected,
  onSelect,
  openCounts,
}: {
  scope: DeckScope;
  onScopeChange(scope: DeckScope): void;
  query: string;
  onQueryChange(query: string): void;
  selected: number | undefined;
  onSelect(tileSet: number): void;
  openCounts: Map<number, number>;
}) {
  const groups = visibleDeckGroups(scope, query);

  return (
    <div className="deck-list">
      <div className="deck-list-head">
        <label className="deck-search">
          <span aria-hidden="true">🔍</span>
          <input
            type="search"
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder="Search decks and places, e.g. Fuji"
            aria-label="Search decks and places"
          />
        </label>
        <div className="deck-chips" role="group" aria-label="Game type">
          {SCOPES.map((s) => (
            <button
              key={s.id}
              type="button"
              className="chip"
              aria-pressed={scope === s.id}
              onClick={() => onScopeChange(s.id)}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>
      <div className="deck-items">
        {groups.length ? (
          groups.map(({ region, decks }) => (
            <section
              key={region.tileSet}
              className="deck-group"
              style={{ "--band": region.color } as CSSProperties}
              aria-labelledby={`deck-group-${region.tileSet}`}
            >
              <h2 id={`deck-group-${region.tileSet}`}>{region.name}</h2>
              <ul>
                {decks.map((deck) => {
                  const tileSet = deckTileSet(deck);
                  const open = openCounts.get(tileSet) ?? 0;
                  return (
                    <li key={tileSet}>
                      <button
                        type="button"
                        className="deck-item"
                        aria-current={selected === tileSet ? "true" : undefined}
                        onClick={() => onSelect(tileSet)}
                      >
                        <span className="deck-icon" aria-hidden="true">
                          {deck.kind === "chain" ? (
                            <RegionArt region={deck.region} tone="dark" />
                          ) : (
                            deck.destination.highlights[0][0]
                          )}
                        </span>
                        <span className="deck-item-text">
                          <b>
                            {deck.kind === "chain"
                              ? `${deckName(deck)} chain`
                              : deckName(deck)}
                          </b>
                          <small>{deckSummary(deck)}</small>
                        </span>
                        {open > 0 && (
                          <span
                            className="deck-open"
                            aria-label={`${open} open game${open === 1 ? "" : "s"}`}
                          >
                            {open}
                          </span>
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </section>
          ))
        ) : (
          <p className="deck-empty">No deck matches “{query.trim()}”.</p>
        )}
      </div>
    </div>
  );
}
