import type { CSSProperties, HTMLAttributes, ReactNode } from "react";
import type { Tile as TileType } from "../../api/types";
import { InfoButton } from "../../details/InfoButton";
import { textSafe } from "../../ui/contrast";
import { useLongPress } from "../../details/useLongPress";
import { usePlaceParam } from "../../details/usePlaceParam";
import { placeOf } from "../destination";
import { gamePlaceInfo } from "../geo/geo";
import { Locator } from "../geo/Locator";
import { useGame } from "../hooks/GameSessionContext";
import { useHoverIso } from "../hooks/useHoverIso";
import { FAMILY_COLOR, useGoalHover } from "../goals/goals";

/** `moved`: a replay rings the tile the move just placed. `goal`: the tile counts toward your goal (a dot in its corner). */
export type TileState = "can" | "target" | "inHand" | "stacked" | "borders" | "peek" | "misfit" | "locked" | "moved" | "goal";

const STATE_CLASS: Record<TileState, string> = {
  can: "can",
  target: "target",
  inHand: "in-hand",
  stacked: "stacked",
  borders: "borders",
  peek: "peek",
  misfit: "misfit",
  locked: "locked",
  moved: "moved",
  goal: "goal",
};

type Props = {
  tile?: TileType | null;
  width: number;
  variant?: "face" | "back" | "empty";
  states?: (TileState | false | null | undefined)[];
  /** Text inside an empty slot. */
  label?: ReactNode;
  /** A full day on the destination board: as tall as a morning and an afternoon together. */
  tall?: boolean;
  title?: string;
  onClick?(): void;
};

type PlaceInfo = ReturnType<typeof gamePlaceInfo>;
type DayPlace = ReturnType<typeof placeOf>;

const Compass = () => (
  <svg viewBox="0 0 40 40" aria-hidden="true">
    <circle cx="20" cy="20" r="17" fill="none" stroke="currentColor" strokeWidth="1.5" opacity=".6" />
    <path d="M20 4l4 16-4 16-4-16z" fill="#ffb547" />
    <path d="M4 20l16-4 16 4-16 4z" fill="currentColor" opacity=".55" />
    <circle cx="20" cy="20" r="2.5" fill="#14233a" />
  </svg>
);

/** Longer names get smaller type so they fit in two or three lines. */
/**
 * A name with soft hyphens inside its long words, so a word too wide for a small tile breaks with a hyphen
 * ("Turkmen-istan") even where the browser has no hyphenation dictionary (Chrome on Windows). They stay invisible
 * unless a word breaks there, and never leave fewer than four letters on either side.
 */
const breakable = (name: string) => name.replace(/\p{L}{9,}/gu, (w) => w.slice(0, 4) + [...w.slice(4, -4)].map((c) => c + "\u00AD").join("") + w.slice(-4));

const nameSize = (name: string) => (name.length > 20 ? 0.72 : name.length > 14 ? 0.84 : name.length > 9 ? 0.98 : 1.12);

/** Face-up tiles at least this wide get an ⓘ details button; smaller ones open their details with a long press. */
const INFO_MIN_WIDTH = 60;

/** Size classes for a face-up tile of this width. */
const sizeClass = (width: number) => (width < 60 ? "sm xs" : width < 84 ? "sm" : "");

/**
 * The single tile renderer: a face-up place, the deck's back, or an empty slot. Size classes follow `width`.
 * A face leads with where the place is (a locator map) and its full name; there is no ISO code.
 */
export function Tile({ tile, width, variant, states = [], label, title, tall, onClick }: Props) {
  const game = useGame();
  const { destination } = game;
  const kind = variant ?? (tile ? "face" : "empty");
  const { highlighted, hoverProps } = useHoverIso(kind === "face" ? tile?.iso : null);
  // a hovered goal card lights up the tiles that count toward it
  const goalHover = useGoalHover();
  const goalLit = kind === "face" && !!tile && goalHover.isos.includes(tile.iso);
  const myGoal = game.me?.goal;
  const [, openPlace] = usePlaceParam();

  const info = tile && kind === "face" ? gamePlaceInfo(game, tile) : undefined;
  const openDetails = info && tile ? () => openPlace(tile.iso) : null;
  const place = destination && tile ? placeOf(destination, tile.iso) : undefined;
  const longPress = useLongPress(openDetails);
  const hasInfo = !!openDetails && width >= INFO_MIN_WIDTH;

  const classes = tileClasses({ kind, width, info, states, lit: highlighted || goalLit, goalLit, hasInfo, tall, place });
  const style = tileStyle(width, info, goalLit ? (goalHover.color ?? undefined) : myGoal ? FAMILY_COLOR[myGoal.family] : undefined);

  const content =
    kind === "back" ? (
      <div className="back-art">
        <Compass />
      </div>
    ) : kind === "empty" || !tile || !info ? (
      <span>{label ?? "Empty"}</span>
    ) : (
      <TileFace tile={tile} info={info} place={place} linksCount={!!game.route || !!info.transport} counts={states.includes("goal")} />
    );

  const tooltip = title ?? (info ? `${info.name}${info.subregion.name ? ` · ${info.subregion.name}` : ""}` : undefined);

  return (
    <TileFrame
      className={classes}
      style={style}
      title={tooltip}
      onClick={onClick}
      infoButton={hasInfo && info ? <InfoButton name={info.name} onOpen={openDetails!} /> : null}
      boxProps={{ ...hoverProps, ...longPress }}
    >
      {content}
    </TileFrame>
  );
}

