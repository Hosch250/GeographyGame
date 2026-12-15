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
  /** The deck: 0 North America, 1 South America, 2 Europe, 3 Africa, 4 Asia, 5 Oceania. */
  tileSet: number;
  maxPlayers: number;
  minPlayers: number;
  gameState: number;
  players: Player[];
  currentPlayerIndex: number;
  discards: Tile[][];
  me: PlayerHand | null;
  winningPlayer: Omit<PlayerHand, "nextActionTypes"> | null;
  winningPlayerIndex: number | null;
  /** The latest activity, oldest first, already filtered by the server for this player. */
  activity: GameActivity[];
};

export const ActivityType = {
  Created: 1,
  Joined: 2,
  Left: 3,
  Renamed: 4,
  Started: 5,
  DrewFromDeck: 6,
  TookFromDiscard: 7,
  PlacedTile: 8,
  Discarded: 9,
  DeckReshuffled: 10,
  DiscardsRevealed: 11,
  Won: 12,
} as const;

/**
 * One activity entry. An opponent's deck draw arrives without `tile`, and their placement without
 * `tile`, `swappedOut` or `stop`; the server never sends what other players may not see.
 */
export type GameActivity = {
  seq: number;
  at: string | null;
  type: (typeof ActivityType)[keyof typeof ActivityType];
  /** The actor's current seat, or null for game events and players who have left. */
  player: number | null;
  /** The actor's name at the time. */
  name: string | null;
  /** Discard pile index, 0-2. */
  pile: number | null;
  tile: Tile | null;
  swappedOut: Tile | null;
  /** Route stop index, 0-9. */
  stop: number | null;
  previousName: string | null;
  region: number | null;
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
