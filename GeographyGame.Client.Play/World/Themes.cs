namespace GeographyGame.Client.World;

public enum ThemeSource { Landscape, Exports }

/// <summary>A landscape or an export that fills a place.</summary>
public sealed record Theme(string Name, string Base, string Ink, ThemeSource Source);

/// <summary>What a transport tile runs on, in the order the lists have them.</summary>
public enum LinkKind { Water, River, Road, Rail, Ship, Air }

public static class Themes {
  public static readonly IReadOnlyDictionary<string, Theme> All = new Dictionary<string, Theme> {
    ["ice"] = new("Ice and glaciers", "#dfe9f2", "#9fb9d1", ThemeSource.Landscape),
    ["boreal"] = new("Boreal forest", "#4f7d63", "#2b5440", ThemeSource.Landscape),
    ["temperate"] = new("Fields and woods", "#86a86b", "#5a7f45", ThemeSource.Landscape),
    ["mountain"] = new("Mountains", "#9d917f", "#f2efe9", ThemeSource.Landscape),
    ["desert"] = new("Desert", "#e0c287", "#b8914e", ThemeSource.Landscape),
    ["steppe"] = new("Steppe", "#c8bf82", "#988c4c", ThemeSource.Landscape),
    ["savanna"] = new("Savanna", "#d3a35c", "#8f6428", ThemeSource.Landscape),
    ["rainforest"] = new("Rainforest", "#2f8a5c", "#16583a", ThemeSource.Landscape),
    ["med"] = new("Mediterranean", "#c79469", "#8a5d3a", ThemeSource.Landscape),
    ["paddy"] = new("Rice terraces", "#9cc46b", "#5f8f35", ThemeSource.Landscape),
    ["islands"] = new("Islands and reefs", "#7fcfb4", "#2f8f86", ThemeSource.Landscape),
    ["oil"] = new("Oil and gas", "#b9a27a", "#3d3428", ThemeSource.Exports),
    ["plantation"] = new("Plantations", "#6f9a4a", "#2c5320", ThemeSource.Exports),
    ["mines"] = new("Mines", "#a8846a", "#4a3426", ThemeSource.Exports),
    ["harbour"] = new("Fishing harbours", "#5b93b0", "#e8f2f7", ThemeSource.Exports),
    ["vineyard"] = new("Vineyards", "#9a7a9e", "#4d2f52", ThemeSource.Exports),
  };

  public static Theme ThemeOf(string k) => All.GetValueOrDefault(k) ?? All["temperate"];

  /// <summary>The motif drawn on a 16×16 cell, in `ink`.</summary>
  public static string PatternBody(string t, string ink) {
    var s = $"stroke=\"{ink}\" fill=\"none\" stroke-width=\"1.3\" stroke-linecap=\"round\"";
    switch (t) {
      case "ice": return $"<path d=\"M2 5h6M10 13h5M1 14h3M11 4l3 2\" {s}/>";
      case "boreal": return $"<path d=\"M4.5 1.5l3 5.5h-6zM12.5 9.5l3 5.5h-6z\" fill=\"{ink}\"/>";
      case "temperate": return $"<circle cx=\"4\" cy=\"4\" r=\"2\" fill=\"{ink}\"/><circle cx=\"12\" cy=\"12\" r=\"2\" fill=\"{ink}\"/><path d=\"M9 4h6M1 12h6\" {s} opacity=\".6\"/>";
      case "mountain": return $"<path d=\"M1 8l3.5-5 3.5 5M9 16l3.5-5 3.5 5\" {s} opacity=\".85\"/>";
      case "desert": return $"<path d=\"M0 6q4-4 8 0t8 0M0 14q4-4 8 0t8 0\" {s}/>";
      case "steppe": return $"<path d=\"M3 6v-3M5 6v-4M7 6v-3M11 14v-3M13 14v-4M15 14v-3\" {s}/>";
      case "savanna": return $"<path d=\"M4.5 8.5v-3\" {s}/><ellipse cx=\"4.5\" cy=\"5\" rx=\"3.4\" ry=\"1.2\" fill=\"{ink}\"/><circle cx=\"12\" cy=\"13\" r=\"1\" fill=\"{ink}\"/>";
      case "rainforest": return $"<ellipse cx=\"4\" cy=\"4\" rx=\"3\" ry=\"1.6\" transform=\"rotate(-35 4 4)\" fill=\"{ink}\"/><ellipse cx=\"12\" cy=\"7\" rx=\"3\" ry=\"1.6\" transform=\"rotate(30 12 7)\" fill=\"{ink}\"/><ellipse cx=\"6\" cy=\"12.5\" rx=\"3\" ry=\"1.6\" transform=\"rotate(20 6 12.5)\" fill=\"{ink}\"/>";
      case "med": return $"<path d=\"M0 6.5h16M0 14.5h16\" {s} opacity=\".55\"/><circle cx=\"4\" cy=\"4.5\" r=\"1.5\" fill=\"{ink}\"/><circle cx=\"12\" cy=\"12.5\" r=\"1.5\" fill=\"{ink}\"/>";
      case "paddy": return $"<path d=\"M0 4q4 2 8 0t8 0M0 9.5q4 2 8 0t8 0M0 15q4 2 8 0t8 0\" {s}/>";
      case "islands": return $"<path d=\"M1 6q2-2 4 0t4 0M8 13q2-2 4 0t4 0\" {s}/>";
      case "oil": return $"<path d=\"M2 8l2.5-6.5L7 8M3 5.5h3\" {s}/><path d=\"M12 9.5q-2 3 0 4.5q2-1.5 0-4.5z\" fill=\"{ink}\"/>";
      case "plantation": return $"<circle cx=\"3\" cy=\"4\" r=\"1.7\" fill=\"{ink}\"/><circle cx=\"8\" cy=\"4\" r=\"1.7\" fill=\"{ink}\"/><circle cx=\"13\" cy=\"4\" r=\"1.7\" fill=\"{ink}\"/><path d=\"M0 9h16\" {s} opacity=\".45\"/><circle cx=\"5.5\" cy=\"13\" r=\"1.7\" fill=\"{ink}\"/><circle cx=\"10.5\" cy=\"13\" r=\"1.7\" fill=\"{ink}\"/>";
      case "mines": return $"<path d=\"M1 7h3V5h3V3h3M7 15h3v-2h3v-2h3\" {s}/><path d=\"M12.5 3l1.5 1.5-1.5 1.5-1.5-1.5z\" fill=\"{ink}\"/>";
      case "harbour": return $"<path d=\"M2 6h7l-1.5 2h-4z\" fill=\"{ink}\"/><path d=\"M5.5 6V1.5l2.5 4\" {s}/><path d=\"M7 14q2-2 4 0t4 0\" {s} opacity=\".7\"/>";
      case "vineyard": return $"<path d=\"M3 1v6M8 1v6M13 1v6M5.5 9v6M10.5 9v6\" {s} stroke-dasharray=\"1.2 1.8\"/>";
    }
    return "";
  }

