namespace GeographyGame.Client.Replays;

/// <summary>The move a replay shows (`At`), and how to move it. `Go` stays within the game.</summary>
public sealed record ReplayPlayback(int At, int Last, Action<int> Go, bool Running, Action TogglePlay, int Speed, Action<int> SetSpeed);

public static class ReplayPlaybackHook {
  public static readonly IReadOnlyList<int> Speeds = [1, 2, 4];
  private const double StepMs = 700;

  /// <summary>
  /// The keyboard steps by move (arrows), by turn (Shift+arrows), to either end (Home, End) or plays (Space).
  /// </summary>
  public static ReplayPlayback UseReplayPlayback(IReadOnlyList<ReplayFrame> frames, int start) {
    var last = frames.Count - 1;
    var (at, setAt) = UseState(start);
    var (playing, setPlaying) = UseState(false);
    var (speed, setSpeed) = UseState(1);

    var go = UseCallback((int frame) => setAt(Math.Clamp(frame, 0, last)), [last]);
    // playback stops by itself on the winning move; playing from there starts again from the deal
    var running = playing && at < last;
    var togglePlay = UseCallback(() => {
      if (!running && at >= last) setAt(0);
      setPlaying(!running);
    }, [running, at, last]);

    UseEffect(() => running ? Window.SetTimeout(() => setAt.Update(i => i + 1), StepMs / speed) : null, [running, at, speed]);

    var onKey = UseEffectEvent((KeyboardEvent e) => {
      if (KeyAction(e, frames, at, go, togglePlay) is not { } act) return;
      e.PreventDefault();
      act();
    });
    UseEffect(() => Window.Listen("keydown", (KeyboardEvent e) => onKey(e)), Deps.Once);

    return new(at, last, go, running, togglePlay, speed, setSpeed.Invoke);
  }

  /// <summary>What a key does, or null when it isn't the replay's: also when the player is typing.</summary>
  private static Action? KeyAction(KeyboardEvent e, IReadOnlyList<ReplayFrame> frames, int at, Action<int> go, Action togglePlay) {
    var target = e.Target?.As<DomElement>();
    if (target?.Closest("input, textarea, select") is not null) return null;
    return e.Key switch {
      "ArrowRight" => () => go(e.ShiftKey ? ReplayModel.TurnStep(frames, at, 1) : at + 1),
      "ArrowLeft" => () => go(e.ShiftKey ? ReplayModel.TurnStep(frames, at, -1) : at - 1),
      "Home" => () => go(0),
      "End" => () => go(frames.Count - 1),
      " " when target?.Closest("button, a") is null => togglePlay,
      _ => null,
    };
  }
}
