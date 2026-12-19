import type { ReactNode } from "react";
import type { Atlas, Deck } from "../data";

export type Tab = "place" | "transport" | "route";

/** Transport links' codes start with "$". */
export const isLink = (c: string) => c.startsWith("$");

/** One line on the deck shown, or on every deck. */
export function deckInfo(atlas: Atlas, deck: Deck | null): ReactNode {
  if (deck) {
    const places = deck.tiles.filter((t) => !isLink(t.c)).length;
    const copies = deck.tiles.reduce((s, t) => s + t.k, 0);
    return (
      <>
        <b>{deck.name} deck</b> · {places} places · {deck.tiles.length - places} transport links · {copies} tiles · {deck.edges.length} connections
      </>
    );
  }
  const n = Object.values(atlas.places).filter((p) => p.decks.length).length;
  return (
    <>
      <b>All decks</b> · {n} places in {atlas.decks.length} decks. Grey land isn't in any deck.
    </>
  );
}
