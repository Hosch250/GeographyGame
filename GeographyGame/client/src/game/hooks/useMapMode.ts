import { useSyncExternalStore } from "react";
import { FILL_MODES, isFillMode } from "../../atlas/fillModes";
import type { FillMode } from "../../atlas/MapView";

/**
 * How the game map fills places (Landscape, Temperature…) and the month the monthly modes show. One setting for every
 * game and view: the mode is saved in localStorage, the month starts at the current month on each visit.
 */
export type MapModeState = { mode: FillMode; month: number };

/** Tile colours follow a continent deck's subregions, so destination games don't offer them. */
export const modesFor = (destination: boolean) => (destination ? FILL_MODES.filter((m) => m.k !== "region") : FILL_MODES);

/** The mode the game map shows: a saved Tile colours falls back to Landscape in a destination game. */
export const shownMode = (mode: FillMode, destination: boolean): FillMode => (destination && mode === "region" ? "land" : mode);

const KEY ="geographygame.mapMode";

function loadMode(): FillMode {
  try {
    const stored = localStorage.getItem(KEY);
    return isFillMode(stored) ? stored : "land";
  } catch {
    return "land";
  }
}

let state: MapModeState = { mode: loadMode(), month: new Date().getMonth() };
const listeners = new Set<() => void>();

function set(next: Partial<MapModeState>) {
  state = { ...state, ...next };
  if (next.mode) {
    try {
      localStorage.setItem(KEY, next.mode);
    } catch {
      // storage full or disabled: keep the in-memory value
    }
  }
  listeners.forEach((listener) => listener());
}

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};

export function useMapMode() {
  const current = useSyncExternalStore(subscribe, () => state);
  return { ...current, setMode: (mode: FillMode) => set({ mode }), setMonth: (month: number) => set({ month }) };
}
