namespace GeographyGame.Client.Home.Tours;

/// <summary>Where a deck stands for the player: played, playable, waiting on a visa, or in Free play, which needs none.</summary>
public enum DeckStanding { Stamped, Open, Locked, Free }

public static class DeckStandings {
  /// <summary>The standing's name in the page's CSS.</summary>
  public static string Slug(this DeckStanding standing) => standing switch {
    DeckStanding.Stamped => "stamped",
    DeckStanding.Open => "open",
    DeckStanding.Locked => "locked",
    _ => "free",
  };
}