  /// <summary>Pattern markup for a cell of `size`×`size`: one theme fills it; several alternate in staggered cells, on the first theme's base.</summary>
  public static string PatternMarkup(string id, IReadOnlyList<string> themes, string @base, Func<string, string> inkFor) {
    var n = Math.Max(1, Math.Min(themes.Count, 3));
    var size = 16 * n;
    var body = $"<rect width=\"{size}\" height=\"{size}\" fill=\"{@base}\"/>";
    for (int r = 0; r < n; r++) {
      for (int c = 0; c < n; c++) {
        var t = themes[(c + r) % n];
        body += $"<g transform=\"translate({c * 16} {r * 16})\">{PatternBody(t, inkFor(t))}</g>";
      }
    }
    return $"<pattern id=\"{id}\" class=\"pat\" patternUnits=\"userSpaceOnUse\" width=\"{size}\" height=\"{size}\">{body}</pattern>";
  }

  public static LinkKind LinkKindOf(string n) => Regex.IsMatch(n, @"River") ? LinkKind.River
    : Regex.IsMatch(n, @"Rail|Express|Trans-Siberian") ? LinkKind.Rail
    : Regex.IsMatch(n, @"Highway|Road") ? LinkKind.Road
    : Regex.IsMatch(n, @"Flight|Hopper|Hub") ? LinkKind.Air
    : Regex.IsMatch(n, @"Cruise") ? LinkKind.Ship
    : LinkKind.Water;

  public static readonly IReadOnlyDictionary<LinkKind, string> LinkKindName = new Dictionary<LinkKind, string> { [LinkKind.Water] = "sea or ocean", [LinkKind.River] = "river", [LinkKind.Rail] = "railway", [LinkKind.Road] = "road", [LinkKind.Air] = "flights", [LinkKind.Ship] = "cruise" };

  public static readonly IReadOnlyDictionary<LinkKind, string> LinkIcon = new Dictionary<LinkKind, string> {
    [LinkKind.Water] = "<path d=\"M-5 -1q2.5-2.5 5 0t5 0M-5 3q2.5-2.5 5 0t5 0\" stroke=\"#7fb8ee\"/>",
    [LinkKind.River] = "<path d=\"M-5 -4q5 0 4 4t5 4\" stroke=\"#5fa8e8\"/>",
    [LinkKind.Rail] = "<path d=\"M-5 -4v8M5 -4v8M-5 -2h10M-5 2h10\" stroke=\"#c3ccd8\"/>",
    [LinkKind.Road] = "<path d=\"M-3 5l2-10M3 5l-2-10M0 -1v2\" stroke=\"#e0bd72\"/>",
    [LinkKind.Air] = "<path d=\"M-5 1l10-4-3 5-3 3z\" stroke=\"#dbe8f7\"/>",
    [LinkKind.Ship] = "<path d=\"M-5 1h10l-2 3h-6zM-2 1v-4h4v4\" stroke=\"#7fd3ea\"/>",
  };
}
