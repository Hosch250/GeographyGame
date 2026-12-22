import { useCallback, useEffect, useState } from "react";
import type { ReplayFrame } from "../api/replay";
import { turnStep } from "./model";

export const SPEEDS = [1, 2, 4] as const;
export type Speed = (typeof SPEEDS)[number];
const STEP_MS = 700;

/**
 * The move a replay shows and its playback: `go` jumps (clamped to the game), `togglePlay` plays or pauses, and the
 * keyboard steps by move (arrows), by turn (Shift+arrows), to either end (Home, End) or plays (Space).
 */
export function useReplayPlayback(frames: ReplayFrame[], start: number) {
  const last = frames.length - 1;
  const [at, setAt] = useState(start);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState<Speed>(1);

  const go = useCallback((i: number) => setAt(Math.max(0, Math.min(last, i))), [last]);
  // playback stops by itself on the winning move; playing from there starts again from the deal
  const running = playing && at < last;
  const togglePlay = useCallback(() => {
    if (running) {
      setPlaying(false);
      return;
    }
    if (at >= last) setAt(0);
    setPlaying(true);
  }, [running, at, last]);

  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(() => setAt((i) => i + 1), STEP_MS / speed);
    return () => clearTimeout(timer);
  }, [running, at, speed]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest("input, textarea, select")) return;
      if (e.key === "ArrowRight") go(e.shiftKey ? turnStep(frames, at, 1) : at + 1);
      else if (e.key === "ArrowLeft") go(e.shiftKey ? turnStep(frames, at, -1) : at - 1);
      else if (e.key === " " && !target?.closest("button, a")) togglePlay();
      else if (e.key === "Home") go(0);
      else if (e.key === "End") go(last);
      else return;
      e.preventDefault();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, togglePlay, frames, at, last]);

  return { at, last, go, running, togglePlay, speed, setSpeed };
}
