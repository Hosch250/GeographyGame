namespace GeographyGame.Client.World.Drawing;

/// <summary>What the focus relates to: the places and links next to it, and the arcs to its neighbours.</summary>
public sealed record Related {
  public HashSet<string> Places { get; } = [];
  public List<RelatedLink> Links { get; } = [];
  public List<(Pt, Pt)> Arcs { get; } = [];

  public static Related To(Atlas atlas, Target? focus, string? deckId) {
    var related = new Related();
    if (focus is null) return related;
    if (focus.Deck is { } linkDeck) {
      var stops = atlas.DeckById.GetValueOrDefault(linkDeck)?.Adj.GetValueOrDefault(focus.Code) ?? [];
      related.Places.UnionWith(stops.Where(c => !AtlasData.IsLink(c)));
      related.Links.Add(new(linkDeck, focus.Code, null));
      return related;
    }
    foreach (var deck in (atlas.Places.GetValueOrDefault(focus.Code)?.Decks ?? []).Select(x => x.D)) {
      if ((deckId is null || deck.Id == deckId) && deck.Pts.TryGetValue(focus.Code, out var from)) related.AddFrom(deck, focus.Code, from);
    }
    return related;
  }

  private void AddFrom(AtlasDeck deck, string code, Pt from) {
    foreach (var next in deck.Adj[code]) {
      if (AtlasData.IsLink(next)) {
        Links.Add(new(deck.Id, next, code));
        continue;
      }
      Places.Add(next);
      if (deck.Pts.TryGetValue(next, out var to)) Arcs.Add((from, to));
    }
  }
}

/// <summary>A link of a deck next to the focus. `From` is the place it was reached from.</summary>
public sealed record RelatedLink(string Deck, string Code, string? From);
