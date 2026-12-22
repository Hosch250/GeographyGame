import { request } from "./http";
import type { Destination, Route, Tile } from "./types";

/** A deck to explore: every place once, with its copies and links, and the deck's rules. No order and no game. */
export type DeckView = {
  tileSet: number;
  tiles: Tile[];
  /** A city or country deck's trip rules, or null. */
  destination: Destination | null;
  /** A trail or journey's stages and slots, or null. */
  route: Route | null;
};

/** Needs no account, like the atlas. */
export const getDeck = (tileSet: number) => request<DeckView>("GET", `api/decks/${tileSet}`);
