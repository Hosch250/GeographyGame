import type { Replay, ReplayFrame } from "../api/replay";
import { ActivityType, GameState, RouteDeckKind, type Game, type GameActivity, type PlayerHand } from "../api/types";
import { gameRegionFor } from "../HomePage/destinations";
import { describe } from "../game/activity";
import { countLinks } from "../game/hooks/useTurn";

/** Everything, or the game as one seat saw it while it was played. */
export type View = "all" | number;

/** Whether `view` saw `seat`'s private moves and route. */
export const sees = (view: View, seat: number | null) => view === "all" || view === seat;

/**
 * What `view` saw of an entry while the game was played, as the server filters the live feed: another player's deck
 * draw hides the tile, and their placement hides the tile, the stop and what it replaced.
 */
export function forViewer(entry: GameActivity, view: View): GameActivity {
  if (sees(view, entry.player)) return entry;
  switch (entry.type) {
    case ActivityType.DrewFromDeck:
      return { ...entry, tile: null };
    case ActivityType.PlacedTile:
      return { ...entry, tile: null, swappedOut: null, stop: null };
    case ActivityType.ReturnedTile:
      return { ...entry, stop: null };
    default:
      return entry;
  }
}

/**
 * The game the shared pieces (tiles, boards, the feed's wording) expect, at one frame. `seat` makes that seat's route
 * `me`, so a board draws it and a stop is named on it; nothing can be played, since the game is over.
 */
export function frameGame(replay: Replay, frame: ReplayFrame, seat: number | null): Game {
  const me: PlayerHand | null =
    seat == null
      ? null
      : { tileSet: frame.routes[seat], tileInHand: null, nextActionTypes: [], slots: replay.players[seat].slots, openSlots: null, blockedPiles: null };
  return {
    id: replay.id,
    tileSet: replay.tileSet,
    maxPlayers: 4,
    minPlayers: 2,
    gameState: GameState.Finished,
    players: replay.players.map((p) => ({ name: p.name, isMe: p.isMe, template: p.template, bot: p.bot })),
    currentPlayerIndex: frame.player ?? 0,
    discards: frame.discards,
    me,
    winningPlayer: null,
    winningPlayerIndex: replay.winningPlayerIndex,
    activity: [],
    destination: replay.destination,
    routeLength: replay.routeLength,
    mode: replay.mode,
    route: replay.route,
    weather: frame.weather,
  };
}

/** The session the shared pieces read: nothing can be played in a replay. */
export const idleSession = { busy: true, run: async () => undefined, log: [] };

/** One line of the move list: an activity entry and the frame it moves to. */
export type Move = { frame: number; entry: GameActivity };

export const movesOf = (replay: Replay): Move[] =>
  replay.frames.flatMap((f, frame) => f.activity.map((entry) => ({ frame, entry })));

/**
 * Whether `view` speaks to the signed-in player as "you": everything, or their own seat. Another player's view names
 * everyone, so "you" never means someone other than the player whose view it is.
 */
export const speaksToMe = (replay: Replay, view: View) => view === "all" || !!replay.players[view]?.isMe;

/** A move in words, as `view` saw it: "You" is the signed-in player in their own view and in everything. */
export function moveText(replay: Replay, move: Move, view: View): string {
  const entry = forViewer(move.entry, view);
  const game = frameGame(replay, replay.frames[move.frame], entry.player);
  return describe(speaksToMe(replay, view) ? game : { ...game, players: game.players.map((p) => ({ ...p, isMe: false })) }, entry);
}

/**
 * For each frame, whether each seat's tile in hand was public then: it was, when they took it from a discard pile
 * (everyone saw the pile), until they swap or discard it.
 */
export function publicHands(replay: Replay): boolean[][] {
  const known = replay.players.map(() => false);
  return replay.frames.map((f) => {
    for (const a of f.activity) {
      if (a.player == null) continue;
      if (a.type === ActivityType.TookFromDiscard) known[a.player] = true;
      else if (a.type === ActivityType.DrewFromDeck || a.type === ActivityType.PlacedTile) known[a.player] = false;
    }
    return f.hands.map((h, i) => !!h && known[i]);
  });
}

/** Links (borders, in a continent game) in each seat's route at each frame. */
export const linksByFrame = (replay: Replay): number[][] => replay.frames.map((f) => f.routes.map((r) => countLinks(r)));

/** "borders" in a continent game, "links" in a trip, trail or journey. */
export const unitOf = (replay: Replay) => (replay.destination || replay.route ? "links" : "borders");

/** The deck's title: the trail, journey or trip, or the continent. */
export const titleOf = (replay: Replay) => replay.route?.title ?? replay.destination?.title ?? gameRegionFor(replay.tileSet).name;

/** "completed their route" ("your route" when `mine`), "finished the trail"… */
export const finishedText = (replay: Replay, mine = false) =>
  replay.route
    ? replay.route.kind === RouteDeckKind.Trail ? "finished the trail" : "finished the journey"
    : `completed ${mine ? "your" : "their"} route`;

/** A point on the timeline worth jumping to. */
export type Mark = { frame: number; icon: string; label: string; seat?: number };

export function marksOf(replay: Replay, links: number[][]): Mark[] {
  const marks: Mark[] = [];
  replay.frames.forEach((f, frame) => {
    for (const a of f.activity) {
      if (a.type === ActivityType.DiscardsRevealed) marks.push({ frame, icon: "▶", label: "The discard piles are revealed: play begins" });
      if (a.type === ActivityType.DeckReshuffled) marks.push({ frame, icon: "↻", label: "The deck ran out and was reshuffled" });
      if (a.type === ActivityType.WeatherStruck) marks.push({ frame, icon: "⛈", label: `${replay.players[a.player ?? 0]?.name} drew ${a.tile?.name ?? "bad weather"}` });
      if (a.type === ActivityType.Won) marks.push({ frame, icon: "🏆", label: `${replay.players[replay.winningPlayerIndex]?.name} wins` });
    }
  });
  // the first time each route was one link short
  const nearly = replay.routeLength - 2;
  replay.players.forEach((p, seat) => {
    const frame = links.findIndex((l) => l[seat] >= nearly);
    if (frame >= 0 && frame < replay.frames.length - 1) marks.push({ frame, icon: "●", label: `${p.name} is one link short`, seat });
  });
  return marks.sort((a, b) => a.frame - b.frame);
}

/** The first frame of the next turn, or of this turn (of the one before, when already at its start). */
export function turnStep(frames: ReplayFrame[], at: number, dir: 1 | -1): number {
  const turn = frames[at].turn;
  let i = at;
  if (dir > 0) {
    while (i < frames.length - 1 && frames[i].turn === turn) i++;
    return i;
  }
  while (i > 0 && frames[i - 1].turn === turn) i--;
  if (i === at && i > 0) {
    const previous = frames[i - 1].turn;
    i--;
    while (i > 0 && frames[i - 1].turn === previous) i--;
  }
  return i;
}

/** Tiles in the frame's routes that the event just put there, by seat, so the board can ring them. */
export function placedAt(frame: ReplayFrame): Map<number, number> {
  const placed = new Map<number, number>();
  for (const a of frame.activity) {
    if (a.player != null && a.stop != null && a.type === ActivityType.PlacedTile) placed.set(a.player, a.stop);
  }
  return placed;
}
