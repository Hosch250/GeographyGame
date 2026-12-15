/** Shapes returned by the backend. Enums are numeric in JSON. */

export type Me = {
  userId: string;
  name: string;
};

export type JoinableGame = {
  id: string;
  region: number;
  playerCount: number;
  lastActiveOn: Date;
};

export type Player = {
  name: string;
  isMe: boolean;
};

export type Tile = {
  name: string;
  iso: string;
  countInDeck: number;
  bordersISOs: string[];
  icon?: string | null;
};

/** The signed-in player's own tiles and what they may do next (null when watching a game you're not in). */
export type PlayerHand = {
  tileSet: (Tile | null)[];
  tileInHand: Tile | null;
  nextActionTypes: number[];
};

export type Game = {
  id: string;
  maxPlayers: number;
  minPlayers: number;
  gameState: number;
  players: Player[];
  currentPlayerIndex: number;
  discards: Tile[][];
  me: PlayerHand | null;
  winningPlayer: Omit<PlayerHand, "nextActionTypes"> | null;
  winningPlayerIndex: number | null;
};

export const MAX_PLAYERS = 4;
export const ROUTE_LENGTH = 10;

export const ActionType = {
  CreateGame: 1,
  PlayerJoin: 2,
  PlayerLeave: 3,
  DrawTile: 4,
  PlayTile: 5,
  DiscardTile: 6,
  ChangeName: 7,
  StartGame: 8,
} as const;

export const GameState = {
  NotStarted: 0,
  InProgress: 1,
  Finished: 2,
} as const;

/** Matches the API's DrawFromEnum. */
export type DrawFrom = "Deck" | "Discard1" | "Discard2" | "Discard3";
/** Matches the API's DiscardToEnum. */
export type DiscardTo = "Discard1" | "Discard2" | "Discard3";
export type PileSource = DrawFrom;
