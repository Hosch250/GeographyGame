import { PlaceDetails } from "../../details";
import type { Atlas } from "../data";
import { LinkPostcard, Postcard } from "../Postcard";
import type { Target } from "../target";
import { isLink } from "./shared";

type Props = {
  atlas: Atlas;
  sel: Target;
  deckId: string | null;
  /** The found route's codes: their connection chips are ticked. */
  routeIsos?: string[];
  onSelect(t: Target | null): void;
  onDeck(id: string): void;
};

/** The Place tab with something picked: its details sheet under a postcard, or a note when it's in no deck. */
export function AtlasPlacePanel({ atlas, sel, deckId, routeIsos, onSelect, onDeck }: Props) {
  const p = sel.t === "place" ? atlas.places[sel.c] : null;
  const inDeck = p ? (deckId && p.decks.find((x) => x.d.id === deckId)) || p.decks[0] : null;
  const d = sel.t === "link" ? atlas.deckById[sel.d] : inDeck?.d;
  const header = sel.t === "link" ? <LinkPostcard kind={d!.tgeo[sel.c].kind} /> : <Postcard key={sel.c} themes={p!.themes} />;
  if (!d) {
    return (
      <div className="a-nodeck">
        {header}
        <div className="empty">
          <h3>{p?.name}</h3>
          Not in any deck, so it has no tile, no connections and no facts yet.
          <button type="button" className="a-btn ghost" style={{ marginTop: 12 }} onClick={() => onSelect(null)}>
            Close
          </button>
        </div>
      </div>
    );
  }
  const others = p ? p.decks.filter((x) => x.d !== d) : [];
  return (
    <PlaceDetails
      key={`${d.id}${sel.c}`}
      deck={d.facts}
      code={sel.c}
      header={header}
      onClose={() => onSelect(null)}
      onSelectPlace={(c) => (isLink(c) ? onSelect({ t: "link", d: d.id, c }) : onSelect({ t: "place", c }))}
      connections={[...(d.adj[sel.c] ?? [])]}
      routeIsos={routeIsos}
      connectionsNote={
        <>
          {p && (
            <span className="a-meta" style={{ display: "block", marginTop: 6 }}>
              {inDeck!.copies} {inDeck!.copies === 1 ? "tile" : "tiles"} in the {d.name} deck
              {others.length > 0 && <> · also in the {others.map((x) => x.d.name).join(" and ")} deck</>}
            </span>
          )}
          {others.map((x) => (
            <button key={x.d.id} type="button" className="a-chip link" style={{ marginTop: 6 }} onClick={() => onDeck(x.d.id)}>
              Show the {x.d.name} deck
            </button>
          ))}
        </>
      }
    />
  );
}
