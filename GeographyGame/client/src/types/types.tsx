type Tile = {};

export type JoinableGame = {
  id: string;
  region: number;
  playerCount: number;
  lastActiveOn: Date;
};

export type Game = {
  id: string;
  gameState: number;
  playerNames: string[];
  currentPlayerIndex: number;
  discards: Tile[][];
};
