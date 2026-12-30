namespace GeographyGame.Client.Home.Tours;

/// <summary>A deck in the tree, or a region that groups the past's decks.</summary>
public sealed class TourNode {
  public required string Id { get; init; }
  public required string Name { get; init; }
  public required TourDeckKind Kind { get; init; }
  public required IReadOnlyList<string> Parents { get; init; }
  public int? TileSet { get; init; }
  public required int Played { get; init; }
  public required int Won { get; init; }
  public required bool Visa { get; init; }
  public required string Icon { get; init; }
  public required string Blurb { get; init; }
  /// <summary>The country a deck of today is in, when no deck above it is that country (Istanbul sits right under Europe and Asia).</summary>
  public string? Country { get; set; }
  /// <summary>Where its pin goes on the map, [lon, lat].</summary>
  public (double, double)? At { get; init; }
  /// <summary>The past: the year the deck is set in, negative for BC.</summary>
  public int? Year { get; init; }
  /// <summary>The past: where the deck's facts come from.</summary>
  public string? Src { get; init; }
  /// <summary>The past: why the deck's facts are thin.</summary>
  public string? Thin { get; init; }
  /// <summary>The past: today's deck on the same place, by name.</summary>
  public string? Today { get; init; }
}
