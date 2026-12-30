namespace GeographyGame.Client.World.Explorer;

public sealed record MonthPlayer(int Month, Action<int> SetMonth, bool Playing, Action<bool> SetPlaying);

public static class MonthPlayerHook {
  private const double StepMs = 1100;

  /// <summary>The month the monthly modes show, starting at this one; while playing, it steps through the year.</summary>
  public static MonthPlayer UseMonthPlayer(bool monthly) {
    var (month, setMonth) = UseState(() => DateTime.Now.Month - 1);
    var (playing, setPlaying) = UseState(false);
    UseEffect(() => playing && monthly ? Window.SetInterval(() => setMonth.Update(m => (m + 1) % 12), StepMs) : null, [playing, monthly]);
    return new(month, setMonth.Invoke, playing, setPlaying.Invoke);
  }
}
