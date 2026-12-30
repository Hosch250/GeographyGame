namespace GeographyGame.Client.Api;

/// <summary>An activity entry as a replay sends it: its tiles are indexes into `NetworkReplay.tiles`.</summary>
public sealed record ReplayActivityData {
  /// <summary>The actor's name at the time.</summary>
  public string? Name { get; init; }
  /// <summary>For a template choice, the template picked (0-2).</summary>
  public int? Template { get; init; }
  public DateTimeOffset? At { get; init; }
  public required ActivityType Type { get; init; }
  /// <summary>Route stop index, 0-9.</summary>
  public int? Stop { get; init; }
  /// <summary>For your own goal choice, the card kept; never sent for anyone else's.</summary>
  public string? Goal { get; init; }
  /// <summary>The actor's current seat, or null for game events and players who have left.</summary>
  public int? Player { get; init; }
  /// <summary>Discard pile index, 0-2.</summary>
  public int? Pile { get; init; }
  public required int Seq { get; init; }
  public string? PreviousName { get; init; }
  public int? Tile { get; init; }
  public int? SwappedOut { get; init; }
}

/// <summary>A seat in a replay. `slots`: destination games, the slot type of each route position.</summary>
public sealed record ReplayPlayer {
  public required string Name { get; init; }
  public required bool IsMe { get; init; }
  public int? Template { get; init; }
  public BotKind? Bot { get; init; }
  public IReadOnlyList<DaySlot>? Slots { get; init; }
}

/// <summary>The table after one event, as sent: tiles are indexes into `NetworkReplay.tiles`.</summary>
public sealed record ReplayFrameData {
  /// <summary>0 while the routes are dealt, then the turn, counting every player's turn from 1.</summary>
  public required int Turn { get; init; }
  /// <summary>The seat whose turn event this was (draw, play, discard, put back), or null.</summary>
  public int? Player { get; init; }
  public required IReadOnlyList<IReadOnlyList<int?>> Routes { get; init; }
  public required IReadOnlyList<int?> Hands { get; init; }
  public required IReadOnlyList<IReadOnlyList<int>> Discards { get; init; }
  /// <summary>The deck in draw order, next tile first; null when it is the previous deck less tiles drawn from the top.</summary>
  public IReadOnlyList<int>? Deck { get; init; }
  /// <summary>Tiles left in the deck.</summary>
  public required int DeckCount { get; init; }
  public Weather? Weather { get; init; }
  /// <summary>What the event logged, with nothing hidden.</summary>
  public required IReadOnlyList<ReplayActivityData> Activity { get; init; }
}

public sealed record ReplayData {
  public required string Id { get; init; }
  public required int TileSet { get; init; }
  public required GameMode Mode { get; init; }
  public required int RouteLength { get; init; }
  public Destination? Destination { get; init; }
  public Route? Route { get; init; }
  public required IReadOnlyList<ReplayPlayer> Players { get; init; }
  public required int WinningPlayerIndex { get; init; }
  public required int Turns { get; init; }
  public required IReadOnlyList<Tile> Tiles { get; init; }
  public required IReadOnlyList<ReplayFrameData> Frames { get; init; }
}

/// <summary>The table after one event, with nothing hidden.</summary>
public sealed record ReplayFrame {
  public Weather? Weather { get; init; }
  /// <summary>The seat whose turn event this was (draw, play, discard, put back), or null.</summary>
  public int? Player { get; init; }
  /// <summary>0 while the routes are dealt, then the turn, counting every player's turn from 1.</summary>
  public required int Turn { get; init; }
  public required IReadOnlyList<IReadOnlyList<Tile?>> Routes { get; init; }
  public required IReadOnlyList<Tile?> Hands { get; init; }
  public required IReadOnlyList<IReadOnlyList<Tile>> Discards { get; init; }
  public required IReadOnlyList<Tile> Deck { get; init; }
  public required IReadOnlyList<GameActivity> Activity { get; init; }
}

/// <summary>A won game, event by event from the start, with every route, hand, discard and the deck order.</summary>
public sealed record Replay {
  public required IReadOnlyList<Tile> Tiles { get; init; }
  public required string Id { get; init; }
  public required int TileSet { get; init; }
  public required GameMode Mode { get; init; }
  public required IReadOnlyList<ReplayPlayer> Players { get; init; }
  public required int Turns { get; init; }
  public Destination? Destination { get; init; }
  public Route? Route { get; init; }
  public required int RouteLength { get; init; }
  public required int WinningPlayerIndex { get; init; }
  public required IReadOnlyList<ReplayFrame> Frames { get; init; }
}

public static class ReplayCalls {
  /// <summary>The server sends only once the game is won; a game still being played is refused with a 400.</summary>
  public static async Task<Replay> GetReplay(string gameId) => Unpack(await Http.Request<ReplayData>(HttpMethod.Get, $"api/games/{gameId}/replay"));

  private static Replay Unpack(ReplayData data) {
    Tile? TileAt(int? i) => i is { } index ? data.Tiles[index] : null;
    IReadOnlyList<Tile> deck = [];
    List<ReplayFrame> frames = [];
    foreach (var frame in data.Frames) {
      deck = frame.Deck is not null ? frame.Deck.Select(i => data.Tiles[i]).ToList() : deck.TakeLast(frame.DeckCount).ToList();
      frames.Add(new() {
        Turn = frame.Turn,
        Player = frame.Player,
        Weather = frame.Weather,
        Routes = frame.Routes.Select(route => route.Select(TileAt).ToList()).ToList(),
        Hands = frame.Hands.Select(TileAt).ToList(),
        Discards = frame.Discards.Select(pile => pile.Select(i => data.Tiles[i]).ToList()).ToList(),
        Deck = deck,
        Activity = frame.Activity.Select(entry => Unpack(entry, TileAt)).ToList(),
      });
    }
    return new() {
      Id = data.Id,
      TileSet = data.TileSet,
      Mode = data.Mode,
      RouteLength = data.RouteLength,
      Destination = data.Destination,
      Route = data.Route,
      Players = data.Players,
      WinningPlayerIndex = data.WinningPlayerIndex,
      Turns = data.Turns,
      Tiles = data.Tiles,
      Frames = frames,
    };
  }

  private static GameActivity Unpack(ReplayActivityData entry, Func<int?, Tile?> tileAt) => new() {
    Seq = entry.Seq,
    At = entry.At,
    Type = entry.Type,
    Player = entry.Player,
    Name = entry.Name,
    Pile = entry.Pile,
    Tile = tileAt(entry.Tile),
    SwappedOut = tileAt(entry.SwappedOut),
    Stop = entry.Stop,
    PreviousName = entry.PreviousName,
    Template = entry.Template,
    Goal = entry.Goal,
  };
}
