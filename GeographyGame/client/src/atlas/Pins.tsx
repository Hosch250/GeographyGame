import { memo } from "react";
import "./pins.css";
import { useTextWidth } from "./map/useTextWidth";

/** A destination place on a map, at a point in the map's own units. */
export type PinSpot = { code: string; name: string; icon: string; x: number; y: number };

/**
 * What the pins show: the viewer's route in gold; the hovered place, the tile in the viewer's hand and the open place
 * raised with their name.
 */
export type PinState = { route?: ReadonlySet<string>; hover?: string | null; held?: string | null; selected?: string | null };

const BODY = "M0 0C-2.6-5.2-9-9.2-9-15.5a9 9 0 1 1 18 0C9-9.2 2.6-5.2 0 0Z";

/** Which side of its pin a name tag sits on. */
type Side = "left" | "right";

/**
 * The hovered, held or open place's name in a pill beside its pin, the pill as wide as the name is drawn. `at` is the
 * pill's near end; on the left the pill runs back from it.
 */
function PinTag({ name, at, side }: { name: string; at: string; side: Side }) {
  const { ref, width } = useTextWidth(name, name.length * 7);
  const x0 = side === "left" ? -(width + 18) : 0;
  return (
    <g className="pin-tag" transform={at}>
      <rect x={x0} y={-11} width={width + 18} height={22} rx={11} />
      <text ref={ref} x={x0 + 9} y={0.5}>
        {name}
      </text>
    </g>
  );
}

function Pin({ p, cls, label }: { p: PinSpot; cls: string; label: Side | null }) {
  // a place with no icon (an empire's province) is a seat: a dot on the spot
  const dot = !p.icon;
  return (
    <g className={`pin${cls}${dot ? " dot" : ""}`} data-pin={p.code} transform={`translate(${p.x} ${p.y})`}>
      <g>
        {dot ? (
          <circle className="pin-body" r={5} />
        ) : (
          <>
            <path className="pin-body" d={BODY} />
            {/* the icon keeps a light face, so a gold pin shows as a ring and the icon stays readable */}
            <circle className="pin-face" cy={-15.5} r={6.6} />
            <text className="pin-icon" y={-15.5}>
              {p.icon}
            </text>
          </>
        )}
        {label && (
          <PinTag
            name={p.name}
            side={label}
            at={label === "left" ? (dot ? "translate(-9 0)" : "translate(-13 -16)") : dot ? "translate(9 0)" : "translate(13 -16)"}
          />
        )}
      </g>
    </g>
  );
}

/**
 * Teardrop pins with each place's icon (a dot for a place with none), a constant size on screen: the map sets `--inv` to 1 / zoom.
 * Lower pins are drawn over higher ones, and the route, hovered and open places over the rest.
 * Names sit to the right of their pins; when more than one is up, the leftmost pin's name goes to its left instead,
 * so the two run apart and never cover each other however close the pins are.
 */
export const PinLayer = memo(function PinLayer({ pins, state }: { pins: PinSpot[]; state: PinState }) {
  const labelled = (c: string) => c === state.hover || c === state.held || c === state.selected;
  const rank = (c: string) => (labelled(c) ? 2 : state.route?.has(c) ? 1 : 0);
  const sorted = [...pins].sort((a, b) => rank(a.code) - rank(b.code) || a.y - b.y);
  const tagged = pins.filter((p) => labelled(p.code));
  const leftmost = tagged.length > 1 ? tagged.reduce((a, b) => (b.x < a.x ? b : a)).code : null;
  return (
    <g className="pins">
      {sorted.map((p) => {
        const hi = p.code === state.hover, held = p.code === state.held, sel = p.code === state.selected;
        const cls = (state.route?.has(p.code) ? " route" : "") + (hi ? " hover" : "") + (held ? " held" : "") + (sel ? " sel" : "");
        const label = hi || held || sel ? (p.code === leftmost ? "left" : "right") : null;
        return <Pin key={p.code} p={p} cls={cls} label={label} />;
      })}
    </g>
  );
});

/** The pin code under a screen point, if any. */
// eslint-disable-next-line react-refresh/only-export-components
export function pinAt(root: Element, x: number, y: number): string | null {
  const el = document.elementFromPoint(x, y);
  if (!el || !root.contains(el)) return null;
  return el.closest<SVGElement>("[data-pin]")?.dataset.pin ?? null;
}
