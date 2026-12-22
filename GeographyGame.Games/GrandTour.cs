namespace GeographyGame.Games;

/// <summary>
/// The Grand Tour: progression over the decks (design/grand-tour-mockup.html). It has two trees that never give each
/// other visas: today's world (<see cref="Decks"/>) and the past (<see cref="Then"/>, design/historical-geography.md).
/// <para>
/// Today's six continents are open to everyone. Every other deck needs a visa from each of its parents, and a parent
/// gives its visa once the player has won a Grand Tour game on it. A planned parent can't be won yet, so until it's
/// built the decks under it keep the visa it would need itself: Los Angeles sits under the planned USA, so a win on
/// North America opens it.
/// </para>
/// <para>
/// The past's continents are only regions: they group the decks and give no visas. A deck with no history deck above
/// it is a starting deck, open to everyone; the rest follow the same rules inside the past.
/// </para>
/// </summary>
public static class GrandTour
{
    private static readonly TourTree now = new(GrandTourTree.Decks);
    private static readonly TourTree then = new(HistoryTree.Decks);

    /// <summary>Today's decks in display order: continents, built decks, planned decks, then trails and journeys.</summary>
    public static IReadOnlyList<TourDeck> Decks => now.Decks;

    /// <summary>The past's decks in display order: the regions, then each region's empires, cities, trails and journeys.</summary>
    public static IReadOnlyList<TourDeck> Then => then.Decks;

    private static readonly Dictionary<TileSet, TourDeck> byTileSet = Decks.Concat(Then)
        .Where(d => d.TileSet is not null).ToDictionary(d => d.TileSet!.Value);

    /// <summary>Today's six continents, always open.</summary>
    public static IReadOnlyList<TourDeck> Continents { get; } = [.. Decks.Where(d => d.Kind == TourDeckKind.Continent)];

    /// <summary>The deck in either tree.</summary>
    public static TourDeck? For(TileSet tileSet) => byTileSet.GetValueOrDefault(tileSet);

    /// <summary>Today's deck with the id.</summary>
    public static TourDeck? For(string id) => now.For(id);

    /// <summary>The past's deck with the id.</summary>
    public static TourDeck? ForThen(string id) => then.For(id);

    /// <summary>Whether the deck is in the past's tree.</summary>
    public static bool IsThen(TileSet tileSet) => For(tileSet)?.Era == TourEra.Then;

    private static TourTree TreeOf(TourDeck deck) => deck.Era == TourEra.Then ? then : now;

    /// <summary>Whether the player holds a visa for the deck, given whether they have won on each built deck.</summary>
    public static bool HasVisa(TourDeck deck, Func<TileSet, bool> won) => TreeOf(deck).HasVisa(deck, won);

    /// <summary>
    /// The built decks a player must win on to get the deck's visa, a planned parent standing in for its own
    /// requirement. Empty for a continent, a region and a starting deck.
    /// </summary>
    public static IReadOnlyList<TourDeck> Requirement(TourDeck deck) => TreeOf(deck).Requirement(deck);

    /// <summary>
    /// Whether a Grand Tour game on the deck may be started or joined: with a visa, or on a deck the player has already
    /// played (a visa, once used, is never taken away).
    /// </summary>
    public static bool CanPlay(TileSet tileSet, Func<TileSet, bool> won, Func<TileSet, bool> played) =>
        played(tileSet) || For(tileSet) is not { } deck || HasVisa(deck, won);

    /// <summary>Why a Grand Tour game on the deck can't be played: "Win a game on Peru to get a visa for Cusco."</summary>
    public static string VisaNeeded(TileSet tileSet, Func<TileSet, bool> won)
    {
        var deck = For(tileSet)!;
        var missing = Requirement(deck).Where(p => !won(p.TileSet!.Value)).Select(p => p.Name).ToList();
        var names = missing.Count > 1 ? $"{string.Join(", ", missing[..^1])} and {missing[^1]}" : missing.FirstOrDefault() ?? "its parent deck";
        return $"Win a game on {names} to get a visa for {deck.Name}.";
    }

    /// <summary>One tree's visa rules. Parents are looked up in the same tree, so neither tree opens the other's decks.</summary>
    private sealed class TourTree(IReadOnlyList<TourDeck> decks)
    {
        private readonly Dictionary<string, TourDeck> byId = decks.ToDictionary(d => d.Id);

        public IReadOnlyList<TourDeck> Decks => decks;

        public TourDeck? For(string id) => byId.GetValueOrDefault(id);

        /// <summary>The parents that can give a visa: every parent but a region.</summary>
        private IEnumerable<TourDeck> Gates(TourDeck deck) =>
            deck.Parents.Select(p => byId[p]).Where(p => p.Kind != TourDeckKind.Region);

        public bool HasVisa(TourDeck deck, Func<TileSet, bool> won) =>
            deck.Kind is TourDeckKind.Continent or TourDeckKind.Region || Gates(deck).All(p => OpensChildren(p, won));

        private bool OpensChildren(TourDeck deck, Func<TileSet, bool> won) =>
            deck.TileSet is { } tileSet ? won(tileSet) : HasVisa(deck, won);

        public IReadOnlyList<TourDeck> Requirement(TourDeck deck) =>
            deck.Kind is TourDeckKind.Continent or TourDeckKind.Region
                ? []
                : [.. Gates(deck).SelectMany(p => p.Planned ? Requirement(p) : [p]).Distinct()];
    }
}
