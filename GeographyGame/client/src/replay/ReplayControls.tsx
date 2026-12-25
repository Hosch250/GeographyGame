import type { CSSProperties } from "react";
import type { Replay } from "../api/replay";
import { playerColor } from "../game/players/colors";
import { turnStep, type Mark, type View } from "./model";
import { Timeline } from "./Timeline";
import { SPEEDS, type useReplayPlayback } from "./useReplayPlayback";

type Playback = ReturnType<typeof useReplayPlayback>;

type Props = {
  replay: Replay;
  links: number[][];
  marks: Mark[];
  view: View;
  playback: Playback;
  /** A phone: the buttons and speed float in their own bar (ReplayPlayBar), so the footer holds only the timeline. */
  chartOnly?: boolean;
};

/** The buttons' icons, drawn on a 16-unit square: glyphs like ⏩ come out as coloured emoji on some systems. */
const ICON = {
  start: "M2 3h2v10H2zM14 3 5 8l9 5z",
  prevTurn: "M8 3 1 8l7 5zM15 3 8 8l7 5z",
  prev: "M12 3 4 8l8 5z",
  play: "M5 3l8 5-8 5z",
  pause: "M4 3h3v10H4zM9 3h3v10H9z",
  next: "M4 3l8 5-8 5z",
  nextTurn: "M1 3l7 5-7 5zM8 3l7 5-7 5z",
  end: "M2 3l9 5-9 5zM12 3h2v10h-2z",
};

function Icon({ d, size = 14 }: { d: string; size?: number }) {
  return (
    <svg viewBox="0 0 16 16" width={size} height={size} aria-hidden="true">
      <path d={d} fill="currentColor" />
    </svg>
  );
}

/** Step and play buttons. */
function PlayButtons({ replay, playback }: { replay: Replay; playback: Playback }) {
  const { at, last, go, running, togglePlay } = playback;
  const frames = replay.frames;
  const steps: { icon: string; title: string; label: string; to: number }[] = [
    { icon: ICON.start, title: "Start (Home)", label: "Start", to: 0 },
    { icon: ICON.prevTurn, title: "Previous turn (Shift+←)", label: "Previous turn", to: turnStep(frames, at, -1) },
    { icon: ICON.prev, title: "Previous move (←)", label: "Previous move", to: at - 1 },
  ];
  const ahead: typeof steps = [
    { icon: ICON.next, title: "Next move (→)", label: "Next move", to: at + 1 },
    { icon: ICON.nextTurn, title: "Next turn (Shift+→)", label: "Next turn", to: turnStep(frames, at, 1) },
    { icon: ICON.end, title: "The winning move (End)", label: "The winning move", to: last },
  ];
  const stepButton = (s: (typeof steps)[number]) => (
    <button key={s.label} type="button" className="rpl-ctl" title={s.title} aria-label={s.label} onClick={() => go(s.to)}>
      <Icon d={s.icon} />
    </button>
  );

  return (
    <div className="rpl-ctls">
      {steps.map(stepButton)}
      <button type="button" className="rpl-ctl play" title="Play or pause (Space)" aria-label={running ? "Pause" : "Play"} onClick={togglePlay}>
        <Icon d={running ? ICON.pause : ICON.play} size={18} />
      </button>
      {ahead.map(stepButton)}
    </div>
  );
}

/** The playback speed. */
function SpeedPicker({ playback }: { playback: Playback }) {
  const { speed, setSpeed } = playback;
  return (
    <div className="seg" role="group" aria-label="Speed">
      {SPEEDS.map((s) => (
        <button key={s} type="button" className={speed === s ? "on" : ""} aria-pressed={speed === s} onClick={() => setSpeed(s)}>
          {s}×
        </button>
      ))}
    </div>
  );
}

/** A phone's play bar: the step and play buttons and the speed, floating at the bottom of the screen as the page scrolls. */
export function ReplayPlayBar({ replay, playback }: { replay: Replay; playback: Playback }) {
  return (
    <section className="glass rpl-playbar" aria-label="Playback">
      <PlayButtons replay={replay} playback={playback} />
      <SpeedPicker playback={playback} />
    </section>
  );
}

/** The replay's footer: step and play buttons over the playback speed, and the timeline to scrub; on a phone, only the timeline. */
export function ReplayControls({ replay, links, marks, view, playback, chartOnly }: Props) {
  const { at, go } = playback;
  const frames = replay.frames;
  const frame = frames[at];
  const unit = replay.destination || replay.route ? "Links" : "Borders";
  return (
    <footer className={`glass rpl-foot${chartOnly ? " chart-only" : ""}`}>
      {!chartOnly && (
        <div className="rpl-play">
          <PlayButtons replay={replay} playback={playback} />
          <SpeedPicker playback={playback} />
        </div>
      )}
      <div className="rpl-scrub-wrap">
        <Timeline replay={replay} links={links} marks={marks} at={at} view={view} onGo={go} />
        <div className="rpl-scrub-foot">
          <span>
            {frame.turn === 0 ? "Dealing" : `Turn ${frame.turn} of ${replay.turns}`} · move {at + 1} of {frames.length}
          </span>
          <span className="rpl-legend">
            {replay.players.map((p, seat) => (
              <span key={seat} style={{ "--pc": playerColor(seat) } as CSSProperties}>
                <i />
                {p.name}
              </span>
            ))}
          </span>
        </div>
        <small className="rpl-chart-note">{unit} in each route, move by move</small>
      </div>
    </footer>
  );
}
