namespace GeographyGame.Client.World;

/// <summary>How the map fills places.</summary>
public enum FillMode { Land, Altitude, Region, Temperature, Rain, Zone, Holiday }

/// <summary>`Slug` is the mode's name in the browser's saved settings.</summary>
public sealed record FillModeOption(FillMode Mode, string Slug, string Label, string Title);

public static class FillModes {
  /// <summary>The ways the map can fill places, as the atlas's Layers menu and the game's Map menu list them.</summary>
  public static readonly IReadOnlyList<FillModeOption> All = [
    new(FillMode.Land, "land", "Landscape", "Fill by landscape theme"),
    new(FillMode.Altitude, "alt", "Altitude", "Height of the land, shaded by its slopes"),
    new(FillMode.Region, "region", "Tile colours", "Fill by deck subregion, as on the tiles"),
    new(FillMode.Temperature, "temp", "Temperature", "Average temperature in a month you pick"),
    new(FillMode.Rain, "rain", "Rainfall", "Average rain in a month you pick"),
    new(FillMode.Zone, "zone", "Climate zones", "Climate zone from the monthly temperature and rain"),
    new(FillMode.Holiday, "holiday", "Holidays", "Each place's biggest festivals and its national day, in a month you pick"),
  ];

  public static FillModeOption Of(FillMode mode) => All.First(option => option.Mode == mode);

  /// <summary>The mode a saved setting names, or null if there's none by that name.</summary>
  public static FillMode? Parse(string? slug) => All.FirstOrDefault(option => option.Slug == slug)?.Mode;
}
