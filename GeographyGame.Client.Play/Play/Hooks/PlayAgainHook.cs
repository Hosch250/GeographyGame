namespace GeographyGame.Client.Play.Hooks;

public static class PlayAgainHook {
  /// <summary>Starts a new game on the same deck and mode, private if this one was and with goal cards if it had them, and goes to its waiting room.</summary>
  public static (Func<Task> playAgain, bool starting) UsePlayAgain(int tileSet, GameMode mode, bool isPrivate = false, bool goals = false) {
    var me = UserHook.UseUser().Me;
    var navigation = Routing.UseNavigation();
    var (starting, setStarting) = UseState(false);

    var playAgain = UseCallback(async () => {
      if (me is null || starting) return;
      setStarting(true);
      try {
        var next = await new GamesApi(me.UserId).CreateGame(tileSet, mode, isPrivate, goals);
        navigation.To($"/{next.Id}");
      } catch (Exception) {
        // the deck may need a visa this player doesn't hold any more; the lobby says why
        navigation.To("/");
      } finally {
        setStarting(false);
      }
    }, [me, starting, tileSet, mode, isPrivate, goals, navigation]);

    return (playAgain, starting);
  }
}
