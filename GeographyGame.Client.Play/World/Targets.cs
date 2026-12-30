namespace GeographyGame.Client.World;

/// <summary>Something on the map: a place, or a transport link of a deck. `Deck` is only set for a link.</summary>
public sealed record Target(string Code, string? Deck = null) {
  public bool IsPlace => Deck is null;
}
