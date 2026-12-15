import { createContext, useContext, useMemo, useState, type ReactNode } from "react";

type HoverIso = { hoverIso: string | null; setHoverIso(iso: string | null): void };

const HoverIsoContext = createContext<HoverIso>({ hoverIso: null, setHoverIso: () => {} });

/** Shared hover highlight: hovering a tile, pill or stop lights up every element showing the same place. */
export function HoverIsoProvider({ children }: { children: ReactNode }) {
  const [hoverIso, setHoverIso] = useState<string | null>(null);
  const value = useMemo(() => ({ hoverIso, setHoverIso }), [hoverIso]);
  return <HoverIsoContext.Provider value={value}>{children}</HoverIsoContext.Provider>;
}

/** Returns whether `iso` is highlighted, plus mouse handlers that set the highlight. */
// eslint-disable-next-line react-refresh/only-export-components
export function useHoverIso(iso: string | null | undefined) {
  const { hoverIso, setHoverIso } = useContext(HoverIsoContext);
  return {
    highlighted: !!iso && hoverIso === iso,
    hoverProps: iso
      ? { onMouseEnter: () => setHoverIso(iso), onMouseLeave: () => setHoverIso(null) }
      : {},
  };
}

/** The raw shared hover state, for the map: it lights up the hovered tile's country and sets the hover from the map. */
// eslint-disable-next-line react-refresh/only-export-components
export function useHoverIsoState(): HoverIso {
  return useContext(HoverIsoContext);
}
