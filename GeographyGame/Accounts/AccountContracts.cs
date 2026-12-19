using GeographyGame.Games;
using System.Text.Json.Serialization;

namespace GeographyGame;

public enum GameResult
{
    /// <summary>Not started yet: waiting for players.</summary>
    Waiting,
    Playing,
    Won,
    Lost,
    /// <summary>The player left before the game ended.</summary>
    Left,
}

/// <param name="Turns">Tiles the player drew: their turns in that game.</param>
/// <param name="Mode">Grand Tour or Free play; only Grand Tour games count towards the stats and stamps.</param>
public record AccountGame(string Id, TileSet TileSet, [property: JsonConverter(typeof(JsonStringEnumConverter<GameResult>))] GameResult Result, int Players, int Turns, DateTime LastActiveOn, GameMode Mode);

/// <summary>Finished Grand Tour games and wins on one deck: its stamp in the passport.</summary>
public record AccountStamp(TileSet TileSet, int Played, int Won);

/// <param name="Username">The login name, or null for a guest who hasn't signed up.</param>
/// <param name="Played">Finished Grand Tour games the player was still in at the end (wins and losses).</param>
/// <param name="Achievements">Earned from the same games as the stamps.</param>
public record AccountView(
    string Name,
    string Color,
    DateTime Since,
    string? Username,
    int Played,
    int Won,
    AccountStamp[] Stamps,
    AccountGame[] Games,
    AchievementsView Achievements);

public record AccountProfileRequest(string? Name, string? Color);
public record AccountCredentials(string? Username, string? Password);
public record AccountPasswordChange(string? Current, string? Password);

/// <summary>The player a browser plays as after signing up or logging in: the same shape as /api/me, plus the username.</summary>
public record SignedInAccount(Guid UserId, string Name, string Color, string Username);