type ClassArgs = {
  kind: "face" | "back" | "empty";
  width: number;
  info: PlaceInfo | undefined;
  states: (TileState | false | null | undefined)[];
  /** Hovered, or counting toward a hovered goal card. */
  lit: boolean;
  goalLit: boolean;
  hasInfo: boolean;
  tall: boolean | undefined;
  place: DayPlace | undefined;
};

/** The tile's CSS classes: kind or size, states, highlights and the day it fills. */
function tileClasses({ kind, width, info, states, lit, goalLit, hasInfo, tall, place }: ClassArgs) {
  const day = place ? (place.fullDay ? "full-day" : "half-day") : "";
  return [
    "tile",
    kind === "face" ? sizeClass(width) : kind,
    info?.transport && "link",
    ...states.filter((s): s is TileState => !!s).map((s) => STATE_CLASS[s]),
    lit && "hl",
    goalLit && "goal-hl",
    hasInfo && "has-info",
    tall && "tall",
    day,
  ]
    .map((c) => c || "")
    .join(" ");
}

/** The tile's CSS variables: width, band colour, name size, and the goal family colour. */
function tileStyle(width: number, info: PlaceInfo | undefined, family: string | undefined) {
  return {
    "--w": `${width}px`,
    // the band carries white text: a light region or stage colour is darkened until it reads
    "--band": textSafe(info?.subregion.color),
    "--name": info ? `${nameSize(info.name)}em` : undefined,
    "--fam": family,
  } as CSSProperties;
}

type FaceProps = {
  tile: TileType;
  info: PlaceInfo;
  place: DayPlace | undefined;
  /** Route games and transport tiles count links, not borders. */
  linksCount: boolean;
  /** The tile counts toward your goal. */
  counts: boolean;
};

/** A face-up tile's insides: region band, locator map, name and border count. */
function TileFace({ tile, info, place, linksCount, counts }: FaceProps) {
  const plural = info.borders === 1 ? "" : "s";
  return (
    <>
      <div className="t-band">
        <span>{info.subregion.name}</span>
        {/* a stop's place in the route is plain from where it sits: the band only marks a full or half day */}
        {place && <b title={place.fullDay ? "Full day" : "Half day"}>{place.fullDay ? "1" : "½"}</b>}
      </div>
      <div className="t-map">
        <Locator tile={tile} />
      </div>
      <div className="t-name">{breakable(info.name)}</div>
      <div className="t-foot">{linksCount ? `Links ${info.borders} place${plural}` : `${info.borders} border${plural}`}</div>
      {counts && <i className="gdot" title="Counts toward your goal" aria-label="counts toward your goal" />}
    </>
  );
}

type FrameProps = {
  className: string;
  style: CSSProperties;
  title: string | undefined;
  onClick: (() => void) | undefined;
  infoButton: ReactNode;
  /** Hover and long-press handlers for the outer box. */
  boxProps: HTMLAttributes<HTMLElement>;
  children: ReactNode;
};

/** The tile's outer box: a button when it can be played, a plain box otherwise. */
function TileFrame({ className, style, title, onClick, infoButton, boxProps, children }: FrameProps) {
  if (onClick && infoButton) {
    // A button can't hold the ⓘ button, so a playable tile with one is a plain box: a button the size of the tile plays
    // it, and the ⓘ sits beside that button, above it.
    return (
      <div className={className} style={style} title={title} {...boxProps}>
        {children}
        <button type="button" className="tile-hit" aria-label={title} onClick={onClick} />
        {infoButton}
      </div>
    );
  }
  if (onClick) {
    return (
      <button type="button" className={className} style={style} title={title} onClick={onClick} {...boxProps}>
        {children}
      </button>
    );
  }
  return (
    <div className={className} style={style} title={title} {...boxProps}>
      {children}
      {infoButton}
    </div>
  );
}
