namespace GeographyGame.Client.Play;

/// <summary>One line of the activity feed. `player` is the player index, or null for game events and players who left.</summary>
public sealed record ActivityEvent {
  public required int Id { get; init; }
  public required string Text { get; init; }
  public int? Player { get; init; }
  public DateTimeOffset? At { get; init; }
}

public static class ActivityText {
  /// <summary>Turns the server's activity entries into feed lines. The server has already hidden what this player may not see.</summary>
  public static IReadOnlyList<ActivityEvent> DescribeActivity(Game game) {
    return game.Activity.Select(entry => new ActivityEvent {
      Id = entry.Seq,
      Text = Describe(game, entry),
      Player = entry.Player,
      At = entry.At,
    }).ToList();
  }

  /// <summary>One entry as a feed line. `game.me` says whose route a stop is on (only your own placements carry one).</summary>
  public static string Describe(Game game, GameActivity entry) {
    var seat = entry.Player is not null ? game.Players.At(entry.Player.Value) : null;
    var isMe = seat?.IsMe == true;
    var who = isMe ? "You" : (seat?.Name ?? entry.Name ?? "A player");
    var tile = entry.Tile?.Name;
    var pile = entry.Pile is not null ? $"Discard {entry.Pile.Value + 1}" : "a discard pile";
    var destination = game.Destination;
    // only your own placements carry a stop, and those are on your route
    var slots = DestinationRules.MySlots(game);
    var trip = game.Route ?? null;
    string Stop(int i) => trip is not null ? TripRules.TripLabel(trip, i).ToLowerInvariant() : slots is not null ? DestinationRules.SlotLabel(slots, i).ToLowerInvariant() : $"stop {i + 1}";

    switch (entry.Type) {
      case ActivityType.Created:
        return $"{who} created a {(trip is not null ? trip.Title : destination is not null ? destination.Title : Destinations.GameRegionFor(entry.Region ?? 0).Name)} game.";
      case ActivityType.Joined:
        return entry.Template is null ? $"{who} joined." : $"{who} joined with template {DestinationRules.TemplateLetter(entry.Template.Value)}.";
      case ActivityType.Left:
        return $"{(entry.Name ?? "A player")} left.";
      case ActivityType.Removed:
        return $"The host removed {(entry.Name ?? "a player")}.";
      case ActivityType.Renamed:
        return isMe ? $"You changed your name to {entry.Name}." : $"{entry.PreviousName} is now {entry.Name}.";
      case ActivityType.Started:
        if (trip is not null) {
          return TripRules.IsTrail(trip)
            ? $"{who} started the game. Routes start empty: place each tile you draw in a slot it fits, linked to its neighbours and going forward along the trail. Tiles stay put; the first to fill all {game.RouteLength} slots wins."
            : $"{who} started the game. Routes start empty: place each tile you draw in a slot it fits, linked to its neighbours, with a gateway either side of each travel day. Tiles stay put; the first to fill all {game.RouteLength} slots wins.";
        }
        return destination is not null
          ? $"{who} started the game. Take turns filling your route, placing each tile in a stop it fits, then link all {game.RouteLength} stops of your {destination.TripDays}-day trip."
          : game.GoalsOn == true
            ? $"{who} started the game. Keep one of your three goals, fill your route, then link 10 places that border each other and meet your goal."
            : $"{who} started the game. Fill your route, then link 10 places that border each other.";
      case ActivityType.ChoseGoal: {
        var kept = isMe && game.Me?.Goal is not null && game.Me.Goal.Id == entry.Goal ? game.Me.Goal : null;
        return kept is not null ? $"You kept {kept.Icon} {kept.Title} as your goal." : $"{who} packed {(isMe ? "your" : "their")} guidebook: a goal, kept secret.";
      }
      case ActivityType.ChoseTemplate:
        return $"{who} picked template {(DestinationRules.TemplateLetter(entry.Template ?? 0))}.";
      case ActivityType.DrewFromDeck:
        return !string.IsNullOrEmpty(tile) ? $"{who} drew {tile} from the deck." : $"{who} drew from the deck.";
      case ActivityType.TookFromDiscard:
        return $"{who} took {tile} from {pile}.";
      case ActivityType.PlacedTile:
        if (string.IsNullOrEmpty(tile) || entry.Stop is null) {
          return $"{who} placed a tile in {(isMe ? "your" : "their")} route.";
        }
        return entry.SwappedOut is not null
          ? $"{who} swapped {tile} into {Stop(entry.Stop.Value)}, taking out {entry.SwappedOut.Name}."
          : $"{who} placed {tile} at {Stop(entry.Stop.Value)}.";
      case ActivityType.Discarded:
        return $"{who} discarded {tile} to {pile}.";
      case ActivityType.DeckReshuffled:
        return "The deck ran out. The discard piles were shuffled into a new deck.";
      case ActivityType.DiscardsRevealed:
        return destination is not null || trip is not null ? "The discard piles are revealed." : "Every route is full. The discard piles are revealed.";
      case ActivityType.WeatherStruck:
        return $"{who} drew {(tile ?? "bad weather")}: day {(entry.Stop is { } day ? $"{day}" : "?")} is locked for everyone until {(isMe ? "your" : "their")} next turn.";
      case ActivityType.ReturnedTile:
        return $"{who} couldn't finish {(isMe ? "your" : "their")} route and put {(tile ?? "a tile")} back on {pile}.";
      case ActivityType.Won:
        return isMe ? "Route complete. You win!" : $"{who} completed their route and wins!";
      default:
        return "Something happened.";
    }
  }
}
