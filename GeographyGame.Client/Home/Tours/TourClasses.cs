namespace GeographyGame.Client.Home.Tours;

/// <summary>The tour's styles for a deck's standing and its kind.</summary>
internal static class TourClasses {
  public static string ClassOf(this DeckStanding standing) => standing switch {
    DeckStanding.Stamped => TourStyles.Stamped,
    DeckStanding.Open => TourStyles.Open,
    DeckStanding.Locked => TourStyles.Locked,
    _ => TourStyles.Free,
  };

  /// <summary>A country and a region look like any other deck.</summary>
  public static string? ClassOf(this TourDeckKind kind) => kind switch {
    TourDeckKind.Continent => TourStyles.Continent,
    TourDeckKind.Trail => TourStyles.Trail,
    TourDeckKind.Journey => TourStyles.Journey,
    TourDeckKind.Empire => TourStyles.Empire,
    TourDeckKind.City => TourStyles.City,
    _ => null,
  };
}
