namespace GeographyGame.Client.Play.Hooks;

/// <summary>
/// How the game map fills places (Landscape, Temperature…) and the month the monthly modes show. One setting for every
/// game and view: the mode is saved in the browser, the month starts at the current month on each visit.
/// </summary>
public sealed record MapModeState(FillMode Mode, int Month) {
  public void SetMode(FillMode mode) => MapModeHook.SetMode(mode);

  public void SetMonth(int month) => MapModeHook.SetMonth(month);
}

public static class MapModeHook {
  private const string Key = "geographygame.mapMode";

  private static readonly Store<MapModeState> Setting = new(new(LoadMode(), DateTime.Now.Month - 1));

  /// <summary>Tile colours follow a continent deck's subregions, so destination games don't offer them.</summary>
  public static IReadOnlyList<FillModeOption> ModesFor(bool destination) =>
    destination ? FillModes.All.Where(m => m.Mode != FillMode.Region).ToList() : FillModes.All;

  /// <summary>The mode the game map shows: a saved Tile colours falls back to Landscape in a destination game.</summary>
  public static FillMode ShownMode(FillMode mode, bool destination) => destination && mode == FillMode.Region ? FillMode.Land : mode;

  public static MapModeState UseMapMode() => UseSyncExternalStore(Setting.Subscribe, () => Setting.Value);

  internal static void SetMode(FillMode mode) {
    Setting.Set(Setting.Value with { Mode = mode });
    Saved.Set(Key, FillModes.Of(mode).Slug);
  }

  internal static void SetMonth(int month) => Setting.Set(Setting.Value with { Month = month });

  private static FillMode LoadMode() => FillModes.Parse(Saved.Get(Key)) ?? FillMode.Land;
}
