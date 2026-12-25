import { useId, useLayoutEffect, useMemo, useRef, type CSSProperties, type Ref } from "react";
import { isMonthlyMode } from "./climate";
import type { Atlas, Deck } from "./data";
import { W, type Box } from "./geo";
import { patternDefs } from "./map/fills";
import { highlights } from "./map/highlights";
import { AltLayer } from "./map/layers/AltLayer";
import { Graticule } from "./map/layers/Graticule";
import { LabelsLayer } from "./map/layers/LabelsLayer";
import { LandLayer } from "./map/layers/LandLayer";
import { LinesLayer } from "./map/layers/LinesLayer";
import { WaterLayer } from "./map/layers/WaterLayer";
import { useMapCamera } from "./map/useMapCamera";
import { useMapPointer } from "./map/useMapPointer";
import { PinLayer, type PinSpot, type PinState } from "./Pins";
import type { Target } from "./target";

/**
 * The explorable world map: Natural Earth outlines filled with landscape patterns, transport drawn on its real course,
 * connections on hover. Drawn three times side by side so it wraps east to west.
 *
 * Keeping it smooth: the outlines (~250 big paths per copy) only re-render when the deck or fill mode changes.
 * Hover and selection draw a small highlight copy of the shapes involved on top, so hovering never touches the outlines.
 * The camera is moved by writing the transform straight to the DOM, outside React.
 */


export type FillMode = "land" | "alt" | "region" | "temp" | "rain" | "zone" | "holiday";
export type Insets = { t: number; r: number; b: number; l: number };
export type RoutePath = { deck: string; path: string[] };

export type MapHandle = {
  flyTo(box: Box, opts?: { pad?: number; maxK?: number }): void;
  home(): void;
  zoomBy(f: number): void;
  showPlace(code: string): void;
  showLink(deckId: string, code: string): void;
  showRoute(route: RoutePath): void;
  /** Pans a place or link to the middle of the free view, framing it. */
  center(t: Target): void;
};

export type MapViewProps = {
  atlas: Atlas;
  deck: Deck | null;
  mode?: FillMode;
  hover?: Target | null;
  selected?: Target | null;
  /** A found route: drawn as numbered gold stops. */
  route?: RoutePath | null;
  /** Places to ring in gold without dimming the rest (the viewer's route in a game). */
  rings?: string[];
  /** A place to light a little without dimming the rest (the tile in the viewer's hand in a game). */
  held?: string | null;
  /** Draw every connection in the deck. */
  /** Light up the places with this theme (a climate zone in the zone mode). */
  themeHi?: string | null;
  /** The month the temperature, rain and holiday modes show, 0 = January. */
  month?: number;
  /** How much of the map the surrounding panels cover, for fitting things into the visible part. */
  insets?: () => Insets;
  /** Max zoom when fitting a single place. */
  placeMaxK?: number;
  /** Destination pins over the map, in map units; they take hover and clicks before the places under them. */
  pins?: PinSpot[];
  pinState?: PinState;
  /** A pin hovered (or null when it's left), or clicked with `select`. */
  onPin?(code: string | null, select: boolean): void;
  onHover?(t: Target | null, e: PointerEvent): void;
  onLeave?(): void;
  onSelect?(t: Target | null): void;
  className?: string;
  ref?: Ref<MapHandle>;
};

const NO_PIN_STATE: PinState = {};

export function MapView(props: MapViewProps) {
  const { atlas, deck, mode = "land", hover = null, selected = null, route = null, rings, held = null, themeHi = null, month: monthProp = 0, className, ref, pins, pinState } = props;
  // the month only changes the fill in the modes that use it, so the outlines don't redraw for nothing
  const month = isMonthlyMode(mode) ? monthProp : 0;
  const deckId = deck?.id ?? null;
  const uid = "m" + useId().replace(/[^a-zA-Z0-9]/g, "");
  const svgRef = useRef<SVGSVGElement>(null);
  const camRef = useRef<SVGGElement>(null);
  const latest = useRef(props);
  useLayoutEffect(() => {
    latest.current = props;
  });

  const defs = useMemo(() => patternDefs(atlas, deckId, mode, uid, month), [atlas, deckId, mode, uid, month]);
  const { cam, applyCam, zoomWork, refreshPatterns } = useMapCamera(svgRef, camRef, atlas, latest, ref);
  useMapPointer(svgRef, cam, applyCam, latest);

  // new patterns need the current scale
  useLayoutEffect(() => {
    refreshPatterns();
  }, [defs, deckId]); // eslint-disable-line react-hooks/exhaustive-deps

  const ringKey = rings?.join(" ") ?? "";
  const hl = useMemo(
    () => highlights({ atlas, deckId, mode, month, uid, hover, selected, route, ringKey, held, themeHi }),
    [atlas, deckId, mode, month, uid, hover, selected, route, ringKey, held, themeHi],
  );

  const statics = useMemo(
    () => ({
      grat: <Graticule H={atlas.H} />,
      alt: mode === "alt" ? <AltLayer H={atlas.H} /> : null,
      water: <WaterLayer atlas={atlas} deckId={deckId} />,
      land: <LandLayer atlas={atlas} deckId={deckId} mode={mode} month={month} uid={uid} />,
      lines: <LinesLayer atlas={atlas} deckId={deckId} />,
      labels: <LabelsLayer atlas={atlas} deckId={deckId} />,
    }),
    [atlas, deckId, mode, month, uid],
  );

  // labels of a new deck need showing or hiding for the current zoom
  useLayoutEffect(() => {
    zoomWork();
  }, [statics]); // eslint-disable-line react-hooks/exhaustive-deps

  const wrapCls = ["atlas-map", hl.focus && "has-focus", themeHi && "has-theme", mode === "alt" && "alt-mode", className].filter(Boolean).join(" ");
  const wrapStyle = { "--water": `url(#${uid}p-water)`, "--water-on": `url(#${uid}p-water-on)` } as CSSProperties;
  return (
    <div className={wrapCls} style={wrapStyle}>
      <svg ref={svgRef} className="atlas-svg" aria-label="World map">
        <defs dangerouslySetInnerHTML={{ __html: defs }} />
        <g ref={camRef}>
          {[-W, 0, W].map((dx) => (
            <g key={dx} transform={`translate(${dx} 0)`}>
              {statics.grat}
              {statics.water}
              {hl.water}
              {statics.alt}
              {statics.land}
              {hl.land}
              {statics.lines}
              {hl.lines}
              {statics.labels}
              {hl.ovl}
              {pins && <PinLayer pins={pins} state={pinState ?? NO_PIN_STATE} />}
            </g>
          ))}
        </g>
      </svg>
    </div>
  );
}
