namespace GeographyGame.Client.Play.Hooks;

/// <summary>Whether the player is to act, someone has won, or it's someone else's turn.</summary>
public enum StatusState { Mine, Won, Waiting }

public static class StatusStates {
  /// <summary>The state's name in the page's data-state attributes.</summary>
  public static string Slug(this StatusState state) => state switch {
    StatusState.Mine => "mine",
    StatusState.Won => "won",
    _ => "waiting",
  };
}

public sealed record TurnStatusState {
  public required string Text { get; init; }
  public required StatusState State { get; init; }
}

public static class TurnStatusHook {
  /// <summary>The one-line status shown in every shell. `short` is for the half-desktop top bar and the mobile pill.</summary>
  public static TurnStatusState UseTurnStatus(bool @short = false) {
    var game = GameSessionHook.UseGame();
    var turn = TurnHook.UseTurn();
    var hand = turn.Hand;
    var winner = game.WinningPlayerIndex ?? game.CurrentPlayerIndex;

    var phase = TurnPhases.PhaseOf(new TurnFacts {
      Finished = turn.Finished,
      IWon = game.Players.At(winner)?.IsMe == true,
      ChoosingGoal = turn.ChoosingGoal,
      MyTurn = turn.MyTurn,
      HasHand = hand is not null,
      RouteComplete = game.Me?.Goal?.RouteComplete == true,
      CanPutBack = turn.CanPutBack,
      Seeding = turn.Seeding,
      MustDiscard = turn.MustDiscard,
      Trip = turn.Trip is not null,
      HasOpenSlots = turn.OpenSlots?.Count is not (null or 0),
      Destination = turn.Destination is not null,
    });

    var route = turn.Trip is not null ? (turn.Trip.Kind == RouteDeckKind.Trail ? "trail" : "journey") : null;
    var name = hand is not null ? GameGeo.GamePlaceInfo(game, hand).Name : "";
    var pile = turn.FirstEmptyPile == -1 ? "any pile" : $"Discard {turn.FirstEmptyPile + 1}";
    string TripWhere() {
      var where = turn.Trip is not null && hand is not null ? TripRules.TripKind(turn.Trip, hand) : null;
      return !string.IsNullOrEmpty(where) ? $" ({where})" : "";
    }
    TurnStatusState Mine(string shortText, string longText) => new TurnStatusState { Text = @short ? shortText : longText, State = StatusState.Mine };

    switch (phase) {
      case TurnPhase.IWon:
        return new TurnStatusState { Text = !string.IsNullOrEmpty(route) ? $"{(route == "trail" ? "Trail" : "Journey")} complete. You win!" : "Route complete. You win!", State = StatusState.Won };
      case TurnPhase.OtherWon: {
        var winnerName = game.Players.At(winner)?.Name ?? "Someone";
        return new TurnStatusState {
          Text = @short ? $"{winnerName} wins!" : $"{winnerName} {(!string.IsNullOrEmpty(route) ? $"finished the {route}" : "completed their route")} and wins!",
          State = StatusState.Won,
        };
      }
      case TurnPhase.ChoosingGoal:
        return new TurnStatusState {
          Text = @short ? "Pack first: keep a goal" : "Pack your guidebook: keep one of your three goals before you draw.",
          State = turn.MyTurn ? StatusState.Mine : StatusState.Waiting,
        };
      case TurnPhase.RouteDoneGoalUnmet:
        return Mine("Route complete, goal not met", "Your route is complete, but it doesn't meet your goal yet. Draw, and keep working on it.");
      case TurnPhase.OthersTurn: {
        var current = game.Players.At(game.CurrentPlayerIndex)?.Name ?? "Someone";
        return new TurnStatusState { Text = $"{current} is playing…", State = StatusState.Waiting };
      }
      case TurnPhase.DrawOrPutBack:
        return Mine("Your turn: draw, or put a tile back", "Your turn. Your route can no longer be finished: draw, or put one of your placed tiles back on a pile.");
      case TurnPhase.DrawToSeed:
        return Mine("Your turn: draw a tile", "Your turn. Draw a tile to fill an empty stop on your route.");
      case TurnPhase.Draw:
        return Mine("Your turn: draw a tile", "Your turn. Draw from the deck or take the top of a discard pile.");
      case TurnPhase.PlaceSeed:
        return Mine($"Place {name} in an empty stop", $"Place {name} in an empty stop on your route{(turn.Destination is not null ? " that it fits" : "")}.");
      case TurnPhase.MustDiscard:
        return Mine($"Discard {name} to end turn", $"Discard {name} onto {pile} to end your turn.");
      case TurnPhase.TripNoSlot:
        return Mine($"{name} fits no slot: discard it", $"{name}{TripWhere()} fits none of your open slots now. Discard it onto {pile} to end your turn.");
      case TurnPhase.TripPlace:
        return Mine($"Place {name} or discard it", $"{name}{TripWhere()}. Place it in a lit slot, where it stays, or discard it.");
      case TurnPhase.DestinationPlace:
        return Mine($"Place {name} or discard it", $"{name} {DestinationRules.FitsWhere(turn.Destination!, hand!)}. Swap it into a lit slot, or discard it.");
      case TurnPhase.Swap:
        return Mine($"Place {name} or discard it", $"Swap {name} into a stop on your route, or discard it.");
      default: {
        var unhandled = phase;
        throw new InvalidOperationException($"No status for turn phase {unhandled}");
      }
    }
  }
}
