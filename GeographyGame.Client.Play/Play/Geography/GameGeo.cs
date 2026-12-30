namespace GeographyGame.Client.Play.Geography;

/// <summary>What a tile says about its place.</summary>
public sealed record PlaceFacts {
  public required string Name { get; init; }
  public required Subregion Subregion { get; init; }
  public required bool Transport { get; init; }
  public required int Borders { get; init; }
}

public static class GameGeo {
  /// <summary>Transport tiles ("$" codes) link countries but cannot start or end a winning route.</summary>
  public static bool IsTransport(string iso) => iso.StartsWith("$", StringComparison.Ordinal);

  public static readonly Subregion UnknownSubregion = new Subregion { Name = "", Color = "#8fa3bd" };

  /// <summary>Name, subregion and kind of a place in a deck. Falls back to the tile's own name when the deck has no entry.</summary>
  public static PlaceFacts PlaceInfo(int tileSet, Tile tile) {
    var geo = DeckMaps.ByTileSet.GetValueOrDefault(tileSet);
    var place = geo?.Places.GetValueOrDefault(tile.Iso) ?? default;
    var transport = IsTransport(tile.Iso);
    var subregion = transport ? DeckMaps.LinkSubregion : geo?.Subregions.GetValueOrDefault(place.subregion ?? "") ?? UnknownSubregion;
    return new() { Name = place.name ?? tile.Name, Subregion = subregion, Transport = transport, Borders = BorderCount(tile) };
  }

  /// <summary>Transport links count the countries they reach; places count every border, links included.</summary>
  private static int BorderCount(Tile tile) => IsTransport(tile.Iso) ? tile.BordersISOs.Count(iso => !IsTransport(iso)) : tile.BordersISOs.Count;

  /// <summary>A place's name in a deck, for neighbour lists (bordersISOs only carry codes).</summary>
  public static string PlaceName(int tileSet, string iso) =>
    DeckMaps.ByTileSet.GetValueOrDefault(tileSet)?.Places.TryGetValue(iso, out var place) == true ? place.name : iso;

  /// <summary>Band colours for destination tiles, by the kind of day they take.</summary>
  public static readonly IReadOnlyDictionary<string, string> DayColors = new Dictionary<string, string> {
    ["Full day"] = "#9c4fb8",
    ["Half day"] = "#3f9a8a",
    ["Morning only"] = "#d9892a",
    ["Afternoon only"] = "#6b7fd6",
  };

  /// <summary>Band colours for trail and journey tiles, by the kind of slot they take.</summary>
  public static readonly IReadOnlyDictionary<RouteSlotKind, string> TripColors = new Dictionary<RouteSlotKind, string> {
    [RouteSlotKind.Start] = "#3f9a8a",
    [RouteSlotKind.Walk] = "#6b8f3a",
    [RouteSlotKind.Camp] = "#d9892a",
    [RouteSlotKind.Finish] = "#c0504d",
    [RouteSlotKind.Full] = "#9c4fb8",
    [RouteSlotKind.Am] = "#3f9a8a",
    [RouteSlotKind.Travel] = "#6b7fd6",
  };

  /// <summary>
  /// `gamePlaceInfo` for a trail or journey: the band names the stage or city, in that stage's or city's colour (the slot
  /// kind is in words wherever the tile is described). Places of any stage or city take the slot kind's colour.
  /// </summary>
  public static PlaceFacts TripPlaceInfo(Game game, Tile tile) {
    var route = game.Route!;
    var place = TripRules.TripPlace(route, tile.Iso);
    var transport = IsTransport(tile.Iso);
    var kind = place?.Fits[0];
    var name = TripBand(route, place, transport);
    var subregion = transport
      ? DeckMaps.LinkSubregion with { Name = name }
      : place?.Section is not null && route.Sections.Count > 1
        ? new Subregion { Name = name, Color = TripRules.StageColor(place.Section.Value) }
        : new Subregion { Name = name, Color = (kind is not null ? TripColors.GetValueOrDefault(kind.Value) : null) ?? UnknownSubregion.Color };
    return new PlaceFacts { Name = tile.Name, Subregion = subregion, Transport = transport, Borders = tile.BordersISOs.Count };
  }

  /// <summary>What a trail or journey tile's band says: its stage or city, or where it may go.</summary>
  private static string TripBand(Route route, RoutePlace? place, bool transport) {
    var trail = TripRules.IsTrail(route);
    if (place is null) return "";
    if (place.WeatherDay is not null) return "Weather";
    if (place.Section is not { } section) return transport ? (trail ? "Transport · any stage" : "Travel day") : trail ? "Any stage" : "";
    // a trail's stages go in order: the band numbers them
    return trail && route.Sections.Count > 1
      ? $"{section} · {TripRules.StageName(route, section, place.Branches is [var branch] ? branch : null)}"
      : route.Sections[section - 1];
  }

  /// <summary>
  /// `PlaceInfo` for any game. A destination deck has no map data, so its "subregion" band says what kind of day the
  /// place takes (full, half, morning or afternoon only), and it counts every link.
  /// </summary>
  public static PlaceFacts GamePlaceInfo(Game game, Tile tile) {
    if (game.Route is not null) {
      return TripPlaceInfo(game, tile);
    }
    var destination = game.Destination;
    if (destination is null) {
      return PlaceInfo(game.TileSet, tile);
    }
    var transport = IsTransport(tile.Iso);
    var kind = DestinationRules.DayKind(destination, tile);
    var subregion = transport
      ? DeckMaps.LinkSubregion with { Name = kind == "Full day" ? "Full-day transport" : "Transport" }
      : new Subregion { Name = kind, Color = DayColors.GetValueOrDefault(kind) ?? UnknownSubregion.Color };
    return new PlaceFacts { Name = tile.Name, Subregion = subregion, Transport = transport, Borders = BorderCount(tile) };
  }

  /// <summary>`placeName` for any game.</summary>
  public static string GamePlaceName(Game game, string iso) => game.Route is not null
      ? (TripRules.TripPlace(game.Route, iso)?.Name ?? iso)
      : game.Destination is not null ? (DestinationRules.PlaceOf(game.Destination, iso)?.Name ?? iso) : PlaceName(game.TileSet, iso);
}
