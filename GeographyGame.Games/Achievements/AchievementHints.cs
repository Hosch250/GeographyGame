using GeographyGame.Games.Decks;

namespace GeographyGame.Games.Achievements;

public sealed record DawnPair(TileSet TileSet, string Morning, string Evening);

public sealed record AchievementHints(TileSet[] EarlyBird, TileSet[] NightOwl, DawnPair[] DawnToDusk);

public sealed partial class AchievementBook
{
    private static IEnumerable<DestinationDeck> Today => DestinationDecks.All.Where(d => !GrandTour.IsThen(d.TileSet));

    /// <summary>
    /// Where the trip achievements can be earned, from the deck data: decks with two or more morning-only places (Early
    /// bird) or evening-only places (Night owl), and for Dawn to dusk a morning-only place that borders an
    /// evening-only one in each deck that has such a pair. Today's decks only: the client doesn't show the past yet.
    /// </summary>
    public static AchievementHints Hints { get; } = new(
        [.. Today.Where(d => d.AmOnlyCodes.Count >= 2).Select(d => d.TileSet)],
        [.. Today.Where(d => d.PmOnlyCodes.Count >= 2).Select(d => d.TileSet)],
        [.. Today.SelectMany(d => d.DistinctTiles
            .Where(am => d.AmOnlyCodes.Contains(am.ISO))
            .SelectMany(am => d.DistinctTiles.Where(pm => d.PmOnlyCodes.Contains(pm.ISO) && am.BordersISOs.Contains(pm.ISO)).Select(pm => new DawnPair(d.TileSet, am.Name, pm.Name)))
            .Take(1))]);
}
