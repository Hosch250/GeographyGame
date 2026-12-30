namespace GeographyGame.Client.Play.Pieces.Hint;

public static class HintText {
  /// <summary>What to do next, in a sentence; `compact` is short enough for the mobile action bar.</summary>
  public static string Instruction(Turn turn, bool compact) {
    if (turn.Finished) {
      return compact ? "Game over" : "The game is over.";
    }
    if (!turn.MyTurn) {
      return compact ? "Waiting…" : "Wait for your turn.";
    }
    if (turn.Hand is null && turn.CanPutBack) {
      return compact
        ? "Route can't be finished: draw, or tap a placed tile to put it back"
        : "Your route can no longer be finished. Draw as usual, or click one of your placed tiles to put it back on a pile in place of your turn.";
    }
    if (turn.Hand is null && turn.CanDraw && turn.Weather is not null && turn.Weather.Player == turn.MeIndex) {
      // weather is played the moment it's drawn, so the hand is still empty: say so, or the draw looks lost
      var tile = turn.Weather.Tile;
      var day = turn.Weather.Day;
      return compact
        ? $"You drew {tile.Name}: day {day} locked. Draw again"
        : $"You drew {tile.Name}: it locks day {day} for everyone until your next turn. Draw again.";
    }
    if (turn.Hand is null) {
      return compact ? "Draw from the deck, or tap a discard to look" : "Draw a tile to start your turn.";
    }
    if (turn.Trip is not null) {
      return turn.OpenSlots?.Count is not (null or 0)
        ? compact
          ? "Tap a lit slot (it stays put) or a discard"
          : "Place it in a lit slot, where it stays for good, or discard it onto a pile."
        : compact
          ? "Fits no open slot: discard it"
          : "It fits none of your open slots now. Discard it to end your turn.";
    }
    if (turn.Seeding) {
      return compact ? "Tap an empty stop" : "Place it in an empty stop.";
    }
    if (turn.MustDiscard) {
      return compact ? "Discard to end turn" : "Discard to end your turn.";
    }
    if (turn.Destination is not null) {
      // a tile always fits some slot, but it may not help: discarding it is the other choice
      return compact ? "Tap a lit slot or a discard" : "Swap it into a lit slot, or discard it onto a pile.";
    }
    return compact ? "Tap a stop to swap" : "Swap into a stop, or discard.";
  }

  /// <summary>What kind of slot a tile takes: the day kind in a city or country game, the slot kind and stage or leg on a trip.</summary>
  public static string? KindOf(Turn turn, Tile tile) {
    if (turn.Trip is not null) {
      return TripRules.TripKind(turn.Trip, tile);
    }
    return turn.Destination is not null ? DestinationRules.FitsWhere(turn.Destination, tile) : null;
  }
}
