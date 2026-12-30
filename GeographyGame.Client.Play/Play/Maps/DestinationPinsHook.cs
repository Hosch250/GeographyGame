namespace GeographyGame.Client.Play.Maps;

/// <summary>A destination place with its position, from /destination-facts/&lt;deck&gt;.json.</summary>
public sealed record PlacePin(string Code, string Name, string Icon, double Lat, double Lon);

public static class DestinationPinsHook {
  /// <summary>The destination deck for a game's tile set, and its pins once the facts file has loaded (null before).</summary>
  public static (DestinationLook? destination, IReadOnlyList<PlacePin>? pins) UseDestinationPins(int? tileSet) {
    var destination = tileSet is { } set ? Destinations.DestinationFor(set) : null;
    var facts = CountryFactsHook.UseDestinationFactsEntry(destination?.Id ?? "").Facts;
    var pins = UseMemo<IReadOnlyList<PlacePin>?>(() => facts?.Tiles.SelectMany(tile =>
      tile.Value.At is var (lat, lon) ? (PlacePin[])[new(tile.Key, tile.Value.Name, tile.Value.Icon, lat, lon)] : []).ToList(), [facts]);
    return (destination, pins);
  }
}
