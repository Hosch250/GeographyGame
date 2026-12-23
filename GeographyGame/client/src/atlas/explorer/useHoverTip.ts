import { useCallback, useRef, useState, type RefObject } from "react";
import { sameTarget, type Target } from "../target";

/** What the pointer is over, and the tooltip that follows it inside the atlas root (moved directly, not re-rendered). */
export function useHoverTip(rootRef: RefObject<HTMLDivElement | null>) {
  const [hover, setHover] = useState<Target | null>(null);
  const tipRef = useRef<HTMLDivElement>(null);
  const onHover = useCallback(
    (t: Target | null, e: PointerEvent) => {
      setHover((h) => (sameTarget(h, t) ? h : t));
      const tip = tipRef.current, root = rootRef.current;
      if (!tip || !root) return;
      if (!t) {
        tip.style.display = "none";
        return;
      }
      const r = root.getBoundingClientRect();
      tip.style.display = "block";
      tip.style.left = Math.min(e.clientX - r.left, r.width - 290) + "px";
      tip.style.top = e.clientY - r.top + "px";
    },
    [rootRef],
  );
  const onLeave = useCallback(() => {
    setHover(null);
    if (tipRef.current) tipRef.current.style.display = "none";
  }, []);
  return { hover, setHover, tipRef, onHover, onLeave };
}
