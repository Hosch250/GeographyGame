using System.Text.Json.Serialization;

namespace GeographyGame.Client.Play.Maps.City;

/// <summary>One level of detail: drawn inside its box, less the next finer tier's box (its hole).</summary>
public sealed record Tier {
  public required Box Box { get; init; }
  public Box? Hole { get; init; }
  public required string Urban { get; init; }
  public required string Water { get; init; }
  public required string Park { get; init; }
  public required string Reserve { get; init; }
  public required string River { get; init; }
  public required string Rail { get; init; }
  public required TierRoads Roads { get; init; }
}

/// <summary>
/// A history city's plan as it was (tools/city-maps/plans): each kind of shape as one path in map units, rivers by
/// width (map units), labels as points.
/// </summary>
public sealed record CityPlan {
  /// <summary>Where the plan hides today's water and draws all its own (empty for most: they sit on today's coasts).</summary>
  public required string Extent { get; init; }
  /// <summary>Ground that was dry then and is water now (a silted harbour's reverse: a drowned quay, a moved river).</summary>
  public string? Land { get; init; }
  public required string Water { get; init; }
  public required string Green { get; init; }
  public required string Built { get; init; }
  public required string Squares { get; init; }
  public required string Buildings { get; init; }
  public required IReadOnlyList<CityPlanRivers> Rivers { get; init; }
  public required string Canals { get; init; }
  public required string Streets { get; init; }
  public required string Lanes { get; init; }
  public required string Walls { get; init; }
  public required IReadOnlyList<CityPlanLabels> Labels { get; init; }
  public string? Sources { get; init; }
}

/// <summary>How a map of the past is drawn.</summary>
[JsonConverter(typeof(JsonStringEnumConverter<PastStyle>))]
public enum PastStyle {
  /// <summary>The file's plan on parchment, over today's land and water only.</summary>
  Plan,
  /// <summary>Today's map in parchment tones, for a city too little is known about for a plan.</summary>
  Parchment,
  /// <summary>An empire deck's road map (tools/city-maps/build.mjs --empires): seats, borders and today's coasts.</summary>
  Empire,
}

public sealed record CityMapFile {
  public required string Deck { get; init; }
  /// <summary>x = (lon - lon0) * kx, y = (lat0 - lat) * ky, in map units of 10 m.</summary>
  public required CityMapFileProj Proj { get; init; }
  /// <summary>Everything the map covers, and the city centre it opens on.</summary>
  public required Box Box { get; init; }
  public required Box Core { get; init; }
  /// <summary>Coarse to fine.</summary>
  public required IReadOnlyList<Tier> Tiers { get; init; }
  /// <summary>The city's limits as lines, over every tier, less where they follow a shore.</summary>
  public string? Limits { get; init; }
  /// <summary>The past's maps; null for today's.</summary>
  public PastStyle? Style { get; init; }
  public CityPlan? Plan { get; init; }
}

public sealed record TierRoads {
  public required string Motorway { get; init; }
  public required string Trunk { get; init; }
  public required string Primary { get; init; }
}

public sealed record CityPlanRivers {
  public required double W { get; init; }
  public required string D { get; init; }
}

/// <summary>What a plan's label names.</summary>
[JsonConverter(typeof(JsonStringEnumConverter<LabelKind>))]
public enum LabelKind { Quarter, Street, Water, Place, Seat }

/// <summary>The side of its dot a seat's name goes on.</summary>
[JsonConverter(typeof(JsonStringEnumConverter<LabelSide>))]
public enum LabelSide {
  [JsonStringEnumMemberName("n")] North,
  [JsonStringEnumMemberName("s")] South,
  [JsonStringEnumMemberName("e")] East,
  [JsonStringEnumMemberName("w")] West,
}

public sealed record CityPlanLabels {
  public required double X { get; init; }
  public required double Y { get; init; }
  public required string T { get; init; }
  public required LabelKind K { get; init; }
  public double? R { get; init; }
  public LabelSide? S { get; init; }
}

public sealed record CityMapFileProj {
  public required double Lat0 { get; init; }
  public required double Lon0 { get; init; }
  public required double Kx { get; init; }
  public required double Ky { get; init; }

  public PinSpot Place(PlacePin pin) => new(pin.Code, pin.Name, pin.Icon, (pin.Lon - Lon0) * Kx, (Lat0 - pin.Lat) * Ky);
}
