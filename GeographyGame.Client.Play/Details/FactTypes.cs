using System.Text.Json.Serialization;

namespace GeographyGame.Client.Details;

public sealed record FactSource {
  public required string Label { get; init; }
  public required string Url { get; init; }
}

/// <summary>`source` indexes the tile's `sources`.</summary>
public sealed record Figure {
  public required double Value { get; init; }
  public int? Year { get; init; }
  public required int Source { get; init; }
}

public sealed record Goods {
  public required IReadOnlyList<GoodsItems> Items { get; init; }
  public int? Year { get; init; }
  public required int Source { get; init; }
}

/// <summary>A Civilopedia-style entry. Flight and cruise tiles have no article, so their source is null.</summary>
public sealed record Blurb {
  public required string Text { get; init; }
  public int? Source { get; init; }
}

public sealed record ClimateSeries {
  public required IReadOnlyList<double> TempC { get; init; }
  public required IReadOnlyList<double> RainMm { get; init; }
}

public sealed record ClimateFacts {
  /// <summary>Weather-station normals: the main figures.</summary>
  public ClimateSeries? Station { get; init; }
  /// <summary>ERA5 reanalysis over the country.</summary>
  public ClimateSeries? Model { get; init; }
  public required string Period { get; init; }
  public required int Source { get; init; }
}

public sealed record SourcedText {
  public required string Text { get; init; }
  public required int Source { get; init; }
}

public sealed record ElevationPoint {
  public required string Name { get; init; }
  public required double Metres { get; init; }
}

public sealed record Rank {
  [JsonPropertyName("rank")]
  public required int Place { get; init; }
  public required int Of { get; init; }
}

/// <summary>The almanac side of a country tile: flag, capital, land, people and history.</summary>
public sealed record Profile {
  public SourcedText? NameOrigin { get; init; }
  /// <summary>image: "/flags/DEU.png", 320px wide.</summary>
  public ProfileFlag? Flag { get; init; }
  /// <summary>name can list several ("Pretoria (administrative capital); …").</summary>
  public ProfileCapital? Capital { get; init; }
  /// <summary>Up to 5, largest first.</summary>
  public ProfileCities? Cities { get; init; }
  /// <summary>sq km.</summary>
  public Figure? Area { get; init; }
  /// <summary>People per sq km, worked out from population and area, so it has no source of its own.</summary>
  public ProfileDensity? Density { get; init; }
  public ProfileElevation? Elevation { get; init; }
  /// <summary>share is % of people, when given.</summary>
  public Goods? Languages { get; init; }
  public ProfileCurrency? Currency { get; init; }
  /// <summary>"+49".</summary>
  public ProfileCallingCode? CallingCode { get; init; }
  /// <summary>".de".</summary>
  public ProfileCallingCode? WebDomain { get; init; }
  public SourcedText? ClimateSummary { get; init; }
  public SourcedText? Terrain { get; init; }
  /// <summary>"None (overseas territory of the UK)." for territories.</summary>
  public SourcedText? Independence { get; init; }
  public SourcedText? NationalHoliday { get; init; }
  /// <summary>capital: "UTC+1".</summary>
  public ProfileTimeZones? TimeZones { get; init; }
  /// <summary>`negligible` when the place has no significant natural resources; `items` is then empty.</summary>
  public ProfileResources? Resources { get; init; }
  /// <summary>Current US$.</summary>
  public Figure? GdpPerPerson { get; init; }
  /// <summary>Years.</summary>
  public Figure? LifeExpectancy { get; init; }
  /// <summary>% of people.</summary>
  public Figure? UrbanShare { get; init; }
  /// <summary>Ranks among the deck's country tiles.</summary>
  public required ProfileDeckRanks DeckRanks { get; init; }
}

