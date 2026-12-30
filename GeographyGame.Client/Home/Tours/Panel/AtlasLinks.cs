namespace GeographyGame.Client.Home.Tours.Panel;

public static class AtlasLinks {
  /// <summary>The atlas deck (public/atlas/decks.json) for each continent's TileSet: the continent's details page.</summary>
  public static readonly IReadOnlyList<string> AtlasDecks = ["NorthAmerica", "SouthAmerica", "Europe", "Africa", "Asia", "Oceania"];

  /// <summary>The deck's details page: a continent's atlas deck, or a country picked out on its continent's; null for the rest.</summary>
  public static string? AtlasLink(Region? continent, DestinationLook? destination) {
    if (continent is not null) return $"/atlas?deck={AtlasDecks[continent.TileSet]}";
    if (destination?.Kind == DestinationKind.Country && !string.IsNullOrEmpty(destination.Country)) {
      return $"/atlas?deck={AtlasDecks[destination.Region]}&place={destination.Country}";
    }
    return null;
  }
}
