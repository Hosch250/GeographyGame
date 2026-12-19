using GeographyGame.Games.Decks;

namespace GeographyGame.Games.Achievements;

public sealed record DawnPair(TileSet TileSet, string Morning, string Evening);

public sealed record AchievementHints(TileSet[] EarlyBird, TileSet[] NightOwl, DawnPair[] DawnToDusk);

public sealed partial class AchievementBook
{
    /// <summary>
    /// Where the trip achievements can be earned, from the deck data: decks with two or more morning-only places (Early
    /// bird) or evening-only places (Night owl), and for Dawn to dusk a morning-only place that borders an
    /// evening-only one in each deck that has such a pair.
    /// </summary>
    public static AchievementHints Hints { get; } = new(
        [.. DestinationDecks.All.Where(d => d.AmOnlyCodes.Count >= 2).Select(d => d.TileSet)],
        [.. DestinationDecks.All.Where(d => d.PmOnlyCodes.Count >= 2).Select(d => d.TileSet)],
        [.. DestinationDecks.All.SelectMany(d => d.DistinctTiles
            .Where(am => d.AmOnlyCodes.Contains(am.ISO))
            .SelectMany(am => d.DistinctTiles.Where(pm => d.PmOnlyCodes.Contains(pm.ISO) && am.BordersISOs.Contains(pm.ISO)).Select(pm => new DawnPair(d.TileSet, am.Name, pm.Name)))
            .Take(1))]);
}
