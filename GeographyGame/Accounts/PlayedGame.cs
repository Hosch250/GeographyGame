using GeographyGame.Games;

namespace GeographyGame;

/// <summary>One game a player joined, as the account page and the Grand Tour see it.</summary>
/// <param name="Private">Whether the game is private now: a friend's profile leaves it out.</param>
public sealed record PlayedGame(Guid Id, TileSet TileSet, GameMode Mode, GameResult Result, int Players, int Turns, DateTime LastActiveOn, bool Private = false);
