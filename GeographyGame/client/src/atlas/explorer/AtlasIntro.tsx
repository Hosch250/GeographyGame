import type { Atlas, Deck } from "../data";
import type { Target } from "../target";
import { deckInfo, isLink } from "./shared";

const TRY_CODES = ["SVK", "NER", "DMA", "JPN", "PER", "FJI"];

function PlaceChip({ atlas, code, deck, onSelect }: { atlas: Atlas; code: string; deck: Deck | undefined; onSelect(t: Target): void }) {
  const p = atlas.places[code];
  const x = p?.decks.find((y) => y.d === deck) ?? p?.decks[0];
  return (
    <button type="button" className="a-chip" onClick={() => onSelect({ t: "place", c: code })}>
      <span className="dot" style={{ background: x ? (x.d.subregions[x.sub]?.color ?? "#8fa3bd") : "#8fa3bd" }} />
      {p?.name ?? code}
    </button>
  );
}

/** The Place tab with nothing picked: how to explore, and a few places to try. */
export function AtlasIntro({ atlas, deck, onSelect }: { atlas: Atlas; deck: Deck | null; onSelect(t: Target): void }) {
  const tryCodes = deck ? deck.tiles.filter((t) => !isLink(t.c) && t.k > 1).slice(0, 6).map((t) => t.c) : TRY_CODES;
  return (
    <div className="empty">
      <h3>Explore before you play</h3>
      <div className="a-meta" style={{ margin: "-2px 0 8px" }}>
        {deckInfo(atlas, deck)}
      </div>
      <ul>
        <li>Hover a place to see what it connects to.</li>
        <li>Click it for its landscapes, climate and facts.</li>
        <li>Pick a deck at the top to see only that deck's places and transport links.</li>
        <li>The Transport tab lists every sea, river, road, railway, flight and cruise.</li>
      </ul>
      Try one:
      <div className="tryrow">
        {tryCodes
          .filter((c) => atlas.places[c])
          .map((c) => (
            <PlaceChip key={c} atlas={atlas} code={c} deck={deck ?? atlas.places[c].decks[0]?.d} onSelect={onSelect} />
          ))}
      </div>
    </div>
  );
}
