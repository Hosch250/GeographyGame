import { GameState, type Game, type Tile } from "../api/types";
import type { DeckView } from "../api/decks";
import { gamePlaceInfo } from "../game/geo/geo";
import { isTrail } from "../game/trip";
import { gameRegionFor } from "../HomePage/destinations";

/**
 * A stand-in game holding the whole deck, so the explorer draws tiles exactly as a game does. Every tile sits in the
 * "winning route", which is where the place sheet looks for a place's full list of links.
 */
export function deckGame(deck: DeckView): Game {
  return {
    id: "",
    tileSet: deck.tileSet,
    maxPlayers: 4,
    minPlayers: 2,
    gameState: GameState.NotStarted,
    players: [],
    currentPlayerIndex: 0,
    discards: [[], [], []],
    me: null,
    winningPlayer: { tileSet: deck.tiles, tileInHand: null, slots: null },
    winningPlayerIndex: null,
    activity: [],
    destination: deck.destination,
    routeLength: 0,
    mode: 0,
    route: deck.route,
  };
}

export const deckName = (deck: DeckView) => deck.route?.title ?? deck.destination?.title ?? gameRegionFor(deck.tileSet).name;

/** The deck's rules in a sentence or two, as plain facts. */
export function deckRules(deck: DeckView): string {
  const { route, destination } = deck;
  if (route) {
    const sections = route.sections.join(" → ");
    return isTrail(route)
      ? `A ${route.tripDays}-day trail in stages: ${sections}. Each stop must link to the one before it.`
      : `A ${route.tripDays}-day journey in legs: ${sections}. Each stop must link to the one before it.`;
  }
  if (destination) {
    return `A ${destination.tripDays}-day trip. A full-day place takes a whole day; a half-day place takes a morning or an afternoon, and some fit only one of the two. Each stop must link to the one before it.`;
  }
  return "A route of 10 countries, each bordering the next. Transport links join the countries they reach, but can't start or end a route.";
}

/** Accents and case don't matter: "sao" finds "São Paulo". */
const fold = (text: string) => text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

export type TileGroup = { name: string; color: string; tiles: Tile[] };

/** The tiles in the groups their band names (a region, a kind of day, a stage), in the deck's order of groups, A to Z inside. */
export function groupTiles(game: Game, tiles: Tile[], search: string): TileGroup[] {
  const query = fold(search.trim());
  const groups = new Map<string, TileGroup>();
  for (const tile of tiles) {
    const info = gamePlaceInfo(game, tile);
    if (query && !fold(info.name).includes(query)) continue;
    const name = info.subregion.name || "Other";
    const group = groups.get(name) ?? { name, color: info.subregion.color, tiles: [] };
    group.tiles.push(tile);
    groups.set(name, group);
  }
  for (const group of groups.values()) group.tiles.sort((a, b) => gamePlaceInfo(game, a).name.localeCompare(gamePlaceInfo(game, b).name));
  const all = [...groups.values()];
  // a trip or trail lists its groups in the deck's own order (days, stages); a continent's regions go A to Z, links last
  if (game.destination || game.route) return all;
  const links = (g: TileGroup) => (gamePlaceInfo(game, g.tiles[0]).transport ? 1 : 0);
  return all.sort((a, b) => links(a) - links(b) || a.name.localeCompare(b.name));
}
