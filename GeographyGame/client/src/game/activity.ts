import { ActivityType, type Game, type GameActivity } from "../api/types";
import { gameRegionFor } from "../HomePage/destinations";
import { mySlots, slotLabel, templateLetter } from "./destination";
import { isTrail, tripLabel } from "./trip";

/** One line of the activity feed. `player` is the player index, or null for game events and players who left. */
export type ActivityEvent = { id: number; text: string; player: number | null; at: Date | null };

/** Turns the server's activity entries into feed lines. The server has already hidden what this player may not see. */
export function describeActivity(game: Game): ActivityEvent[] {
  return game.activity.map((entry) => ({
    id: entry.seq,
    text: describe(game, entry),
    player: entry.player,
    at: entry.at ? new Date(entry.at) : null,
  }));
}

/** One entry as a feed line. `game.me` says whose route a stop is on (only your own placements carry one). */
export function describe(game: Game, entry: GameActivity): string {
  const seat = entry.player != null ? game.players[entry.player] : undefined;
  const isMe = !!seat?.isMe;
  const who = isMe ? "You" : (seat?.name ?? entry.name ?? "A player");
  const tile = entry.tile?.name;
  const pile = entry.pile != null ? `Discard ${entry.pile + 1}` : "a discard pile";
  const destination = game.destination;
  // only your own placements carry a stop, and those are on your route
  const slots = mySlots(game);
  const trip = game.route ?? null;
  const stop = (i: number) =>
    trip ? tripLabel(trip, i).toLowerCase() : slots ? slotLabel(slots, i).toLowerCase() : `stop ${i + 1}`;

  switch (entry.type) {
    case ActivityType.Created:
      return `${who} created a ${trip ? trip.title : destination ? destination.title : gameRegionFor(entry.region ?? 0).name} game.`;
    case ActivityType.Joined:
      return entry.template == null ? `${who} joined.` : `${who} joined with template ${templateLetter(entry.template)}.`;
    case ActivityType.Left:
      return `${entry.name ?? "A player"} left.`;
    case ActivityType.Removed:
      return `The host removed ${entry.name ?? "a player"}.`;
    case ActivityType.Renamed:
      return isMe ? `You changed your name to ${entry.name}.` : `${entry.previousName} is now ${entry.name}.`;
    case ActivityType.Started:
      if (trip) {
        return isTrail(trip)
          ? `${who} started the game. Routes start empty: place each tile you draw in a slot it fits, linked to its neighbours and going forward along the trail. Tiles stay put; the first to fill all ${game.routeLength} slots wins.`
          : `${who} started the game. Routes start empty: place each tile you draw in a slot it fits, linked to its neighbours, with a gateway either side of each travel day. Tiles stay put; the first to fill all ${game.routeLength} slots wins.`;
      }
      return destination
        ? `${who} started the game. Take turns filling your route, placing each tile in a stop it fits, then link all ${game.routeLength} stops of your ${destination.tripDays}-day trip.`
        : game.goalsOn
          ? `${who} started the game. Keep one of your three goals, fill your route, then link 10 places that border each other and meet your goal.`
          : `${who} started the game. Fill your route, then link 10 places that border each other.`;
    case ActivityType.ChoseGoal: {
      const kept = isMe && game.me?.goal && game.me.goal.id === entry.goal ? game.me.goal : null;
      return kept ? `You kept ${kept.icon} ${kept.title} as your goal.` : `${who} packed ${isMe ? "your" : "their"} guidebook: a goal, kept secret.`;
    }
    case ActivityType.ChoseTemplate:
      return `${who} picked template ${templateLetter(entry.template ?? 0)}.`;
    case ActivityType.DrewFromDeck:
      return tile ? `${who} drew ${tile} from the deck.` : `${who} drew from the deck.`;
    case ActivityType.TookFromDiscard:
      return `${who} took ${tile} from ${pile}.`;
    case ActivityType.PlacedTile:
      if (!tile || entry.stop == null) {
        return `${who} placed a tile in ${isMe ? "your" : "their"} route.`;
      }
      return entry.swappedOut
        ? `${who} swapped ${tile} into ${stop(entry.stop)}, taking out ${entry.swappedOut.name}.`
        : `${who} placed ${tile} at ${stop(entry.stop)}.`;
    case ActivityType.Discarded:
      return `${who} discarded ${tile} to ${pile}.`;
    case ActivityType.DeckReshuffled:
      return "The deck ran out. The discard piles were shuffled into a new deck.";
    case ActivityType.DiscardsRevealed:
      return destination || trip ? "The discard piles are revealed." : "Every route is full. The discard piles are revealed.";
    case ActivityType.WeatherStruck:
      return `${who} drew ${tile ?? "bad weather"}: day ${entry.stop ?? "?"} is locked for everyone until ${isMe ? "your" : "their"} next turn.`;
    case ActivityType.ReturnedTile:
      return `${who} couldn't finish ${isMe ? "your" : "their"} route and put ${tile ?? "a tile"} back on ${pile}.`;
    case ActivityType.Won:
      return isMe ? "Route complete. You win!" : `${who} completed their route and wins!`;
    default:
      return "Something happened.";
  }
}
