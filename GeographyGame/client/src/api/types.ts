/** Shapes returned by the backend. Enums are numeric in JSON. */

export type Me = {
  userId: string;
  name: string;
  /** The avatar colour picked on the account page; absent until one is picked. */
  color?: string;
  /** The account's login name once the player has signed up or logged in; absent for a guest. */
  username?: string;
};

/** How a game was started (the API's GameMode): Grand Tour games need visas and earn stamps; Free play earns nothing. */
export const GameMode = {
  GrandTour: 0,
  FreePlay: 1,
} as const;
export type GameMode = (typeof GameMode)[keyof typeof GameMode];

/** An open game. The server leaves out Grand Tour games on decks the player has no visa for. */
export type JoinableGame = {
  id: string;
  region: number;
  playerCount: number;
  lastActiveOn: Date;
  mode: GameMode;
};

export type Player = {
  name: string;
  isMe: boolean;
  /** Destination games: the itinerary template (0-2, shown as A-C) the player picked, or null if they haven't yet. */
  template: number | null;
};

/** A slot in a destination route (the API's DaySlot): a full day, or the morning or afternoon of a split day. */
export const DaySlot = {
  Full: 0,
  Am: 1,
  Pm: 2,
} as const;
export type DaySlot = (typeof DaySlot)[keyof typeof DaySlot];

/** A place in a destination deck. `only` is Am or Pm for a half day that fits only that slot. */
export type DestinationPlace = {
  code: string;
  name: string;
  fullDay: boolean;
  only: DaySlot | null;
  copies: number;
};

/** A destination deck's rules: the trip, its three templates (0-based full days) and every place in the deck. */
export type Destination = {
  title: string;
  /** ISO alpha-3 code of the country the destination is in. */
  country: string;
  tripDays: number;
  templates: number[][];
  places: DestinationPlace[];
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
  /** Destination games, once the game starts: the slot type of each route position. */
  slots: DaySlot[] | null;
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
  /** The destination deck's rules, or null for a continent game. */
  destination: Destination | null;
  /** Stops in every route: 10 for a continent, the trip's slots for a destination. */
  routeLength: number;
  /** Grand Tour or Free play: only a Grand Tour win earns visas. */
  mode: GameMode;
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
  ChoseTemplate: 13,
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
  /** For a template choice, the template picked (0-2). */
  template: number | null;
};

export const MAX_PLAYERS = 4;
/** Stops in a continent route. Destination routes have `Game.routeLength` stops. */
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
  ChooseTemplate: 9,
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
