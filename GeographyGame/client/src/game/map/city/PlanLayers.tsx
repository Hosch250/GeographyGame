import { memo, type SVGProps } from "react";
import type { CityPlan, LabelSide } from "./cityMapFile";

/** A seat's name beside its dot, clear of the 1em dot: above, below, right or left. */
const SEAT_SIDE: Record<LabelSide, SVGProps<SVGTextElement>> = {
  n: { dy: "-1.15em" },
  s: { dy: "1.2em" },
  e: { dx: "0.8em", style: { textAnchor: "start" } },
  w: { dx: "-0.8em", style: { textAnchor: "end" } },
};

/**
 * A history city's plan, over today's land and water: the plan's own parchment, then water, fields, quarters, squares,
 * buildings, streets and walls, with labels on top. Line widths and label sizes stay the same on screen at any zoom
 * (cityMap.css scales them by the camera's --inv).
 *
 * Most plans sit on today's coasts and rivers, so their fields and quarters go under today's water (`part="ground"`,
 * drawn before the tiers) and only show again over the ground a `land` patch gives back. A plan with an `extent`
 * hides today's water there and draws all its own, so it draws everything on top.
 */
export const PlanLayers = memo(function PlanLayers({ plan, part = "top", uid = "" }: { plan: CityPlan; part?: "ground" | "top"; uid?: string }) {
  const ground = (
    <>
      {plan.green && <path className="pl-green" d={plan.green} />}
      {plan.built && <path className="pl-built" d={plan.built} />}
    </>
  );
  if (part === "ground") return plan.extent ? null : <g className="cm-plan">{ground}</g>;
  return (
    <g className="cm-plan">
      {plan.extent && <path className="pl-extent" d={plan.extent} />}
      {plan.land && (
        <>
          <clipPath id={`${uid}land`}>
            <path d={plan.land} />
          </clipPath>
          <path className="pl-extent" d={plan.land} />
          {!plan.extent && <g clipPath={`url(#${uid}land)`}>{ground}</g>}
        </>
      )}
      {plan.extent && ground}
      {plan.water && <path className="pl-water" d={plan.water} />}
      {plan.rivers.map((r, i) => (
        // rivers keep their real width, so they widen as the map zooms in
        <path key={i} className="pl-river" d={r.d} style={{ strokeWidth: r.w }} />
      ))}
      {plan.canals && <path className="pl-canal" d={plan.canals} />}
      {plan.squares && <path className="pl-square" d={plan.squares} />}
      {plan.buildings && <path className="pl-building" d={plan.buildings} />}
      {plan.lanes && <path className="pl-lane" d={plan.lanes} />}
      {plan.streets && <path className="pl-street" d={plan.streets} />}
      {plan.walls && (
        <>
          <path className="pl-wall" d={plan.walls} />
          <path className="pl-towers" d={plan.walls} />
        </>
      )}
      {plan.labels.map((l, i) => (
        // a seat's name sits just above its dot, or on the side its seats file gives
        <text key={i} className={`pl-label ${l.k}`} {...(l.k === "seat" ? SEAT_SIDE[l.s ?? "n"] : {})} transform={`translate(${l.x} ${l.y})${l.r ? ` rotate(${l.r})` : ""}`}>
          {l.t}
        </text>
      ))}
    </g>
  );
});
