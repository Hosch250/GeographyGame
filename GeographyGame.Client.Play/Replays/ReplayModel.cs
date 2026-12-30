namespace GeographyGame.Client.Replays;

/// <summary>One line of the move list: an activity entry and the frame it moves to.</summary>
public sealed record Move(int Frame, GameActivity Entry);

/// <summary>A point on the timeline worth jumping to.</summary>
public sealed record Mark(int Frame, string Icon, string Label, int? Seat = null);

/// <summary>A game's replay in facts and words. A `view` is a seat, or null for everything.</summary>
public static class ReplayModel {
  /// <summary>Whether `view` saw `seat`'s private moves and route.</summary>
  public static bool Sees(int? view, int? seat) => view is null || view == seat;

  /// <summary>
  /// What `view` saw of an entry while the game was played, as the server filters the live feed: another player's deck
  /// draw hides the tile, and their placement hides the tile, the stop and what it replaced.
  /// </summary>
  public static GameActivity ForViewer(GameActivity entry, int? view) {
    if (Sees(view, entry.Player)) return entry;
    switch (entry.Type) {
      case ActivityType.DrewFromDeck:
        return entry with { Tile = null };
      case ActivityType.PlacedTile:
        return entry with { Tile = null, SwappedOut = null, Stop = null };
      case ActivityType.ReturnedTile:
        return entry with { Stop = null };
      default:
        return entry;
    }
  }

  /// <summary>
  /// The game the shared pieces (tiles, boards, the feed's wording) expect, at one frame. `seat` makes that seat's route
  /// `me`, so a board draws it and a stop is named on it; nothing can be played, since the game is over.
  /// </summary>
  public static Game FrameGame(Replay replay, ReplayFrame frame, int? seat) {
    PlayerHand? me = seat is { } mine ? new() { TileSet = frame.Routes[mine], NextActionTypes = [], Slots = replay.Players[mine].Slots } : null;
    return new Game {
      Id = replay.Id,
      TileSet = replay.TileSet,
      MaxPlayers = 4,
      MinPlayers = 2,
      GameState = GameState.Finished,
      Players = replay.Players.Select(p => new Player { Name = p.Name, IsMe = p.IsMe, Template = p.Template, Bot = p.Bot }).ToList(),
      CurrentPlayerIndex = frame.Player ?? 0,
      Discards = frame.Discards,
      Me = me,
      WinningPlayerIndex = replay.WinningPlayerIndex,
      Activity = [],
      Destination = replay.Destination,
      RouteLength = replay.RouteLength,
      Mode = replay.Mode,
      Route = replay.Route,
      Weather = frame.Weather,
    };
  }

  /// <summary>The session the shared pieces read: nothing can be played in a replay.</summary>
  public static GameSessionValue IdleSession(Game game) => new(game, [], Busy: true, Run: _ => Task.FromResult<Game?>(null));

  public static IReadOnlyList<Move> MovesOf(Replay replay) => replay.Frames.SelectMany((f, frame) => f.Activity.Select(entry => new Move(frame, entry))).ToList();

  /// <summary>
  /// Whether `view` speaks to the signed-in player as "you": everything, or their own seat. Another player's view names
  /// everyone, so "you" never means someone other than the player whose view it is.
  /// </summary>
  public static bool SpeaksToMe(Replay replay, int? view) => view is null || replay.Players[view.Value].IsMe;

  /// <summary>A move in words, as `view` saw it: "You" is the signed-in player in their own view and in everything.</summary>
  public static string MoveText(Replay replay, Move move, int? view) {
    var entry = ForViewer(move.Entry, view);
    var game = FrameGame(replay, replay.Frames[move.Frame], entry.Player);
    if (!SpeaksToMe(replay, view)) game = game with { Players = game.Players.Select(p => p with { IsMe = false }).ToList() };
    return ActivityText.Describe(game, entry);
  }

