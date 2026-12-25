import { ActionType, GameState, ROUTE_LENGTH, type DiscardTo, type Tile } from "../../api/types";
import { fits, mySlots } from "../destination";
import { isTransport } from "../geo/geo";
import { useGame, useGameSessionContext } from "./GameSessionContext";

const emptyRoutes = new Map<number, (Tile | null)[]>();
const emptyRoute = (length: number) => {
  if (!emptyRoutes.has(length)) {
    emptyRoutes.set(length, Array(length).fill(null));
  }
  return emptyRoutes.get(length)!;
};

/** Everything a component needs to know about what the player may do right now, derived from `me.nextActionTypes`. */
export function useTurn() {
  const game = useGame();
  const { busy } = useGameSessionContext();
  const me = game.me;
  const actions = busy ? [] : (me?.nextActionTypes ?? []);

  const route = me?.tileSet ?? emptyRoute(game.routeLength ?? ROUTE_LENGTH);
  const destination = game.destination;
  /** Destination games: the slot type of each route position (full, AM, PM). */
  const slots = mySlots(game);
  /** Whether `tile` may go at route position `index`: always in a continent game. */
  const fitsAt = (tile: Tile, index: number) => !destination || !slots || fits(destination, tile, slots[index]);
  const hand = me?.tileInHand ?? null;
  /** The trail or journey, or null unless the game is played on one: routes fill as it goes, with no seeding. */
  const trip = game.route ?? null;
  const seeding = !trip && route.some((t) => t === null);
  const finished = game.gameState === GameState.Finished;
  const meIndex = game.players.findIndex((p) => p.isMe);
  const myTurn = !finished && meIndex !== -1 && game.currentPlayerIndex === meIndex;

  const canDraw = actions.includes(ActionType.DrawTile);
  const canPlace = actions.includes(ActionType.PlayTile);
  const canDiscard = actions.includes(ActionType.DiscardTile) && !seeding;
  const mustDiscard = canDiscard && !canPlace;

  // The server makes you refill an empty discard pile, leftmost first, before stacking on the others.
  const firstEmptyPile = game.discards.findIndex((p) => p.length === 0);
  const canDiscardTo = (pile: number) => canDiscard && (firstEmptyPile === -1 || firstEmptyPile === pile);
  const canDrawFrom = (pile: number) =>
    canDraw && game.discards[pile].length > 0 && !(me?.blockedPiles?.[pile] ?? false);
  /** Route games: the slots the tile in hand can go in, as the server worked them out. */
  const openSlots = trip ? (me?.openSlots ?? []) : null;
  /** Route games: for each discard pile, the slots its top tile could go in now, as the server worked them out. */
  const pileOpenSlots = trip ? (me?.pileOpenSlots ?? null) : null;
  const canPlaceAt = (index: number) =>
    openSlots
      ? canPlace && openSlots.includes(index)
      : canPlace && (!seeding || route[index] === null) && (!hand || fitsAt(hand, index));
  /**
   * Whether to light up route position `index` as a place for the tile in hand: every stop it may go in, except that
   * while seeding a transport tile isn't suggested for the first or last stop (a route can't win with transport at
   * either end) unless no other empty stop takes it. Those stops can still be clicked.
   */
  const end = (index: number) => index === 0 || index === route.length - 1;
  const suggestAt = (index: number) =>
    canPlaceAt(index) &&
    !(seeding && hand && isTransport(hand.iso) && end(index) && route.some((_, j) => !end(j) && canPlaceAt(j)));
  /** Route games: the route can no longer be finished, so a placed tile may go back on a pile in place of a draw. */
  const canPutBack = actions.includes(ActionType.ReturnTile);
  /** Goal games: you still have to keep one of your three goals. */
  const choosingGoal = !finished && !!me?.goalOffer;

  return {
    me,
    meIndex,
    route,
    hand,
    destination,
    slots,
    fitsAt,
    seeding,
    finished,
    myTurn,
    canDraw,
    canPlace,
    canDiscard,
    mustDiscard,
    firstEmptyPile,
    canDiscardTo,
    canDrawFrom,
    canPlaceAt,
    suggestAt,
    trip,
    openSlots,
    pileOpenSlots,
    canPutBack,
    choosingGoal,
    /** Goal games: the places (and transport tiles) on your route that count toward your goal. */
    goalCounting: me?.goal?.progress?.counting ?? null,
    weather: game.weather ?? null,
    discardTarget: (firstEmptyPile === -1 ? null : `Discard${firstEmptyPile + 1}`) as DiscardTo | null,
  };
}

/** Number of neighbouring stops in a route that share a border (9 means a full route). */
export function countLinks(route: (Tile | null)[]): number {
  let links = 0;
  for (let i = 1; i < route.length; i++) {
    const a = route[i - 1];
    const b = route[i];
    if (a && b && a.bordersISOs.includes(b.iso)) {
      links++;
    }
  }
  return links;
}
