using GeographyGame.Games;

namespace GeographyGame;

/// <summary>One game a player joined, as the account page and the Grand Tour see it.</summary>
public sealed record PlayedGame(Guid Id, TileSet TileSet, GameMode Mode, GameResult Result, int Players, int Turns, DateTime LastActiveOn);
