namespace GeographyGame.Client.World.Drawing;

/// <summary>Whether a place is in the deck shown, only in others, or in no deck at all.</summary>
public enum DeckShare { Shown, Other, None }

/// <summary>
/// How a place is filled: greyed out (in no deck shown), a landscape pattern, or a flat colour for the climate modes. In the
/// holiday mode a place with more than one holiday in the month is striped in their colours.
/// </summary>
public sealed record Fill(DeckShare Share = DeckShare.Shown, string Pat = "", string Base = "", IReadOnlyList<string>? Themes = null, bool WhiteInk = false, IReadOnlyList<string>? Stripes = null) {
  public string ClassName => Share switch { DeckShare.Shown => "", DeckShare.Other => MapViewStyles.Off, _ => MapViewStyles.None };
}

public static class Fills {
  private const string NoFill = "#20314a";

  public static Fill FillFor(Atlas atlas, string code, MapLook look) {
    var place = atlas.Places.GetValueOrDefault(code);
    if (place?.Decks.FirstOrDefault(x => look.DeckId is null || x.D.Id == look.DeckId) is not { } inDeck) return new(look.DeckId is null ? DeckShare.None : DeckShare.Other);
    if (look.Mode == FillMode.Holiday) return HolidayFill(place, look.Month);
    if (ClimateFills.IsFlatMode(look.Mode)) return new(Base: FlatColor(place, look));
    var themes = place.Themes.Take(3).ToList();
    var byRegion = look.Mode == FillMode.Region;
    var background = byRegion ? inDeck.D.Subregions.GetValueOrDefault(inDeck.Sub)?.Color ?? "#8fa3bd" : Themes.ThemeOf(themes[0]).Base;
    return new(Pat: $"{string.Join("-", themes)}-{background[1..]}", Base: background, Themes: themes, WhiteInk: byRegion);
  }

  public static Style FillStyle(Fill fill, string uid) {
    var background = Text.Or(fill.Base, NoFill);
    return new() { ["--f"] = fill.Pat == "" ? background : $"url(#{uid}p-{fill.Pat})", ["--b"] = background };
  }

  /// <summary>
  /// The SVG patterns the fills use: one per theme mix and base colour in use (or holiday mix), plus the sea's waves,
  /// whose colours come from MapView.module.css so they follow the page's theme.
  /// </summary>
  public static string PatternDefs(Atlas atlas, MapLook look) {
    var patterns = atlas.Places.Keys.Select(code => FillFor(atlas, code, look)).Where(fill => fill.Pat != "").DistinctBy(fill => fill.Pat);
    return string.Join("", patterns.Select(fill => Pattern($"{look.Uid}p-{fill.Pat}", fill)))
      + Wave($"{look.Uid}p-water", "--wave-bg", "--wave-ink", 1.1)
      + Wave($"{look.Uid}p-water-on", "--wave-on-bg", "--wave-on-ink", 1.2);
  }

  private static Fill HolidayFill(AtlasPlace place, int month) {
    var holidays = HolidayCatalog.HolidaysIn(place.Holidays, month);
    return holidays.Count < 2
      ? new(Base: holidays.At(0)?.Color ?? HolidayCatalog.HolidayOff)
      : new(Pat: $"h-{string.Join("-", holidays.Select(h => h.K))}", Base: holidays[0].Color, Stripes: holidays.Select(h => h.Color).ToList());
  }

  private static string FlatColor(AtlasPlace place, MapLook look) {
    // shapes show the height image through (see MapView.module.css); this colours the dots
    if (look.Mode == FillMode.Altitude) return Altitude.ColorOf(Altitude.PlaceHeight(place.Code) ?? 0);
    if (place.Climate is not { } climate) return ClimateFills.NoData;
    return look.Mode switch {
      FillMode.Temperature => ClimateFills.TempColor(climate.T[look.Month]),
      FillMode.Rain => ClimateFills.MonthRainColor(climate.R[look.Month]),
      _ => ClimateFills.Zones.GetValueOrDefault(climate.Z)?.Color ?? ClimateFills.NoData,
    };
  }

  private static string Pattern(string id, Fill fill) => fill.Stripes is { } stripes
    ? Stripes(id, stripes)
    : Themes.PatternMarkup(id, fill.Themes!, fill.Base, theme => fill.WhiteInk ? "rgba(255,255,255,.38)" : Themes.ThemeOf(theme).Ink);

  /// <summary>Diagonal stripes, one band per colour (the camera sets patternTransform to scale them, so no rotation there).</summary>
  private static string Stripes(string id, IReadOnlyList<string> colors) {
    const int band = 6;
    var width = band * colors.Count;
    string Band(int x, string color) => $"<polygon points=\"{x},0 {x + band},0 {x + band - width},{width} {x - width},{width}\" fill=\"{color}\"/>";
    var bands = string.Join("", colors.Select((color, i) => Band(i * band, color) + Band(i * band + width, color)));
    return $"<pattern id=\"{id}\" class=\"pat\" patternUnits=\"userSpaceOnUse\" width=\"{width}\" height=\"{width}\">{bands}</pattern>";
  }

  private static string Wave(string id, string background, string ink, double width) =>
    $"<pattern id=\"{id}\" class=\"pat\" patternUnits=\"userSpaceOnUse\" width=\"16\" height=\"16\"><rect width=\"16\" height=\"16\" style=\"fill: var({background})\"/><path d=\"M1 5q2-2 4 0t4 0M9 13q2-2 4 0t4 0\" style=\"stroke: var({ink})\" fill=\"none\" stroke-width=\"{width}\" stroke-linecap=\"round\"/></pattern>";
}
