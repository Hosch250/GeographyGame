import { request } from "./http";
import type { BotKind, DaySlot, Destination, GameActivity, GameMode, Route, Tile, Weather } from "./types";

/** An activity entry as a replay sends it: its tiles are indexes into `NetworkReplay.tiles`. */
type ReplayActivityData = Omit<GameActivity, "tile" | "swappedOut" | "region"> & { tile: number | null; swappedOut: number | null };

/** A seat in a replay. `slots`: destination games, the slot type of each route position. */
export type ReplayPlayer = {
  name: string;
  isMe: boolean;
  template: number | null;
  bot: BotKind | null;
  slots: DaySlot[] | null;
};

/** The table after one event, as sent: tiles are indexes into `NetworkReplay.tiles`. */
type ReplayFrameData = {
  /** 0 while the routes are dealt, then the turn, counting every player's turn from 1. */
  turn: number;
  /** The seat whose turn event this was (draw, play, discard, put back), or null. */
  player: number | null;
  routes: (number | null)[][];
  hands: (number | null)[];
  discards: number[][];
  /** The deck in draw order, next tile first; null when it is the previous deck less tiles drawn from the top. */
  deck: number[] | null;
  /** Tiles left in the deck. */
  deckCount: number;
  weather: Weather | null;
  /** What the event logged, with nothing hidden. */
  activity: ReplayActivityData[];
};

type ReplayData = {
  id: string;
  tileSet: number;
  mode: GameMode;
  routeLength: number;
  destination: Destination | null;
  route: Route | null;
  players: ReplayPlayer[];
  winningPlayerIndex: number;
  turns: number;
  tiles: Tile[];
  frames: ReplayFrameData[];
};

/** The table after one event, with nothing hidden. */
export type ReplayFrame = Omit<ReplayFrameData, "routes" | "hands" | "discards" | "deck" | "deckCount" | "activity"> & {
  routes: (Tile | null)[][];
  hands: (Tile | null)[];
  discards: Tile[][];
  deck: Tile[];
  activity: GameActivity[];
};

/** A won game, event by event from the start, with every route, hand, discard and the deck order. */
export type Replay = Omit<ReplayData, "frames"> & { frames: ReplayFrame[] };

/** The server sends only once the game is won; a game still being played is refused with a 400. */
export async function getReplay(gameId: string): Promise<Replay> {
  const data = await request<ReplayData>("GET", `api/games/${gameId}/replay`);
  const tile = (i: number) => data.tiles[i];
  const tileOrNull = (i: number | null) => (i == null ? null : data.tiles[i]);
  let deck: Tile[] = [];
  const frames = data.frames.map(({ deckCount, ...f }): ReplayFrame => {
    deck = f.deck ? f.deck.map(tile) : deck.slice(deck.length - deckCount);
    return {
      ...f,
      routes: f.routes.map((r) => r.map(tileOrNull)),
      hands: f.hands.map(tileOrNull),
      discards: f.discards.map((p) => p.map(tile)),
      deck,
      activity: f.activity.map((a) => ({ ...a, tile: tileOrNull(a.tile), swappedOut: tileOrNull(a.swappedOut), region: null })),
    };
  });
  return { ...data, frames };
}
