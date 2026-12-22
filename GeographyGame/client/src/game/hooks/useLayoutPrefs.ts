import { useCallback, useState } from "react";
import type { ViewState } from "./useViewState";

export type RoutePos = "bottom" | "left";
export type SheetTab = "route" | "activity" | "goal";
/** Half desktop's feed panel: the tile details or the activity feed. */
export type FeedTab = "hand" | "activity";

export type LayoutPrefs = {
  routePos: RoutePos;
  dockOpen: boolean;
  colOpen: boolean;
  feedOpen: boolean;
  /** Desktop and half desktop: the goal panel shows the whole card. */
  goalOpen: boolean;
  sheetOpen: boolean;
  sheetTab: SheetTab;
  feedTab: FeedTab;
};

const DEFAULTS: LayoutPrefs = {
  routePos: "bottom",
  dockOpen: true,
  colOpen: true,
  feedOpen: false,
  goalOpen: true,
  sheetOpen: false,
  sheetTab: "route",
  feedTab: "hand",
};

const key = (view: ViewState) => `geographygame.layout.${view}`;

function load(view: ViewState): LayoutPrefs {
  try {
    const stored = JSON.parse(localStorage.getItem(key(view)) ?? "{}");
    return { ...DEFAULTS, ...stored };
  } catch {
    return DEFAULTS;
  }
}

/** Panel positions and open/closed states, saved in localStorage separately for each view state. */
export function useLayoutPrefs(view: ViewState) {
  const [prefs, setPrefs] = useState(() => load(view));

  const setPref = useCallback(
    <K extends keyof LayoutPrefs>(name: K, value: LayoutPrefs[K]) => {
      setPrefs((current) => {
        const next = { ...current, [name]: value };
        try {
          localStorage.setItem(key(view), JSON.stringify(next));
        } catch {
          // storage full or disabled: keep the in-memory value
        }
        return next;
      });
    },
    [view],
  );

  return { prefs, setPref };
}
