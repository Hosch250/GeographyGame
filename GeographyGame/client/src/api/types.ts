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

/** Only the fields the lobby needs; the game page will extend this. */
export type Game = {
  id: string;
  maxPlayers: number;
  minPlayers: number;
  gameState: number;
  players: Player[];
};

export const MAX_PLAYERS = 4;
