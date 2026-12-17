import { useCallback, useSyncExternalStore } from "react";
import type { DeckFacts, DestinationFacts } from "./types";

type Entry<T> = { facts?: T; error?: boolean };

/** One fetch per file for the whole session; every sheet and map reads the same entry. */
const entries = new Map<string, Entry<unknown>>();
const pending = new Set<string>();
const listeners = new Set<() => void>();

const notify = () => listeners.forEach((listener) => listener());

function load(url: string) {
  if (!url || entries.get(url)?.facts || pending.has(url)) {
    return;
  }
  pending.add(url);
  fetch(url)
    .then((response) => {
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      return response.json();
    })
    .then((facts) => entries.set(url, { facts }))
    .catch(() => entries.set(url, { error: true }))
    .finally(() => {
      pending.delete(url);
      notify();
    });
}

const EMPTY: Entry<never> = {};

/** A facts file and whether loading it failed. Fetches lazily on first use; an empty url loads nothing. */
function useFactsFile<T>(url: string): Entry<T> {
  const subscribe = useCallback(
    (listener: () => void) => {
      listeners.add(listener);
      // a failed file is retried the next time a component asks for it
      if (entries.get(url)?.error) {
        entries.delete(url);
      }
      load(url);
      return () => {
        listeners.delete(listener);
      };
    },
    [url],
  );
  return useSyncExternalStore(subscribe, () => (entries.get(url) as Entry<T> | undefined) ?? EMPTY);
}

/** The deck's facts and whether loading them failed. Fetches lazily on first use. */
export function useCountryFactsEntry(deck: string): Entry<DeckFacts> {
  return useFactsFile<DeckFacts>(deck ? `/country-facts/${encodeURIComponent(deck)}.json` : "");
}

/** The facts for a deck ("europe", "north-america"…), or undefined while they load or when they fail to. */
export function useCountryFacts(deck: string): DeckFacts | undefined {
  return useCountryFactsEntry(deck).facts;
}

/** A destination deck's icons and blurbs ("peru", "cusco"…), built by tools/decks/export-cs.mjs. */
export function useDestinationFactsEntry(deck: string): Entry<DestinationFacts> {
  return useFactsFile<DestinationFacts>(deck ? `/destination-facts/${encodeURIComponent(deck)}.json` : "");
}
