namespace GeographyGame.Games;

/// <summary>A move or request that breaks the rules of the game. Maps to HTTP 400.</summary>
public class GameRuleException(string message) : Exception(message);

/// <summary>The requested game does not exist. Maps to HTTP 404.</summary>
public class GameNotFoundException(string gameId) : Exception($"Game '{gameId}' was not found");
