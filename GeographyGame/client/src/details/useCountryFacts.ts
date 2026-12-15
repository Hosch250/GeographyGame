import { useCallback, useSyncExternalStore } from "react";
import type { DeckFacts } from "./types";

type Entry = { facts?: DeckFacts; error?: boolean };

/** One fetch per deck for the whole session; every sheet and map reads the same entry. */
const entries = new Map<string, Entry>();
const pending = new Set<string>();
const listeners = new Set<() => void>();

const notify = () => listeners.forEach((listener) => listener());

function load(deck: string) {
  if (!deck || entries.get(deck)?.facts || pending.has(deck)) {
    return;
  }
  pending.add(deck);
  fetch(`/country-facts/${encodeURIComponent(deck)}.json`)
    .then((response) => {
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      return response.json() as Promise<DeckFacts>;
    })
    .then((facts) => entries.set(deck, { facts }))
    .catch(() => entries.set(deck, { error: true }))
    .finally(() => {
      pending.delete(deck);
      notify();
    });
}

/** The deck's facts and whether loading them failed. Fetches lazily on first use. */
export function useCountryFactsEntry(deck: string): Entry {
  const subscribe = useCallback(
    (listener: () => void) => {
      listeners.add(listener);
      // a failed deck is retried the next time a component asks for it
      if (entries.get(deck)?.error) {
        entries.delete(deck);
      }
      load(deck);
      return () => {
        listeners.delete(listener);
      };
    },
    [deck],
  );
  return useSyncExternalStore(subscribe, () => entries.get(deck) ?? EMPTY);
}

const EMPTY: Entry = {};

/** The facts for a deck ("europe", "north-america"…), or undefined while they load or when they fail to. */
export function useCountryFacts(deck: string): DeckFacts | undefined {
  return useCountryFactsEntry(deck).facts;
}
