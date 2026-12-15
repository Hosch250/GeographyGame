import { ActionType, GameState, ROUTE_LENGTH, type DiscardTo, type Tile } from "../../api/types";
import { useGame, useGameSessionContext } from "./GameSessionContext";

const EMPTY_ROUTE: (Tile | null)[] = Array(ROUTE_LENGTH).fill(null);

/** Everything a component needs to know about what the player may do right now, derived from `me.nextActionTypes`. */
export function useTurn() {
  const game = useGame();
  const { busy } = useGameSessionContext();
  const me = game.me;
  const actions = busy ? [] : (me?.nextActionTypes ?? []);

  const route = me?.tileSet ?? EMPTY_ROUTE;
  const hand = me?.tileInHand ?? null;
  const seeding = route.some((t) => t === null);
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
  const canDrawFrom = (pile: number) => canDraw && game.discards[pile].length > 0;
  const canPlaceAt = (index: number) => canPlace && (!seeding || route[index] === null);

  return {
    me,
    meIndex,
    route,
    hand,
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
