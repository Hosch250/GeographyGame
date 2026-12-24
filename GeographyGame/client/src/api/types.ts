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

/** A bot that can take a seat (the API's BotKind). Shown to players only as "Basic bot" and "Advanced bot". */
export const BotKind = {
  /** Knows its own tiles and the discard piles. */
  Basic: 0,
  /** Also knows the deck's copy counts and remembers the tiles opponents took. */
  Counting: 1,
} as const;
export type BotKind = (typeof BotKind)[keyof typeof BotKind];

export type Player = {
  name: string;
  isMe: boolean;
  /** Destination games: the itinerary template (0-2, shown as A-C) the player picked, or null if they haven't yet. */
  template: number | null;
  /** The bot playing this seat; absent or null for a person. */
  bot?: BotKind | null;
  /** A bot's player id, so the host can take it out of its seat. */
  botId?: string | null;
  /** Goal games, once the game is over: the goal the player kept and how their route did. Never sent before. */
  goal?: Goal | null;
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

/** A trail or journey slot's kind (the API's RouteSlotKind). Trails: start, walk, camp, finish; journeys: full, am, pm, travel. */
export const RouteSlotKind = {
  Start: 0,
  Walk: 1,
  Camp: 2,
  Finish: 3,
  Full: 4,
  Am: 5,
  Pm: 6,
  Travel: 7,
} as const;
export type RouteSlotKind = (typeof RouteSlotKind)[keyof typeof RouteSlotKind];

export const RouteDeckKind = { Trail: 0, Journey: 1 } as const;
export type RouteDeckKind = (typeof RouteDeckKind)[keyof typeof RouteDeckKind];

/** One slot of a trail or journey: its 1-based day (travel days count), kind, journey leg (1-based) and gateway need. */
export type RouteSlot = {
  day: number;
  kind: RouteSlotKind;
  leg: number | null;
  /** Journeys: the slot hands over to a travel day, so it needs a gateway (airport, station or port). */
  gateway: boolean;
};

/**
 * A place in a trail or journey deck: the slot kinds it fits, its stage or leg (1-based; null for transport that
 * fits any stage), and, for a weather tile, the day it locks.
 */
export type RoutePlace = {
  code: string;
  name: string;
  fits: RouteSlotKind[];
  section: number | null;
  gateway: boolean;
  weatherDay: number | null;
  copies: number;
  /** Trails that split: the branches the place is on (indexes into Route.branches); null when every branch shares it. */
  branches?: number[] | null;
};

/** One of a trail's branches: a route takes one, as places of one don't link to places of another. */
export type RouteBranch = {
  /** "West". */
  name: string;
  /** The routes it covers: "Machame, Lemosho and Umbwe". */
  about: string;
  /** Its stage names, one per stage. */
  sections: string[];
};

/** A trail or journey's rules. Routes start empty and fill as the game goes; placed tiles stay put. */
export type Route = {
  title: string;
  kind: RouteDeckKind;
  /** ISO alpha-3 codes of the countries crossed, in order. */
  countries: string[];
  /** Stage names (trails) or leg names (journeys), in order. */
  sections: string[];
  tripDays: number;
  slots: RouteSlot[];
  places: RoutePlace[];
  /** Trails that split: the branches a route chooses between; empty otherwise. */
  branches?: RouteBranch[];
};

/** Weather in play: it locks `day` for everyone until `player` (a seat) starts their next turn. */
export type Weather = {
  tile: Tile;
  day: number;
  player: number;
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
  /** Route games, with a tile in hand: the slots it can go in now. */
  openSlots?: number[] | null;
  /** Route games: discard piles whose top only fits the day the weather has locked, so can't be taken. */
  blockedPiles?: boolean[] | null;
  /** Route games: for each discard pile, the empty slots its top tile could go in now. */
  pileOpenSlots?: number[][] | null;
  /** Goal games: the goal you kept, with your route's progress toward it. */
  goal?: Goal | null;
  /** Goal games, until you choose: the three goals you were dealt. */
  goalOffer?: Goal[] | null;
};

/** The kinds of goal card. A player's three offered cards come from three different families. */
export type GoalFamily = "People" | "Trade" | "Land" | "Climate" | "Holidays" | "History" | "Language" | "Transport";

/** How far a route is toward a goal: the count (or total, or span) it has against what it needs, and the codes that count. */
export type GoalProgress = {
  met: boolean;
  have: number;
  need: number;
  counting: string[];
};

/** A goal card as the game's deck deals it. */
export type Goal = {
  id: string;
  family: GoalFamily;
  icon: string;
  title: string;
  /** The rule with its setting filled in: "3 places exporting crude oil". */
  rule: string;
  /** The Guidebook section with the facts: "Trade → Exports". */
  lookIn: string;
  /** The share of random winning routes on this deck that meet it, in percent. */
  rate: number;
  /** With a goal kept: the route's progress toward it. */
  progress?: GoalProgress | null;
  /** With a goal kept: the route would win but for the goal. */
  routeComplete?: boolean;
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
  /** The trail or journey's rules, or null unless the game is played on one. */
  route?: Route | null;
  /** Route games: the weather in play, if any. */
  weather?: Weather | null;
  /** Kept off the open games list: only people with the invite link can join. */
  isPrivate?: boolean;
  /** The host took you out of the waiting room, so you can't join again. */
  removedMe?: boolean;
  /** Goal cards are on: each player keeps one of three goals, and a route only wins if it meets it. */
  goalsOn?: boolean;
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
  /** Route games: drew weather from the deck; `stop` is the day it locked. */
  WeatherStruck: 14,
  /** Route games: put a placed tile back on a discard pile; `stop` is the slot it left. */
  ReturnedTile: 15,
  /** The host took this person out of the waiting room. */
  Removed: 16,
  /** Goal games: a player kept a goal; `goal` names it in your own entry only. */
  ChoseGoal: 17,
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
  /** For your own goal choice, the card kept; never sent for anyone else's. */
  goal?: string | null;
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
  ReturnTile: 10,
  SetPrivacy: 11,
  SetGoals: 12,
  ChooseGoal: 13,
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
