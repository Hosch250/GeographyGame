namespace GeographyGame.Client.Play.Pieces.Hint;

public static class HandSourceHook {
  /// <summary>Where the tile in hand came from, read from the latest of your own draws in the activity.</summary>
  public static string UseHandSource() {
    var game = GameSessionHook.UseGame();
    var meIndex = game.Players.FindIndex(p => p.IsMe);
    var draw = game.Activity.Reverse().FirstOrDefault(a => a.Player == meIndex && (a.Type == ActivityType.DrewFromDeck || a.Type == ActivityType.TookFromDiscard));
    if (draw?.Type == ActivityType.TookFromDiscard && draw.Pile is not null) {
      return $"You took it from Discard {draw.Pile.Value + 1}";
    }
    return draw?.Type == ActivityType.DrewFromDeck ? "You drew it from the deck" : "In hand";
  }
}
