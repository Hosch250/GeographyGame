import { request } from "./http";

/** The API's TourDeckKind. */
export const TourDeckKind = {
  Continent: 0,
  Country: 1,
  City: 2,
  Trail: 3,
  Journey: 4,
} as const;
export type TourDeckKind = (typeof TourDeckKind)[keyof typeof TourDeckKind];

/**
 * One deck of the Grand Tour tree with the player's stamp and visa (TourEndpoints.cs). `tileSet` is null for a
 * planned deck; `played` and `won` count finished Grand Tour games.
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
};

export const getTour = (userId: string) => request<{ decks: TourDeckView[] }>("GET", "api/tour", userId);
