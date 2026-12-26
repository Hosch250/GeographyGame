import { useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import type { Atlas } from "../data";
import ThemeToggle from "../../ui/ThemeToggle";

const short = (n: string) => n.replace("North ", "N. ").replace("South ", "S. ");

type Props = {
  atlas: Atlas;
  deckId: string | null;
  onDeck(id: string | null): void;
  /** Every place in a deck, by name, for the search and the route finder. */
  names: { code: string; name: string }[];
  /** Finds a place by its exact name. */
  byName(name: string): { code: string } | null;
  onFind(code: string): void;
  /** The Layers menu. */
  layers: ReactNode;
};

/** The bar across the top: back to the lobby, the deck picker, the place search and the Layers menu. */
export function AtlasTopBar({ atlas, deckId, onDeck, names, byName, onFind, layers }: Props) {
  const [query, setQuery] = useState("");
  return (
    <div className="topbar">
      <div className="glass bar">
        <Link to="/" className="brand" title="Back to the lobby">
          🧭<span> Atlas</span>
        </Link>
        <div className="decks">
          <button type="button" aria-pressed={!deckId} onClick={() => onDeck(null)}>
            All
          </button>
          {atlas.decks.map((d) => (
            <button key={d.id} type="button" aria-pressed={deckId === d.id} onClick={() => onDeck(d.id)}>
              {short(d.name)}
            </button>
          ))}
        </div>
        <select className="deck-sel" aria-label="Deck" value={deckId ?? ""} onChange={(e) => onDeck(e.target.value || null)}>
          <option value="">All decks</option>
          {atlas.decks.map((d) => (
            <option key={d.id} value={d.id}>
              {d.name}
            </option>
          ))}
        </select>
        <span className="sep" />
        <label className="search" title="Find a place">
          🔎
          <input
            list="atlas-names"
            placeholder="Find…"
            autoComplete="off"
            value={query}
            onChange={(e) => {
              const p = byName(e.target.value);
              if (p) {
                onFind(p.code);
                setQuery("");
                e.target.blur();
              } else setQuery(e.target.value);
            }}
          />
        </label>
        <datalist id="atlas-names">
          {names.map((p) => (
            <option key={p.code} value={p.name} />
          ))}
        </datalist>
        <span className="sep" />
        {layers}
        <ThemeToggle className="atlas-theme" />
      </div>
    </div>
  );
}
