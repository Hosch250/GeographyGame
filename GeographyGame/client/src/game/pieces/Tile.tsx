import type { CSSProperties, KeyboardEvent, ReactNode } from "react";
import type { Tile as TileType } from "../../api/types";
import { InfoButton } from "../../details/InfoButton";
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

const Compass = () => (
  <svg viewBox="0 0 40 40" aria-hidden="true">
    <circle cx="20" cy="20" r="17" fill="none" stroke="currentColor" strokeWidth="1.5" opacity=".6" />
    <path d="M20 4l4 16-4 16-4-16z" fill="#ffb547" />
    <path d="M4 20l16-4 16 4-16 4z" fill="currentColor" opacity=".55" />
    <circle cx="20" cy="20" r="2.5" fill="#14233a" />
  </svg>
);

/** Longer names get smaller type so they fit in two or three lines. */
const nameSize = (name: string) => (name.length > 20 ? 0.72 : name.length > 14 ? 0.84 : name.length > 9 ? 0.98 : 1.12);

/** Face-up tiles at least this wide get an ⓘ details button; smaller ones open their details with a long press. */
const INFO_MIN_WIDTH = 60;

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
  const counts = states.includes("goal");
  const myGoal = game.me?.goal;
  const [, openPlace] = usePlaceParam();

  const info = tile && kind === "face" ? gamePlaceInfo(game, tile) : undefined;
  const openDetails = info && tile ? () => openPlace(tile.iso) : null;
  const place = destination && tile ? placeOf(destination, tile.iso) : undefined;
  const longPress = useLongPress(openDetails);
  const hasInfo = !!openDetails && width >= INFO_MIN_WIDTH;
  const size = width < 60 ? "sm xs" : width < 84 ? "sm" : "";
  const classes = [
    "tile",
    kind === "face" ? size : kind,
    info?.transport ? "link" : "",
    ...states.filter((s): s is TileState => !!s).map((s) => STATE_CLASS[s]),
    highlighted || goalLit ? "hl" : "",
    goalLit ? "goal-hl" : "",
    hasInfo ? "has-info" : "",
    tall ? "tall" : "",
    place ? (place.fullDay ? "full-day" : "half-day") : "",
  ].join(" ");

  const style = {
    "--w": `${width}px`,
    "--band": info?.subregion.color,
    "--name": info ? `${nameSize(info.name)}em` : undefined,
    "--fam": goalLit ? (goalHover.color ?? undefined) : myGoal ? FAMILY_COLOR[myGoal.family] : undefined,
  } as CSSProperties;

  let content: ReactNode;
  if (kind === "back") {
    content = (
      <div className="back-art">
        <Compass />
      </div>
    );
  } else if (kind === "empty" || !tile || !info) {
    content = <span>{label ?? "Empty"}</span>;
  } else {
    content = (
      <>
        <div className="t-band">
          <span>{info.subregion.name}</span>
          {/* a stop's place in the route is plain from where it sits: the band only marks a full or half day */}
          {place && <b title={place.fullDay ? "Full day" : "Half day"}>{place.fullDay ? "1" : "½"}</b>}
        </div>
        <div className="t-map">
          <Locator tile={tile} />
        </div>
        <div className="t-name">{info.name}</div>
        <div className="t-foot">{game.route ? `Links ${info.borders} ${info.borders === 1 ? "place" : "places"}` : info.transport ? `Links ${info.borders} ${info.borders === 1 ? "country" : "countries"}` : `${info.borders} ${info.borders === 1 ? "border" : "borders"}`}</div>
        {hasInfo && openDetails && <InfoButton name={info.name} onOpen={openDetails} />}
        {counts && <i className="gdot" title="Counts toward your goal" aria-label="counts toward your goal" />}
      </>
    );
  }

  const tooltip = title ?? (info ? `${info.name}${info.subregion.name ? ` · ${info.subregion.name}` : ""}` : undefined);

  if (onClick && hasInfo) {
    // A button can't hold the ⓘ button, so a playable tile with one acts as a button instead.
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target === e.currentTarget && (e.key === "Enter" || e.key === " ")) {
        e.preventDefault();
        onClick();
      }
    };
    return (
      <div
        role="button"
        tabIndex={0}
        className={classes}
        style={style}
        title={tooltip}
        onClick={onClick}
        onKeyDown={onKeyDown}
        {...hoverProps}
        {...longPress}
      >
        {content}
      </div>
    );
  }

  if (onClick) {
    return (
      <button type="button" className={classes} style={style} title={tooltip} onClick={onClick} {...hoverProps} {...longPress}>
        {content}
      </button>
    );
  }

  return (
    <div className={classes} style={style} title={tooltip} {...hoverProps} {...longPress}>
      {content}
    </div>
  );
}
