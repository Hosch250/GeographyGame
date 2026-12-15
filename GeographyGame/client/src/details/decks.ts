import type { Deck } from "./types";

/** Deck file names by the backend's TileSet number (see Game.tileSet). */
export const TILESET_DECKS: readonly Deck[] = ["north-america", "south-america", "europe", "africa", "asia", "oceania"];

export const DECK_LABELS: Record<Deck, string> = {
  "north-america": "North America",
  "south-america": "South America",
  europe: "Europe",
  africa: "Africa",
  asia: "Asia",
  oceania: "Oceania",
};

/** The facts file for a game's tile set, e.g. 2 → "europe". */
export const deckForTileSet = (tileSet: number): Deck | undefined => TILESET_DECKS[tileSet];

/** The TileSet number for a deck file name, or -1. */
export const tileSetForDeck = (deck: string): number => TILESET_DECKS.indexOf(deck as Deck);
