using System.Text.Json;

namespace GeographyGame.Games;

/// <summary>One thing a player did, as stored: who did it, what kind of event it is, and its data as JSON.</summary>
public record GameEvent(Guid PlayerId, GameEventType Type, JsonDocument Data);

public enum GameEventType
{
    CreateGame = 1,
    PlayerJoin = 2,
    PlayerLeave = 3,
    DrawTile = 4,
    PlayTile = 5,
    DiscardTile = 6,
    ChangeName = 7,
    StartGame = 8,
    ChooseTemplate = 9,
    ReturnTile = 10,
    SetPrivacy = 11,
    SetGoals = 12,
    ChooseGoal = 13,
}
