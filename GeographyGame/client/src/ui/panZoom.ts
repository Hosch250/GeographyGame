/** A map camera: the point in map units at the centre of the view, the scale, the view's size, and the running animation. */
export interface PanZoomCam {
  x: number;
  y: number;
  k: number;
  vw: number;
  vh: number;
  anim: number;
}

/** What a map does with the gestures: its zoom limits, how it draws, and what hovering and tapping mean. */
export interface PanZoomHooks {
  /** Keeps a scale within the map's limits. */
  clampK(k: number): number;
  /** Clamps the camera and writes it to the DOM. */
  apply(): void;
  /** A drag has begun: whatever was hovered isn't any more. */
  onDragStart(): void;
  /** A mouse or pen moved over the map without dragging. */
  onHover(e: PointerEvent): void;
  /** A press let go without dragging. */
  onTap(e: PointerEvent): void;
  /** The pointer left the map, not mid-drag. */
  onLeave(): void;
}

const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

/** Moves the camera to `to` over 600 ms, zooming evenly on a log scale, or at once when `instant`. */
export function flyCam(svg: SVGSVGElement | null, C: PanZoomCam, to: { x: number; y: number; k: number }, apply: () => void, instant = false) {
  cancelAnimationFrame(C.anim);
  if (instant) {
    Object.assign(C, to);
    apply();
    return;
  }
  const from = { x: C.x, y: C.y, k: C.k }, t0 = performance.now();
  svg?.classList.add("panning");
  const step = (now: number) => {
    const t = Math.min(1, (now - t0) / 600), e = ease(t);
    C.k = Math.exp(Math.log(from.k) + (Math.log(to.k) - Math.log(from.k)) * e);
    C.x = from.x + (to.x - from.x) * e;
    C.y = from.y + (to.y - from.y) * e;
    apply();
    if (t < 1) C.anim = requestAnimationFrame(step);
    else svg?.classList.remove("panning");
  };
  C.anim = requestAnimationFrame(step);
}

type Point = { x: number; y: number };

/**
 * Drag to pan, wheel and pinch to zoom on an SVG map. A press only becomes a drag past 4 pixels, so a tap still
 * picks. `dispose` takes the listeners off.
 */
export class PanZoom {
  private pointers = new Map<number, Point>();
  private drag: { x: number; y: number; cx: number; cy: number; moved: boolean } | null = null;
  private pinch: { d: number; k: number; wx: number; wy: number } | null = null;
  private readonly svg: SVGSVGElement;
  private readonly C: PanZoomCam;
  private readonly hooks: PanZoomHooks;

  constructor(svg: SVGSVGElement, C: PanZoomCam, hooks: PanZoomHooks) {
    this.svg = svg;
    this.C = C;
    this.hooks = hooks;
    svg.addEventListener("pointerdown", this.down);
    svg.addEventListener("pointermove", this.move);
    svg.addEventListener("pointerup", this.up);
    svg.addEventListener("pointercancel", this.up);
    svg.addEventListener("pointerleave", this.leave);
    svg.addEventListener("wheel", this.wheel, { passive: false });
  }

  dispose() {
    const svg = this.svg;
    svg.removeEventListener("pointerdown", this.down);
    svg.removeEventListener("pointermove", this.move);
    svg.removeEventListener("pointerup", this.up);
    svg.removeEventListener("pointercancel", this.up);
    svg.removeEventListener("pointerleave", this.leave);
    svg.removeEventListener("wheel", this.wheel);
  }

  /** Sets the scale and moves the camera so the map point under (mx, my) stays put. */
  private zoomAround(mx: number, my: number, wx: number, wy: number, k: number) {
    const C = this.C;
    C.k = this.hooks.clampK(k);
    C.x = wx - (mx - C.vw / 2) / C.k;
    C.y = wy - (my - C.vh / 2) / C.k;
    this.hooks.apply();
  }

  /** The two fingers' distance apart and midpoint in the view. */
  private pinchInfo() {
    const [a, b] = [...this.pointers.values()];
    const r = this.svg.getBoundingClientRect();
    return { d: Math.hypot(a.x - b.x, a.y - b.y), mx: (a.x + b.x) / 2 - r.left, my: (a.y + b.y) / 2 - r.top };
  }

  private down = (e: PointerEvent) => {
    if (e.button !== 0) return;
    const C = this.C;
    this.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    this.svg.setPointerCapture(e.pointerId);
    cancelAnimationFrame(C.anim);
    if (this.pointers.size === 2) {
      const { d, mx, my } = this.pinchInfo();
      this.pinch = { d, k: C.k, wx: C.x + (mx - C.vw / 2) / C.k, wy: C.y + (my - C.vh / 2) / C.k };
      this.drag = null;
      this.svg.classList.add("panning");
    } else if (this.pointers.size === 1) {
      this.drag = { x: e.clientX, y: e.clientY, cx: C.x, cy: C.y, moved: false };
    }
  };

  private move = (e: PointerEvent) => {
    if (this.pointers.has(e.pointerId)) this.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const { pinch, drag, C } = this;
    if (pinch && this.pointers.size >= 2) {
      const { d, mx, my } = this.pinchInfo();
      this.zoomAround(mx, my, pinch.wx, pinch.wy, (pinch.k * d) / Math.max(pinch.d, 1));
      return;
    }
    if (drag) {
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      if (!drag.moved && Math.hypot(dx, dy) > 4) {
        drag.moved = true;
        this.svg.classList.add("dragging", "panning");
        this.hooks.onDragStart();
      }
      if (drag.moved) {
        C.x = drag.cx - dx / C.k;
        C.y = drag.cy - dy / C.k;
        this.hooks.apply();
        return;
      }
    }
    if (e.pointerType === "mouse" || e.pointerType === "pen") this.hooks.onHover(e);
  };

  private up = (e: PointerEvent) => {
    const wasPinch = !!this.pinch;
    this.pointers.delete(e.pointerId);
    if (this.pointers.size < 2) this.pinch = null;
    if (wasPinch) {
      if (!this.pointers.size) this.svg.classList.remove("panning");
      this.drag = null;
      return;
    }
    const wasDrag = this.drag?.moved;
    this.drag = null;
    this.svg.classList.remove("dragging", "panning");
    if (!wasDrag && e.type === "pointerup") this.hooks.onTap(e);
  };

  private leave = () => {
    if (!this.drag) this.hooks.onLeave();
  };

  private wheel = (e: WheelEvent) => {
    e.preventDefault();
    const C = this.C;
    cancelAnimationFrame(C.anim);
    const r = this.svg.getBoundingClientRect();
    const mx = e.clientX - r.left, my = e.clientY - r.top;
    this.zoomAround(mx, my, C.x + (mx - C.vw / 2) / C.k, C.y + (my - C.vh / 2) / C.k, C.k * Math.exp(-e.deltaY * (e.deltaMode === 1 ? 0.05 : 0.0015)));
  };
}
