import {
  DESTINATIONS,
  destinationColor,
  destinationRegionName,
  type Destination,
} from "./destinations";
import { REGIONS, type Region } from "./regions";

/** A deck in the lobby: a continent's border chain, or a trip to a country or a city. */
export type Deck =
  | { kind: "chain"; region: Region }
  | { kind: "trip"; destination: Destination };

export const deckTileSet = (deck: Deck) =>
  deck.kind === "chain" ? deck.region.tileSet : deck.destination.tileSet;

export const deckName = (deck: Deck) =>
  deck.kind === "chain" ? deck.region.name : deck.destination.name;

export const deckColor = (deck: Deck) =>
  deck.kind === "chain"
    ? deck.region.color
    : destinationColor(deck.destination);

export const deckBlurb = (deck: Deck) =>
  deck.kind === "chain" ? deck.region.blurb : deck.destination.blurb;

/** "Border chain · 47 countries", "City trip · 45 places". */
export const deckSummary = (deck: Deck) =>
  deck.kind === "chain"
    ? `Border chain · ${deck.region.countries} countries`
    : deck.destination.kind === "Trail" || deck.destination.kind === "Journey"
      ? `${deck.destination.kind} · ${deck.destination.days} days · ${deck.destination.places} places`
      : `${deck.destination.kind} trip · ${deck.destination.places} places`;

/** Every deck of today, grouped by continent: its border chain first, then the trips in it. History decks live in the
 * Grand Tour's past (tour/), not here. */
export const DECK_GROUPS: { region: Region; decks: Deck[] }[] = REGIONS.map(
  (region) => ({
    region,
    decks: [
      { kind: "chain", region },
      ...DESTINATIONS.filter((d) => d.region === region.tileSet && d.year == null).map(
        (destination): Deck => ({ kind: "trip", destination }),
      ),
    ],
  }),
);

export const ALL_DECKS: Deck[] = DECK_GROUPS.flatMap((group) => group.decks);

export const deckForTileSet = (tileSet: number) =>
  ALL_DECKS.find((deck) => deckTileSet(deck) === tileSet);

/** What a search matches: the deck's name, kind, continent, blurb and highlights. */
export const deckSearchText = (deck: Deck) =>
  (deck.kind === "chain"
    ? `${deck.region.name} border chain ${deck.region.blurb}`
    : [
        deck.destination.name,
        deck.destination.kind,
        destinationRegionName(deck.destination),
        deck.destination.blurb,
        ...deck.destination.highlights.map(([, name]) => name),
      ].join(" ")
  ).toLowerCase();

/** The groups and decks a scope and a search leave in the list. */
export function visibleDeckGroups(
  scope: "all" | "chain" | "trip",
  query: string,
) {
  const q = query.trim().toLowerCase();
  return DECK_GROUPS.map(({ region, decks }) => ({
    region,
    decks: decks.filter(
      (deck) =>
        (scope === "all" || deck.kind === scope) &&
        (!q || deckSearchText(deck).includes(q)),
    ),
  })).filter((group) => group.decks.length);
}
