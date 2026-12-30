namespace GeographyGame.Client.World;

/// <summary>A chain of tiles in one deck.</summary>
public sealed record RoutePath(string Deck, IReadOnlyList<string> Path);

/// <summary>What the route finder found, or why it found nothing.</summary>
public sealed record RouteAnswer(RoutePath? Path = null, string? Error = null);

public static class AtlasRoutes {
  /// <summary>Shortest chain of tiles between two places, trying the preferred deck first and keeping the shortest found.</summary>
  public static RouteAnswer Find(Atlas atlas, AtlasPlace a, AtlasPlace b, string? preferDeck) {
    var common = a.Decks.Select(x => x.D).Where(d => b.Decks.Any(y => y.D == d)).OrderBy(d => d.Id == preferDeck ? 0 : 1).ToList();
    if (common.Count == 0) return new(Error: $"{a.Name} and {b.Name} aren't in the same deck, so no route can join them.");
    RoutePath? best = null;
    foreach (var deck in common) {
      if (Shortest(deck, a.Code, b.Code) is { } path && (best is null || path.Count < best.Path.Count)) best = new(deck.Id, path);
    }
    return best is null ? new(Error: "No chain of connections joins them.") : new(best);
  }

  /// <summary>Transport tiles can sit in the middle of a route, so they're stepping stones like any other.</summary>
  private static List<string>? Shortest(AtlasDeck deck, string from, string to) {
    var previous = new Dictionary<string, string?> { [from] = null };
    var queue = new Queue<string>([from]);
    while (queue.TryDequeue(out var code) && code != to) {
      foreach (var next in deck.Adj.GetValueOrDefault(code) ?? []) {
        if (previous.TryAdd(next, code)) queue.Enqueue(next);
      }
    }
    if (!previous.ContainsKey(to)) return null;
    List<string> path = [];
    for (string? code = to; code is not null; code = previous[code]) path.Insert(0, code);
    return path;
  }
}
