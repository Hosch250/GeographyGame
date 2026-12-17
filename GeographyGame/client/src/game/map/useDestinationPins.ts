import { useMemo } from "react";
import { useDestinationFactsEntry } from "../../details/useCountryFacts";
import { destinationFor, type Destination } from "../../HomePage/destinations";

/** A destination place with its position, from /destination-facts/<deck>.json. */
export type PlacePin = { code: string; name: string; icon: string; lat: number; lon: number };

/** The destination deck for a game's tile set, and its pins once the facts file has loaded (null before). */
export function useDestinationPins(tileSet: number | undefined): { destination?: Destination; pins: PlacePin[] | null } {
  const destination = tileSet != null ? destinationFor(tileSet) : undefined;
  const { facts } = useDestinationFactsEntry(destination?.id ?? "");
  const pins = useMemo(
    () =>
      facts
        ? Object.entries(facts.tiles).flatMap(([code, t]) => (t.at ? [{ code, name: t.name, icon: t.icon, lat: t.at[0], lon: t.at[1] }] : []))
        : null,
    [facts],
  );
  return { destination, pins };
}
