import { useEffect, type RefObject } from "react";

/**
 * While open, a click outside `root` or Escape calls `close`. (A fixed scrim can't cover the screen from inside a glass
 * panel, whose backdrop-filter makes it the scrim's containing block.)
 */
export function useCloseOnOutside(open: boolean, root: RefObject<HTMLElement | null>, close: () => void) {
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) close();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open, root, close]);
}
