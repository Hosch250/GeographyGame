import { useCallback, useLayoutEffect, useRef, useState } from "react";

const MOBILE_W = 700;
/** The height of the closed panel on a phone, and the share of the screen it takes half open. */
const CLOSED_SHEET = 58;
const OPEN_SHEET = 0.52;

/**
 * Whether the atlas is phone-sized, and how much of the map the panel covers: a side panel on a wide screen, a bottom
 * sheet on a phone, closed, half open or filling the screen. `insets` is measured on the spot, so the map fits its first view before this state has caught up.
 * Put `root` on the atlas's outer element. A full-screen sheet hides the map, so the map still fits around a half one.
 */
export function useAtlasLayout(panelClosed: boolean) {
  const root = useRef<HTMLDivElement>(null);
  const [mobile, setMobile] = useState(() => window.innerWidth <= MOBILE_W);
  const [vh, setVh] = useState(() => window.innerHeight);
  const latest = useRef({ mobile, panelClosed, vh });
  useLayoutEffect(() => {
    latest.current = { mobile, panelClosed, vh };
  });

  useLayoutEffect(() => {
    const el = root.current!;
    const ro = new ResizeObserver(() => {
      setMobile(el.clientWidth <= MOBILE_W);
      setVh(el.clientHeight);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const insets = useCallback(() => {
    const el = root.current;
    const L = latest.current;
    const m = el ? el.clientWidth <= MOBILE_W : L.mobile;
    const h = el ? el.clientHeight : L.vh;
    const sh = L.panelClosed ? CLOSED_SHEET : Math.round(h * OPEN_SHEET);
    return { t: m ? 56 : 60, r: !m && !L.panelClosed ? 360 : 0, b: m ? sh : 0, l: 0 };
  }, []);

  const heights = { closed: CLOSED_SHEET, half: Math.round(vh * OPEN_SHEET), full: vh };
  return { root, mobile, heights, insets };
}