  /// <summary>
  /// For each frame, whether each seat's tile in hand was public then: it was, when they took it from a discard pile
  /// (everyone saw the pile), until they swap or discard it.
  /// </summary>
  public static IReadOnlyList<IReadOnlyList<bool>> PublicHands(Replay replay) {
    var known = new bool[replay.Players.Count];
    return replay.Frames.Select(f => {
      foreach (var a in f.Activity) {
        if (a.Player is null) continue;
        if (a.Type == ActivityType.TookFromDiscard) known[a.Player.Value] = true;
        else if (a.Type == ActivityType.DrewFromDeck || a.Type == ActivityType.PlacedTile) known[a.Player.Value] = false;
      }
      return f.Hands.Select((h, i) => h is not null && known[i]).ToList();
    }).ToList();
  }

  /// <summary>Links (borders, in a continent game) in each seat's route at each frame.</summary>
  public static IReadOnlyList<IReadOnlyList<int>> LinksByFrame(Replay replay) => replay.Frames.Select(f => f.Routes.Select(r => TurnHook.CountLinks(r)).ToList()).ToList();

  /// <summary>"borders" in a continent game, "links" in a trip, trail or journey.</summary>
  public static string UnitOf(Replay replay) => (replay.Destination is not null || replay.Route is not null ? "links" : "borders");

  /// <summary>The deck's title: the trail, journey or trip, or the continent.</summary>
  public static string TitleOf(Replay replay) => replay.Route?.Title ?? replay.Destination?.Title ?? Destinations.GameRegionFor(replay.TileSet).Name;

  /// <summary>"completed their route" ("your route" when `mine`), "finished the trail"…</summary>
  public static string FinishedText(Replay replay, bool mine = false) => replay.Route is not null
      ? replay.Route.Kind == RouteDeckKind.Trail ? "finished the trail" : "finished the journey"
      : $"completed {(mine ? "your" : "their")} route";

  public static IReadOnlyList<Mark> MarksOf(Replay replay, IReadOnlyList<IReadOnlyList<int>> links) {
    var marks = MovesOf(replay).Select(move => MarkOf(replay, move)).OfType<Mark>().ToList();
    // the first time each route was one link short
    var nearly = replay.RouteLength - 2;
    foreach (var (seat, player) in replay.Players.Index()) {
      var frame = links.FindIndex(l => l[seat] >= nearly);
      if (frame >= 0 && frame < replay.Frames.Count - 1) marks.Add(new(frame, "●", $"{player.Name} is one link short", seat));
    }
    return marks.OrderBy(mark => mark.Frame).ToList();
  }

  private static Mark? MarkOf(Replay replay, Move move) => move.Entry.Type switch {
    ActivityType.DiscardsRevealed => new(move.Frame, "▶", "The discard piles are revealed: play begins"),
    ActivityType.DeckReshuffled => new(move.Frame, "↻", "The deck ran out and was reshuffled"),
    ActivityType.WeatherStruck => new(move.Frame, "⛈", $"{replay.Players[move.Entry.Player ?? 0].Name} drew {move.Entry.Tile?.Name ?? "bad weather"}"),
    ActivityType.Won => new(move.Frame, "🏆", $"{replay.Players[replay.WinningPlayerIndex].Name} wins"),
    _ => null,
  };

  /// <summary>The first frame of the next turn, or of this turn (of the one before, when already at its start).</summary>
  public static int TurnStep(IReadOnlyList<ReplayFrame> frames, int at, int dir) {
    if (dir < 0) {
      var start = StartOfTurn(frames, at);
      return start < at || start == 0 ? start : StartOfTurn(frames, start - 1);
    }
    var next = at;
    while (next < frames.Count - 1 && frames[next].Turn == frames[at].Turn) next++;
    return next;
  }

  private static int StartOfTurn(IReadOnlyList<ReplayFrame> frames, int at) {
    var start = at;
    while (start > 0 && frames[start - 1].Turn == frames[at].Turn) start--;
    return start;
  }

  /// <summary>Tiles in the frame's routes that the event just put there, by seat, so the board can ring them.</summary>
  public static Dictionary<int, int> PlacedAt(ReplayFrame frame) {
    var placed = new Dictionary<int, int>();
    foreach (var a in frame.Activity) {
      if (a.Player is not null && a.Stop is not null && a.Type == ActivityType.PlacedTile) placed[a.Player.Value] = a.Stop.Value;
    }
    return placed;
  }
}
