import { useLayoutEffect, useRef, useState } from "react";

/**
 * An SVG text's drawn width, in its own units, for sizing the pill behind it: `guess` until it is measured, as a
 * character count can't know how wide a bold "W" or "m" is.
 */
export function useTextWidth(text: string, guess: number) {
  const ref = useRef<SVGTextElement>(null);
  const [width, setWidth] = useState<number | null>(null);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => setWidth(el.getComputedTextLength() || null);
    measure();
    // a web font that arrives later draws the text wider or narrower
    document.fonts?.ready.then(measure);
  }, [text]);
  return { ref, width: width ?? guess };
}
