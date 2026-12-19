namespace GeographyGame.Games.Achievements;

/// <summary>Secret: Bridge to nowhere, for discarding the tile that would have won.</summary>
internal sealed class SecretRule : AchievementRule
{
    public override void See(FinishedGame g, AchievementBook book)
    {
        if (g.Me.DiscardedWinner is { } bridge)
        {
            book.Earn(g, "bridge", $"You discarded {bridge.Name}");
        }
    }
}
