import type { CSSProperties } from "react";
import type { Replay } from "../api/replay";
import { playerColor } from "../game/players/colors";
import { turnStep, type Mark, type View } from "./model";
import { Timeline } from "./Timeline";
import { SPEEDS, type useReplayPlayback } from "./useReplayPlayback";

type Props = {
  replay: Replay;
  links: number[][];
  marks: Mark[];
  view: View;
  playback: ReturnType<typeof useReplayPlayback>;
};

/** The replay's footer: step and play buttons, the timeline to scrub, and the playback speed. */
export function ReplayControls({ replay, links, marks, view, playback }: Props) {
  const { at, last, go, running, togglePlay, speed, setSpeed } = playback;
  const frames = replay.frames;
  const frame = frames[at];
  const steps: { icon: string; title: string; label: string; to: number }[] = [
    { icon: "⏮", title: "Start (Home)", label: "Start", to: 0 },
    { icon: "⏪", title: "Previous turn (Shift+←)", label: "Previous turn", to: turnStep(frames, at, -1) },
    { icon: "◀", title: "Previous move (←)", label: "Previous move", to: at - 1 },
  ];
  const ahead: typeof steps = [
    { icon: "▶", title: "Next move (→)", label: "Next move", to: at + 1 },
    { icon: "⏩", title: "Next turn (Shift+→)", label: "Next turn", to: turnStep(frames, at, 1) },
    { icon: "⏭", title: "The winning move (End)", label: "The winning move", to: last },
  ];
  const stepButton = (s: (typeof steps)[number]) => (
    <button key={s.label} type="button" className="rpl-ctl" title={s.title} aria-label={s.label} onClick={() => go(s.to)}>
      {s.icon}
    </button>
  );

  return (
    <footer className="glass rpl-foot">
      <div className="rpl-ctls">
        {steps.map(stepButton)}
        <button type="button" className="rpl-ctl play" title="Play or pause (Space)" aria-label={running ? "Pause" : "Play"} onClick={togglePlay}>
          {running ? "⏸" : "▶"}
        </button>
        {ahead.map(stepButton)}
      </div>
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
      </div>
      <div className="rpl-speed">
        <div className="seg" role="group" aria-label="Speed">
          {SPEEDS.map((s) => (
            <button key={s} type="button" className={speed === s ? "on" : ""} aria-pressed={speed === s} onClick={() => setSpeed(s)}>
              {s}×
            </button>
          ))}
        </div>
        <small>{replay.destination || replay.route ? "Links" : "Borders"} in each route, move by move</small>
      </div>
    </footer>
  );
}
