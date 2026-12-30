namespace GeographyGame.Client.World;

/// <summary>The bounding box of one ring of a place's outline.</summary>
public sealed record RingBox(double X0, double Y0, double X1, double Y1) {
  public double Area => (X1 - X0) * (Y1 - Y0);
}

/// <summary>
/// Map-unit geometry for the atlas: Miller projection, paths and arcs. Keep the projection in step with
/// tools/atlas-map/build-data.mjs.
/// </summary>
public static class MapMath {
  /// <summary>World width in map units (360°), as in outlines.json.</summary>
  public const int W = 2000;

  private static readonly double Top = MillerY(84);

  /// <summary>Longitude/latitude to map units (the outlines' origin is 180°W, 84°N).</summary>
  public static Pt ProjLL(Pt lonLat) => ((lonLat.Item1 + 180) / 360 * W, MillerY(lonLat.Item2) - Top);

  private static double MillerY(double lat) => -1.25 * Math.Log(Math.Tan(Math.PI / 4 + 0.4 * lat * Math.PI / 180)) * W / (2 * Math.PI);

  /// <summary>Moves each point by whole world widths so it sits nearest `x` (for things that cross the date line).</summary>
  public static IReadOnlyList<Pt> UnwrapAround(IReadOnlyList<Pt> points, double x) =>
    points.Select(p => (p.Item1 + Num.Round((x - p.Item1) / W) * W, p.Item2)).ToList();

  public static Pt Centroid(IReadOnlyList<Pt> points) => (points.Average(p => p.Item1), points.Average(p => p.Item2));

  public static Box BoxOf(IReadOnlyList<Pt> points, double pad = 0) =>
    (points.Min(p => p.Item1) - pad, points.Min(p => p.Item2) - pad, points.Max(p => p.Item1) + pad, points.Max(p => p.Item2) + pad);

  /// <summary>Catmull-Rom through the points, as cubic Béziers.</summary>
  public static string SmoothPath(IReadOnlyList<Pt> points, bool closed) {
    var n = points.Count;
    Pt At(int i) => closed ? points[(i + n) % n] : points[Math.Clamp(i, 0, n - 1)];
    var path = new StringBuilder($"M{F1(points[0].Item1)} {F1(points[0].Item2)}");
    for (var i = 0; i < (closed ? n : n - 1); i++) {
      var (p0, p1, p2, p3) = (At(i - 1), At(i), At(i + 1), At(i + 2));
      path.Append($"C{F1(p1.Item1 + (p2.Item1 - p0.Item1) / 6)} {F1(p1.Item2 + (p2.Item2 - p0.Item2) / 6)} ");
      path.Append($"{F1(p2.Item1 - (p3.Item1 - p1.Item1) / 6)} {F1(p2.Item2 - (p3.Item2 - p1.Item2) / 6)} {F1(p2.Item1)} {F1(p2.Item2)}");
    }
    return path.Append(closed ? "Z" : "").ToString();
  }

  /// <summary>A gentle curve between two points, taking the short way round the world.</summary>
  public static string ArcPath(Pt from, Pt to) {
    const double bend = 0.18;
    var (x1, y1) = from;
    var (x2, y2) = UnwrapAround([to], x1)[0];
    var (mx, my, dx, dy) = ((x1 + x2) / 2, (y1 + y2) / 2, x2 - x1, y2 - y1);
    return $"M{F1(x1)} {F1(y1)}Q{F1(mx - dy * bend)} {F1(my + dx * bend)} {F1(x2)} {F1(y2)}";
  }

  /// <summary>Bounding box of each ring of a relative-move path ("M x y l dx dy … z"), as written by the build script.</summary>
  public static IReadOnlyList<RingBox> RingBoxes(string path) =>
    path.Split('z', StringSplitOptions.RemoveEmptyEntries).Select(RingBoxOf).ToList();

  /// <summary>Scans the text by hand: there are a hundred thousand steps, and a regex takes seconds for them in WebAssembly.</summary>
  private static RingBox RingBoxOf(string ring) {
    double x = 0, y = 0, x0 = double.PositiveInfinity, y0 = x0, x1 = double.NegativeInfinity, y1 = x1;
    for (var at = ring.AsSpan().IndexOfAny('M', 'l'); at >= 0 && at < ring.Length;) {
      var isMove = ring[at++] == 'M';
      var (dx, dy) = (ReadNumber(ring, ref at), ReadNumber(ring, ref at));
      (x, y) = isMove ? (dx, dy) : (x + dx, y + dy);
      (x0, y0, x1, y1) = (Math.Min(x0, x), Math.Min(y0, y), Math.Max(x1, x), Math.Max(y1, y));
    }
    return new(x0, y0, x1, y1);
  }

  /// <summary>Reads a number with at most a few decimals, and what separates it from the one before.</summary>
  private static double ReadNumber(string text, ref int at) {
    while (at < text.Length && (text[at] is ' ' or ',')) at++;
    var isNegative = at < text.Length && text[at] == '-';
    if (isNegative) at++;
    long digits = 0, scale = 0;
    for (; at < text.Length && (char.IsAsciiDigit(text[at]) || text[at] == '.'); at++) {
      if (text[at] == '.') {
        scale = 1;
      } else {
        digits = digits * 10 + (text[at] - '0');
        scale *= 10;
      }
    }
    var value = scale > 1 ? digits / (double)scale : digits;
    return isNegative ? -value : value;
  }

  private static double F1(double value) => Num.Round(value * 10) / 10.0;
}
