namespace GeographyGame.Client.World;

/// <summary>
/// The Altitude fill: the land coloured by height and shaded by its slopes, from wwwroot/atlas/altitude/, which
/// tools/atlas-map/build-altitude.mjs bakes in the atlas's projection (transparent over the sea), so it lies exactly
/// under the place outlines: a small overview of the world, and the full detail in tiles for a zoomed-in map, where only
/// a few are on screen. Places too small to show it, drawn as dots, take the colour of their typical height.
/// </summary>
public static class Altitude {
  public const string Folder = "/atlas/altitude/";
  public const string Overview = Folder + "lo.png";

  /// <summary>The zoom from which the map shows the detail tiles instead of the overview.</summary>
  public const double DetailZoom = 1;

  /// <summary>Height in metres to colour: keep in step with STOPS in tools/atlas-map/build-altitude.mjs.</summary>
  public static readonly IReadOnlyList<ColorStop> Stops = [
    (0, "#4f8a55"),
    (200, "#7fa860"),
    (500, "#b8b86e"),
    (1000, "#cfa765"),
    (1500, "#b9844f"),
    (2000, "#9a6a47"),
    (3000, "#7d5a4c"),
    (4000, "#8c7b72"),
    (5000, "#b9aea6"),
    (6000, "#ecebe8"),
  ];

  /// <summary>A place's typical height in metres (the median over its land), if the build knows it.</summary>
  public static int? PlaceHeight(string code) => AltitudePlaces.PlaceHeights.TryGetValue(code, out var height) ? height : null;

  public static string ColorOf(double metres) => ColorScales.At(Stops, metres);
}
