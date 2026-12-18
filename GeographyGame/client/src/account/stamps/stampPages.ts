import type { AccountStamp } from "../../api/account";
import { ALL_DECKS, deckTileSet, type Deck } from "../../HomePage/decks";
import { destinationFor } from "../../HomePage/destinations";
import { REGIONS, type Region } from "../../HomePage/regions";

/** Stamps on one page of the stamp book: 4 rows of 5. */
export const STAMPS_PER_PAGE = 20;

/** Every deck that has a stamp: border chains first, then trips. */
export const STAMP_DECKS: Deck[] = [
  ...ALL_DECKS.filter((d) => d.kind === "chain"),
  ...ALL_DECKS.filter((d) => d.kind === "trip"),
];

export type StampPageData = {
  region: Region;
  /** Stamps collected on this continent, over all its pages. */
  got: number;
  /** Decks on this continent, over all its pages. */
  total: number;
  part: number;
  parts: number;
  decks: Deck[];
};

/** The continent a deck's stamp is filed under: its own for a continent, the one it sits in otherwise. */
const continentOf = (tileSet: number) => destinationFor(tileSet)?.region ?? tileSet;

/** The stamp book: each continent's stamps, collected first, on pages of STAMPS_PER_PAGE. */
export function stampPages(stamps: AccountStamp[]): StampPageData[] {
  const has = (d: Deck) => stamps.some((s) => s.tileSet === deckTileSet(d));
  return REGIONS.flatMap((region) => {
    const decks = STAMP_DECKS.filter((d) => continentOf(deckTileSet(d)) === region.tileSet);
    const sorted = [...decks.filter(has), ...decks.filter((d) => !has(d))];
    const got = decks.filter(has).length;
    const count = Math.ceil(sorted.length / STAMPS_PER_PAGE);
    return Array.from({ length: count }, (_, i) => ({
      region,
      got,
      total: decks.length,
      part: i + 1,
      parts: count,
      decks: sorted.slice(i * STAMPS_PER_PAGE, (i + 1) * STAMPS_PER_PAGE),
    }));
  });
}