public sealed record CountryFacts {
  public required string Name { get; init; }
  /// <summary>A transport link: a road, a sea or flights, with `About` in place of the country sections.</summary>
  public bool Transport { get; init; }
  public TransportAbout? About { get; init; }
  public CountryFactsArticle? Article { get; init; }
  /// <summary>SVG path data for viewBox="0 0 100 100".</summary>
  public string? Outline { get; init; }
  public Figure? Population { get; init; }
  public Figure? Exports { get; init; }
  public Figure? Imports { get; init; }
  public Goods? ExportGoods { get; init; }
  public Goods? ImportGoods { get; init; }
  public CountryFactsCulture? Culture { get; init; }
  public ClimateFacts? Climate { get; init; }
  public Blurb? Blurb { get; init; }
  public Profile? Profile { get; init; }
  public required IReadOnlyList<FactSource> Sources { get; init; }
}

/// <summary>/destination-facts/&lt;deck&gt;.json: a destination deck's places, written by hand in tools/decks/details.</summary>
public sealed record DestinationFacts {
  public required string Deck { get; init; }
  public required string Title { get; init; }
  /// <summary>`at` is [latitude, longitude], where the place's pin goes on the destination map; transport has none.</summary>
  public required IReadOnlyDictionary<string, DestinationPlaceFacts> Tiles { get; init; }
}

/// <summary>
/// A place in a destination facts file. History decks (tools/decks/then-facts.mjs) also say where the place is today,
/// where its story comes from, and what is still argued over.
/// </summary>
public sealed record DestinationPlaceFacts {
  public required string Name { get; init; }
  public required string Icon { get; init; }
  public required string Blurb { get; init; }
  public (double, double)? At { get; init; }
  public string? Today { get; init; }
  public string? Src { get; init; }
  public string? Debated { get; init; }
}

public sealed record DeckFacts {
  public required string Deck { get; init; }
  public required string GeneratedAt { get; init; }
  public required IReadOnlyDictionary<string, CountryFacts> Tiles { get; init; }
}

public sealed record GoodsItems {
  public required string Name { get; init; }
  public double? Share { get; init; }
}

public sealed record ProfileFlag {
  public required string Image { get; init; }
  public required int Source { get; init; }
}

public sealed record ProfileCapital {
  public required string Name { get; init; }
  public string? Note { get; init; }
  public required int Source { get; init; }
}

public sealed record CitiesItems {
  public required string Name { get; init; }
  public required int Population { get; init; }
  public bool? Capital { get; init; }
}

public sealed record ProfileCities {
  public required IReadOnlyList<CitiesItems> Items { get; init; }
  public int? Year { get; init; }
  public required int Source { get; init; }
}

public sealed record ProfileDensity {
  public required double Value { get; init; }
  public double? Year { get; init; }
}

public sealed record ProfileElevation {
  public ElevationPoint? Highest { get; init; }
  public ElevationPoint? Lowest { get; init; }
  public required int Source { get; init; }
}

public sealed record CurrencyItems {
  public required string Name { get; init; }
  public string? Code { get; init; }
}

public sealed record ProfileCurrency {
  public required IReadOnlyList<CurrencyItems> Items { get; init; }
  public required int Source { get; init; }
}

public sealed record ProfileCallingCode {
  public required string Value { get; init; }
  public required int Source { get; init; }
}

public sealed record ProfileTimeZones {
  public required string Capital { get; init; }
  public int? Count { get; init; }
  public string? Note { get; init; }
  public required int Source { get; init; }
}

public sealed record ProfileResources {
  public required IReadOnlyList<string> Items { get; init; }
  public bool? Negligible { get; init; }
  public required int Source { get; init; }
}

public sealed record ProfileDeckRanks {
  public Rank? Area { get; init; }
  public Rank? Population { get; init; }
  public SimilarPlace? SimilarArea { get; init; }
}

public sealed record CountryFactsArticle {
  public required string Title { get; init; }
  public required string Url { get; init; }
}

public sealed record CountryFactsCulture {
  public string? Summary { get; init; }
  public required IReadOnlyList<CountryFactsArticle> Sections { get; init; }
  public required int Source { get; init; }
}

public sealed record TransportAbout {
  public required string Summary { get; init; }
  public required int Source { get; init; }
}

/// <summary>A place about as large as another.</summary>
public sealed record SimilarPlace(string Code, string Name);
