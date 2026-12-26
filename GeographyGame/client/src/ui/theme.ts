import { useSyncExternalStore } from "react";

/**
 * The site's colour theme. A player's choice is saved in localStorage; until they choose, the theme follows the
 * system setting and changes with it. `public/theme-init.js` applies the same rule before the first paint.
 */
export type Theme = "light" | "dark";

const KEY = "geographygame.theme";
const SYSTEM = "(prefers-color-scheme: light)";

function saved(): Theme | null {
  try {
    const stored = localStorage.getItem(KEY);
    return stored === "light" || stored === "dark" ? stored : null;
  } catch {
    return null;
  }
}

const system = (): Theme => (window.matchMedia?.(SYSTEM).matches ? "light" : "dark");

let theme: Theme = saved() ?? system();
const listeners = new Set<() => void>();

function apply(next: Theme) {
  theme = next;
  document.documentElement.dataset.theme = next;
  listeners.forEach((listener) => listener());
}

apply(theme);

// with no saved choice, follow the system when it switches
window.matchMedia?.(SYSTEM).addEventListener("change", () => {
  if (!saved()) apply(system());
});

export function setTheme(next: Theme) {
  try {
    localStorage.setItem(KEY, next);
  } catch {
    // storage full or disabled: the theme still changes for this visit
  }
  apply(next);
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useTheme(): Theme {
  return useSyncExternalStore(subscribe, () => theme);
}
