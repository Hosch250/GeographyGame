export type Tile = {
  icon: string
  name: string;
  iso: string;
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
};

export type Me = {
  userId: string;
  name: string;
};
