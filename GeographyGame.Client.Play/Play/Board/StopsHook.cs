namespace GeographyGame.Client.Play.Board;

/// <summary>One route position as the route's variants draw it.</summary>
public sealed record StopView {
  public Tile? Tile { get; init; }
  public required bool Target { get; init; }
  public Action? OnClick { get; init; }
  /// <summary>Borders the tile in hand or the previewed discard.</summary>
  public required bool Borders { get; init; }
  /// <summary>Destination games: the tile in hand or the previewed discard can't go in this slot.</summary>
  public required bool Misfit { get; init; }
  /// <summary>"Day 3 AM", or "Stop 4" in a continent game.</summary>
  public required string Label { get; init; }
  /// <summary>Trails and journeys: the slot's day is locked by the weather.</summary>
  public required bool Locked { get; init; }
  /// <summary>Trails and journeys: the route is stuck and this placed tile can go back on a pile.</summary>
  public required bool Returnable { get; init; }
  /// <summary>A replay: the move being shown just placed this tile.</summary>
  public required bool Moved { get; init; }
  /// <summary>Goal games: the tile counts toward your goal.</summary>
  public required bool Counts { get; init; }
}

/// <summary>A replay: the stop the move being shown just placed a tile in, on the route drawn inside it.</summary>
public sealed partial class MovedStopContext : Context<int?> {
  public static int? Default => null;
}

public static class StopsHook {
  /// <summary>
  /// Trails and journeys: the empty slots a tile could go in now, as the server worked them out: the tile in hand's, or a
  /// previewed discard's (by its pile). Null when the server hasn't said (another player's turn, a replay, a continent or
  /// destination game).
  /// </summary>
  public static IReadOnlyList<int>? TripOpenSlots(Turn turn, Tile tile, int? pile) {
    if (turn.Trip is null) return null;
    if (pile is not null) return turn.PileOpenSlots?[pile.Value] ?? null;
    return tile == turn.Hand && turn.MyTurn ? turn.OpenSlots : null;
  }

  /// <summary>
  /// Whether a tile's link to the placed stop at `i` is any use. On a trail or journey a tile only goes in an empty slot,
  /// so the link counts only when one of the empty slots beside the stop is open to it (not filled, of the right kind, in
  /// stage order, and leaving the route finishable). Elsewhere any link counts: tiles swap into filled stops.
  /// </summary>
  public static bool LinkCounts(Turn turn, Tile tile, int i, IReadOnlyList<int>? open) {
    var stop = turn.Route[i];
    if (stop is null || !tile.BordersISOs.Contains(stop.Iso)) return false;
    if (turn.Trip is null) return true;
    return open is not null && (open.Contains(i - 1) || open.Contains(i + 1));
  }

  /// <summary>The Tile states a stop shows.</summary>
  public static IReadOnlyList<TileState?> StopStates(StopView s) => [
    (s.Target ? TileState.Target : null),
    (s.Borders ? TileState.Borders : null),
    (s.Misfit ? TileState.Misfit : null),
    (s.Locked ? TileState.Locked : null),
    (s.Returnable ? TileState.Can : null),
    (s.Moved ? TileState.Moved : null),
    (s.Counts ? TileState.Goal : null),
  ];

  /// <summary>
  /// How each route position looks and what clicking it does: the tile you hold, or the discard top you are previewing,
  /// lights up the stops it borders and dims the slots it can't fill.
  /// </summary>
  public static Func<int, StopView> UseStops() {
    var turn = TurnHook.UseTurn();
    var gameActions = GameActionsHook.UseGameActions();
    var swap = gameActions.Swap;
    var putBack = gameActions.PutBack;
    var route = turn.Route;
    var hand = turn.Hand;
    var slots = turn.Slots;
    var trip = turn.Trip;
    var weather = turn.Weather;
    var peek = PeekHook.UsePeek().Peek;
    var focus = hand ?? peek?.Tile ?? null;
    var focusOpen = focus is not null ? TripOpenSlots(turn, focus, hand is not null ? (int?)null : (peek?.Pile ?? null)) : null;
    var moved = MovedStopContext.Use();
    var counting = turn.GoalCounting;

    return i => {
      var tile = route[i];
      var target = turn.SuggestAt(i);
      var placeable = turn.CanPlaceAt(i);
      var returnable = (tile is not null && turn.CanPutBack);
      // trails and journeys: the tile in hand or a previewed discard dims every slot the server says it can't go in;
      // without the server's word, the slots of the wrong kind
      var tripMisfit = (trip is not null && focus is not null && tile is null && (focusOpen is not null ? !focusOpen.Contains(i) : !TripRules.TripKindFits(trip, focus, i)));
      return new StopView {
        Tile = tile,
        Target = target,
        OnClick = placeable ? () => _ = swap(i) : returnable ? () => _ = putBack(i, turn.DiscardTarget ?? DrawFrom.Discard1) : null,
        Borders = (focus is not null && LinkCounts(turn, focus, i, focusOpen)),
        Misfit = trip is not null ? tripMisfit : (focus is not null && slots is not null && !turn.FitsAt(focus, i)),
        Label = trip is not null ? (tile is not null ? TripRules.TripLabel(trip, i) : TripRules.SlotHint(trip, i)) : slots is not null ? DestinationRules.SlotLabel(slots, i) : $"Stop {i + 1}",
        Locked = (trip is not null && weather is not null && trip.Slots[i]?.Day == weather.Day),
        Returnable = returnable,
        Moved = moved == i,
        Counts = (tile is not null && counting?.Contains(tile.Iso) == true),
      };
    };
  }
}
