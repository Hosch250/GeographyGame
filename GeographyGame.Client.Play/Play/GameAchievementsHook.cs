namespace GeographyGame.Client.Play;

public static class GameAchievementsHook {
  /// <summary>
  /// The achievements a finished Grand Tour game earned the player, fetched once per game; `onDone` runs straight away
  /// when there's nothing to show.
  /// </summary>
  public static (GameAchievements? result, Action clear) UseGameAchievements(Game game, Action onDone) {
    var me = UserHook.UseUser().Me;
    var (result, setResult) = UseState<GameAchievements?>(null);
    var asked = UseRef(false);
    var ended = game.GameState == GameState.Finished && game.WinningPlayerIndex is not null;
    var applies = ended && game.Players.Any(p => p.IsMe) && game.Mode == GameMode.GrandTour;

    UseEffect(async () => {
      if (!ended || asked.Current) return;
      asked.Current = true;
      var earned = applies && me is not null ? await Load(game.Id) : null;
      if (earned is null) onDone();
      else setResult(earned);
    }, [ended, applies, me, game.Id, onDone]);

    return (result, UseCallback(() => setResult(null), Deps.Once));
  }

  /// <summary>Null when this browser has already shown them, when they can't load, or when nothing is earned or under way.</summary>
  private static async Task<GameAchievements?> Load(string gameId) {
    var seenKey = $"achievements-seen-{gameId}";
    if (Saved.Get(seenKey) is not null) return null;
    try {
      var loaded = await GameAchievements.Get(gameId);
      Saved.Set(seenKey, "1");
      return loaded.Earned.Count > 0 || loaded.Nearly is not null ? loaded : null;
    } catch (Exception) {
      return null;
    }
  }
}
