namespace GeographyGame.Client.Play.Hooks;

/// <summary>Runs one player action. Null when it failed, or when another one is still running.</summary>
public delegate Task<Game?> RunAction(Func<GameApi, Task<Game>> action);

/// <summary>What the game page's parts share: the game as this player sees it, its feed, and how to play.</summary>
public sealed record GameSessionValue(Game Game, IReadOnlyList<ActivityEvent> Log, bool Busy, RunAction Run);

public sealed partial class GameSessionContext : Context<GameSessionValue?> {
  public static GameSessionValue? Default => null;
}
