import { GameState, type Game, type Tile } from "../api/types";

/** One line of the activity feed. `player` is the player index, or null for game events. */
export type ActivityEvent = { id: number; text: string; player: number | null };
export type ActivityDraft = Omit<ActivityEvent, "id">;

const playerName = (game: Game, index: number) =>
  game.players[index]?.isMe ? "You" : (game.players[index]?.name ?? `Player ${index + 1}`);

const top = (pile: Tile[]) => pile.at(-1);

/**
 * The API has no event log, so the feed is rebuilt on the client by comparing successive snapshots of the game.
 * It only covers what this session saw, and an opponent's deck draw or route swap is invisible to us.
 */
export function diffGames(prev: Game | undefined, next: Game): ActivityDraft[] {
  if (!prev || prev.id !== next.id) {
    if (next.gameState === GameState.InProgress) {
      return [{ text: "Joined the game in progress.", player: null }];
    }
    return [];
  }

  const events: ActivityDraft[] = [];

  if (prev.gameState === GameState.NotStarted && next.gameState !== GameState.NotStarted) {
    events.push({ text: "Game started. Fill your route, then link 10 places that border each other.", player: null });
  }

  if (prev.gameState === GameState.NotStarted) {
    return events;
  }

  // The player who acted between the two snapshots: the one whose turn it was.
  const actor = prev.currentPlayerIndex;
  const actorName = playerName(next, actor);
  const meIndex = next.players.findIndex((p) => p.isMe);

  const prevCounts = prev.discards.map((p) => p.length);
  const nextCounts = next.discards.map((p) => p.length);

  if (prevCounts.every((c) => c === 0) && nextCounts.every((c) => c > 0)) {
    events.push({ text: "Everyone's route is full. The discard piles are revealed.", player: null });
  } else if (prevCounts.some((c) => c > 1) && nextCounts.every((c) => c <= 1) && nextCounts.some((c, i) => c < prevCounts[i] - 1)) {
    events.push({ text: "The deck ran out. The discard piles were shuffled into a new deck.", player: null });
  } else {
    next.discards.forEach((pile, i) => {
      const before = prev.discards[i];
      if (pile.length < before.length) {
        const taken = top(before)!;
        events.push({ text: `${actorName} took ${taken.name} from Discard ${i + 1}.`, player: actor });
      } else if (pile.length > before.length) {
        events.push({ text: `${actorName} discarded ${top(pile)!.name} to Discard ${i + 1}.`, player: actor });
      }
    });
  }

  // My own deck draws and swaps are visible through my hand and route.
  if (meIndex === actor && prev.me && next.me) {
    const tookFromDiscard = nextCounts.some((c, i) => c < prevCounts[i]);
    if (!prev.me.tileInHand && next.me.tileInHand && !tookFromDiscard) {
      events.push({ text: `You drew ${next.me.tileInHand.name} from the deck.`, player: actor });
    }

    next.me.tileSet.forEach((tile, i) => {
      if (tile && tile.iso !== prev.me!.tileSet[i]?.iso) {
        events.push({ text: `You placed ${tile.name} at stop ${i + 1}.`, player: actor });
      }
    });
  }

  if (prev.winningPlayerIndex == null && next.winningPlayerIndex != null) {
    const winner = next.winningPlayerIndex;
    events.push({
      text: next.players[winner]?.isMe ? "Route complete. You win!" : `${playerName(next, winner)} completed their route and wins!`,
      player: winner,
    });
  }

  return events;
}
