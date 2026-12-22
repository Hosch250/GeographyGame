namespace GeographyGame.Games.Achievements;

/// <summary>
/// Secret: Bridge to nowhere, for discarding the tile that would have won; Snowed in, for winning a trail or journey
/// in which a weather tile locked a day.
/// </summary>
internal sealed class SecretRule : AchievementRule
{
    public override void See(FinishedGame g, AchievementBook book)
    {
        if (g.Me.DiscardedWinner is { } bridge)
        {
            book.Earn(g, "bridge", $"You discarded {bridge.Name}");
        }
        if (g.Won && g.Game.Game.Activity.FirstOrDefault(a => a.Type == ActivityType.WeatherStruck) is { } weather)
        {
            book.Earn(g, "snowedin", $"{weather.Tile?.Name ?? "The weather"} locked day {weather.Stop} on {g.Deck}");
        }
    }
}
