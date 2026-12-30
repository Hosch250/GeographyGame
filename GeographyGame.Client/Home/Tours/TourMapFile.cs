namespace GeographyGame.Client.Home.Tours;

/// <summary>What the tour's map shows: the outlines, where it looks, and which decks get a pin.</summary>
public static class TourMapFile {
  private static Task<IReadOnlyDictionary<string, string>>? world;

  /// <summary>West, south, east and north of the world and each continent.</summary>
  private static readonly Dictionary<string, (int West, int South, int East, int North)> Boxes = new() {
    ["world"] = (-180, -57, 180, 80),
    ["na"] = (-170, 5, -50, 72),
    ["sa"] = (-95, -57, -30, 15),
    ["af"] = (-22, -38, 56, 38),
    ["eu"] = (-27, 33, 45, 72),
    ["as"] = (24, -12, 150, 56),
    ["oc"] = (108, -50, 182, 2),
  };

  /// <summary>The continents' outlines by id, and "other". Loaded once.</summary>
  public static Task<IReadOnlyDictionary<string, string>> Load() => world ??= Http.GetFile<IReadOnlyDictionary<string, string>>("/grand-tour/world.json");

  /// <summary>The part of the map to show, for the svg's viewBox.</summary>
  public static (double X, double Y, double Width, double Height) ViewOf(string focus) {
    var box = Boxes.TryGetValue(focus, out var found) ? found : Boxes["world"];
    var (x0, y0) = MapMath.ProjLL((box.West, box.North));
    var (x1, y1) = MapMath.ProjLL((box.East, box.South));
    return (x0, y0, x1 - x0, y1 - y0);
  }

  /// <summary>Cities get a pin, and countries with no city deck under them.</summary>
  public static IReadOnlyList<TourNode> PinDecks(Tour tour) =>
    tour.Decks.Where(d => d.At is not null && (d.Kind == TourDeckKind.City || (d.Kind == TourDeckKind.Country && tour.ChildrenOf(d.Id).Count == 0))).ToList();
}
