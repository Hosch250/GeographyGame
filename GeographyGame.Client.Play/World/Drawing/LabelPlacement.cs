namespace GeographyGame.Client.World.Drawing;

/// <summary>A place's name on the map: where it belongs, its place's width, and how soon it picks its spot.</summary>
public sealed record MapLabel(double X, double Y, double Width, double Priority, int Letters);

/// <summary>Decides which place names fit on the map at a zoom, and where. Sizes are in screen pixels.</summary>
public static class LabelPlacement {
  private const double Height = 14;
  private const double LetterWidth = 6.6;

  /// <summary>The spots a name tries, as shares of its width and height: its own, then left, right, above and below.</summary>
  private static readonly (double x, double y)[] Spots = [(0, 0), (-0.5, 0), (0.5, 0), (0, -1), (0, 1)];

  /// <summary>
  /// Where each name goes on the map, or null while it's hidden. Names show once their place is wide enough on screen.
  /// Bigger places (by main landmass) go first and keep their spot; a smaller name that would overlap one moves to the
  /// first free spot beside its own, or waits for a closer zoom.
  /// </summary>
  public static Pt?[] Place(IReadOnlyList<MapLabel> labels, double zoom) {
    var spots = new Pt?[labels.Count];
    List<Spot> taken = [];
    var fits = Enumerable.Range(0, labels.Count).Where(i => labels[i].Width * zoom > labels[i].Letters * LetterWidth + 10);
    foreach (var i in fits.OrderByDescending(i => labels[i].Priority)) {
      if (FreeSpot(labels[i], zoom, taken) is not { } spot) continue;
      taken.Add(spot);
      spots[i] = (spot.X / zoom, spot.Y / zoom);
    }
    return spots;
  }

  private static Spot? FreeSpot(MapLabel label, double zoom, List<Spot> taken) {
    var width = label.Letters * LetterWidth + 6;
    foreach (var (x, y) in Spots) {
      var spot = new Spot(label.X * zoom + x * width, label.Y * zoom + y * Height, width / 2);
      if (taken.All(other => !spot.Overlaps(other))) return spot;
    }
    return null;
  }

  /// <summary>A name's middle and half its width, from the map's origin.</summary>
  private sealed record Spot(double X, double Y, double HalfWidth) {
    public bool Overlaps(Spot other) => Math.Abs(X - other.X) < HalfWidth + other.HalfWidth && Math.Abs(Y - other.Y) < Height;
  }
}
