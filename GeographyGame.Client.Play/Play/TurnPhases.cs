namespace GeographyGame.Client.Play;

/// <summary>What the player can do now, or what they wait for: each has its own status message.</summary>
public enum TurnPhase {
  IWon,
  OtherWon,
  ChoosingGoal,
  RouteDoneGoalUnmet,
  OthersTurn,
  DrawOrPutBack,
  DrawToSeed,
  Draw,
  PlaceSeed,
  MustDiscard,
  TripNoSlot,
  TripPlace,
  DestinationPlace,
  Swap,
}

/// <summary>The facts the phase depends on, taken from the game and `useTurn`.</summary>
public sealed record TurnFacts {
  public required bool Finished { get; init; }
  /// <summary>Finished games: whether the winner is this player.</summary>
  public required bool IWon { get; init; }
  public required bool ChoosingGoal { get; init; }
  public required bool MyTurn { get; init; }
  public required bool HasHand { get; init; }
  /// <summary>Goal games: whether my route is complete (whether or not it meets the goal).</summary>
  public required bool RouteComplete { get; init; }
  public required bool CanPutBack { get; init; }
  public required bool Seeding { get; init; }
  public required bool MustDiscard { get; init; }
  /// <summary>Whether the game is played on a trail or journey.</summary>
  public required bool Trip { get; init; }
  /// <summary>Route games: whether the tile in hand fits any open slot.</summary>
  public required bool HasOpenSlots { get; init; }
  /// <summary>Whether the game is played to a destination.</summary>
  public required bool Destination { get; init; }
}

public static class TurnPhases {
  /// <summary>Which status message applies. The order of the checks is the order of priority.</summary>
  public static TurnPhase PhaseOf(TurnFacts f) {
    if (f.Finished) return f.IWon ? TurnPhase.IWon : TurnPhase.OtherWon;
    if (f.ChoosingGoal) return TurnPhase.ChoosingGoal;
    if (f.MyTurn && !f.HasHand && f.RouteComplete) return TurnPhase.RouteDoneGoalUnmet;
    if (!f.MyTurn) return TurnPhase.OthersTurn;
    if (!f.HasHand) return f.CanPutBack ? TurnPhase.DrawOrPutBack : f.Seeding ? TurnPhase.DrawToSeed : TurnPhase.Draw;
    if (f.Seeding) return TurnPhase.PlaceSeed;
    if (f.MustDiscard) return TurnPhase.MustDiscard;
    if (f.Trip) return f.HasOpenSlots ? TurnPhase.TripPlace : TurnPhase.TripNoSlot;
    return f.Destination ? TurnPhase.DestinationPlace : TurnPhase.Swap;
  }
}
