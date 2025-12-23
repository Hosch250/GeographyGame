export type PlayerHand = {
  tileSet: (Tile | undefined)[];
  tileInHand?: Tile;
  nextActionTypes: number[];
};

export type Tile = {
  icon: string;
  name: string;
  iso: string;
  bordersISOs: string[];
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

export type Game = {
  id: string;
  maxPlayers: number;
  minPlayers: number;
  gameState: number;
  players: Player[];
  currentPlayerIndex: number;
  discards: Tile[][];
  me: PlayerHand;
  winningPlayer: Omit<PlayerHand, "nextActionTypes">;
};

export type Me = {
  userId: string;
  name: string;
};

export const ActionTypes = {
  CreateGame: 1,
  PlayerJoin: 2,
  PlayerLeave: 3,
  DrawTile: 4,
  PlayTile: 5,
  DiscardTile: 6,
  ChangeName: 7,
  StartGame: 8,
};

export const GameState = {
  NotStarted: 0,
  InProgress: 1,
  Finished: 2,
};
