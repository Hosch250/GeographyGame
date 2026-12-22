import { useMemo, useState, type ReactNode } from "react";
import { GoalHoverContext } from "./goals";

/** Holds the tiles a hovered or focused goal card lights up, in its family's colour. */
export function GoalHoverProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<{ isos: string[]; color: string | null }>({
    isos: [],
    color: null,
  });
  const value = useMemo(
    () => ({
      ...state,
      set: (isos: string[], color: string | null) => setState({ isos, color }),
    }),
    [state],
  );
  return <GoalHoverContext.Provider value={value}>{children}</GoalHoverContext.Provider>;
}
