import { useSyncExternalStore } from "react";

export type ViewState = "mobile" | "half" | "desktop";

const MOBILE = "(max-width: 599.98px)";
const HALF = "(max-width: 1199.98px)";

function subscribe(onChange: () => void) {
  const queries = [MOBILE, HALF].map((q) => window.matchMedia(q));
  queries.forEach((q) => q.addEventListener("change", onChange));
  return () => queries.forEach((q) => q.removeEventListener("change", onChange));
}

function snapshot(): ViewState {
  if (window.matchMedia(MOBILE).matches) {
    return "mobile";
  }
  return window.matchMedia(HALF).matches ? "half" : "desktop";
}

/** Under 600px mobile, under 1200px half desktop, otherwise desktop. */
export function useViewState(): ViewState {
  return useSyncExternalStore(subscribe, snapshot, () => "desktop");
}

function subscribeResize(onChange: () => void) {
  window.addEventListener("resize", onChange);
  return () => window.removeEventListener("resize", onChange);
}

export function useWindowWidth(): number {
  return useSyncExternalStore(subscribeResize, () => window.innerWidth, () => 1440);
}
