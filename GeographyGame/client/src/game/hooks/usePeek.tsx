import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import type { Tile } from "../../api/types";

type Peek = { peek: { tile: Tile; pile: number } | null; setPeek(peek: { tile: Tile; pile: number } | null): void };

const PeekContext = createContext<Peek>({ peek: null, setPeek: () => {} });

/** The discard top being previewed (hovered or focused), shown in the hand details and on the route. */
export function PeekProvider({ children }: { children: ReactNode }) {
  const [peek, setPeek] = useState<Peek["peek"]>(null);
  const value = useMemo(() => ({ peek, setPeek }), [peek]);
  return <PeekContext.Provider value={value}>{children}</PeekContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export const usePeek = () => useContext(PeekContext);
