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

/** A deck as the public pages describe it: an entry of public/site/decks.json (tools/site/export-site.mjs). */
export type SiteDeck = {
  tileSet: number;
  /** Its address under /deck/: a continent's name (north-america), else its Grand Tour id. */
  slug: string;
  /** Its Grand Tour id. */
  id: string;
  era: "now" | "then";
  name: string;
  kind: string;
  blurb: string;
  year?: number;
  /** The Grand Tour ids of the decks it sits under. */
  parents: string[];
};

let siteDecks: Promise<SiteDeck[]> | undefined;

/** Every deck's name, blurb and place in the tree: a static file of the client, loaded once. Empty if it can't load. */
export const getSiteDecks = () =>
  (siteDecks ??= fetch("/site/decks.json")
    .then((r) => (r.ok ? (r.json() as Promise<{ decks?: SiteDeck[] }>) : { decks: [] }))
    .then((f) => f.decks ?? [])
    .catch(() => []));

/** A deck by its slug, its tour id or its tile set's number. */
export const findSiteDeck = (decks: SiteDeck[], key: string) =>
  decks.find((d) => d.slug === key) ?? decks.find((d) => d.id === key && d.era === "now") ?? decks.find((d) => d.id === key) ?? decks.find((d) => String(d.tileSet) === key);

/** Where the home page opens on the deck, in its era. */
export const playLink = (deck: SiteDeck) => (deck.era === "then" ? `/?era=then&at=${deck.id}` : `/?at=${deck.id}`);
