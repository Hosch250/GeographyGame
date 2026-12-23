import { request } from "./http";

/** The API's TourDeckKind. */
export const TourDeckKind = {
  Continent: 0,
  Country: 1,
  City: 2,
  Trail: 3,
  Journey: 4,
  /** A history deck of provinces as they were, played like a continent. The past only. */
  Empire: 5,
  /** A group of history decks, such as Europe in the past. Not a deck, and gives no visa. */
  Region: 6,
} as const;
export type TourDeckKind = (typeof TourDeckKind)[keyof typeof TourDeckKind];

/**
 * One deck of the Grand Tour tree with the player's stamp and visa (TourEndpoints.cs). `tileSet` is null for a
 * region of the past; `played` and `won` count finished Grand Tour games.
 */
export type TourDeckView = {
  id: string;
  name: string;
  kind: TourDeckKind;
  parents: string[];
  tileSet: number | null;
  played: number;
  won: number;
  visa: boolean;
  /** A deck of the past is set in one year, negative for BC. */
  year?: number | null;
};

/** `decks` is today's tree; `then` the past's, which gives today's decks no visas and takes none from them. */
export const getTour = () => request<{ decks: TourDeckView[]; then?: TourDeckView[] }>("GET", "api/tour");
