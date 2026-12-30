using GeographyGame.Client.Play;

namespace GeographyGame.Client.Tests.Play;

public class TurnPhaseTests {
  /// <summary>My turn in a continent game, tile in hand, nothing special going on.</summary>
  private static readonly TurnFacts Base = new() {
    Finished = false, IWon = false, ChoosingGoal = false, MyTurn = true, HasHand = true, RouteComplete = false,
    CanPutBack = false, Seeding = false, MustDiscard = false, Trip = false, HasOpenSlots = false, Destination = false,
  };

  private static void Is(TurnPhase phase, TurnFacts facts) => Assert.Equal(phase, TurnPhases.PhaseOf(facts));

  [Fact]
  public void Finished_who_won() {
    Is(TurnPhase.IWon, Base with { Finished = true, IWon = true });
    Is(TurnPhase.OtherWon, Base with { Finished = true, IWon = false });
  }

  [Fact]
  public void Finished_comes_before_everything_else() {
    Is(TurnPhase.OtherWon, Base with { Finished = true, ChoosingGoal = true, MyTurn = false, MustDiscard = true });
  }

  [Fact]
  public void Choosing_a_goal_on_my_turn_or_not() {
    Is(TurnPhase.ChoosingGoal, Base with { ChoosingGoal = true });
    Is(TurnPhase.ChoosingGoal, Base with { ChoosingGoal = true, MyTurn = false });
  }

  [Fact]
  public void Choosing_a_goal_comes_before_a_completed_route() {
    Is(TurnPhase.ChoosingGoal, Base with { ChoosingGoal = true, HasHand = false, RouteComplete = true });
  }

  [Fact]
  public void Route_complete_without_the_goal_only_on_my_turn_before_drawing() {
    Is(TurnPhase.RouteDoneGoalUnmet, Base with { HasHand = false, RouteComplete = true });
    Is(TurnPhase.Swap, Base with { HasHand = true, RouteComplete = true });
    Is(TurnPhase.OthersTurn, Base with { MyTurn = false, HasHand = false, RouteComplete = true });
  }

  [Fact]
  public void Someone_else_s_turn() {
    Is(TurnPhase.OthersTurn, Base with { MyTurn = false });
    Is(TurnPhase.OthersTurn, Base with { MyTurn = false, HasHand = false, CanPutBack = true });
  }

  [Fact]
  public void No_tile_in_hand_put_back_seed_or_draw() {
    Is(TurnPhase.DrawOrPutBack, Base with { HasHand = false, CanPutBack = true });
    Is(TurnPhase.DrawToSeed, Base with { HasHand = false, Seeding = true });
    Is(TurnPhase.Draw, Base with { HasHand = false });
  }

  [Fact]
  public void Putting_back_comes_before_seeding() {
    Is(TurnPhase.DrawOrPutBack, Base with { HasHand = false, CanPutBack = true, Seeding = true });
  }

  [Fact]
  public void Tile_in_hand_while_seeding() {
    Is(TurnPhase.PlaceSeed, Base with { Seeding = true });
  }

  [Fact]
  public void Seeding_comes_before_having_to_discard() {
    Is(TurnPhase.PlaceSeed, Base with { Seeding = true, MustDiscard = true });
  }

  [Fact]
  public void Must_discard_even_in_a_trip_game() {
    Is(TurnPhase.MustDiscard, Base with { MustDiscard = true });
    Is(TurnPhase.MustDiscard, Base with { MustDiscard = true, Trip = true, HasOpenSlots = true });
  }

  [Fact]
  public void Trip_games_an_open_slot_or_none() {
    Is(TurnPhase.TripPlace, Base with { Trip = true, HasOpenSlots = true });
    Is(TurnPhase.TripNoSlot, Base with { Trip = true, HasOpenSlots = false });
  }

  [Fact]
  public void A_trip_comes_before_a_destination() {
    Is(TurnPhase.TripPlace, Base with { Trip = true, HasOpenSlots = true, Destination = true });
  }

  [Fact]
  public void Destination_and_continent_games() {
    Is(TurnPhase.DestinationPlace, Base with { Destination = true });
    Is(TurnPhase.Swap, Base);
  }
}
