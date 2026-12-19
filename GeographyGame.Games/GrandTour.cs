namespace GeographyGame.Games;

/// <summary>
/// The Grand Tour: progression over the decks (design/grand-tour-mockup.html). The six continents are open to everyone.
/// Every other deck needs a visa from each of its parents, and a parent gives its visa once the player has won a
/// Grand Tour game on it. A planned parent can't be won yet, so until it's built the decks under it keep the visa it
/// would need itself: Los Angeles sits under the planned USA, so a win on North America opens it.
/// </summary>
public static class GrandTour
{
    /// <summary>Every deck in display order: continents, built decks, planned decks, then trails and journeys.</summary>
    public static IReadOnlyList<TourDeck> Decks { get; } = GrandTourTree.Decks;

    private static readonly Dictionary<string, TourDeck> byId = Decks.ToDictionary(d => d.Id);
    private static readonly Dictionary<TileSet, TourDeck> byTileSet = Decks.Where(d => d.TileSet is not null).ToDictionary(d => d.TileSet!.Value);

    /// <summary>The six continents, always open.</summary>
    public static IReadOnlyList<TourDeck> Continents { get; } = [.. Decks.Where(d => d.Kind == TourDeckKind.Continent)];

    public static TourDeck? For(TileSet tileSet) => byTileSet.GetValueOrDefault(tileSet);

    public static TourDeck? For(string id) => byId.GetValueOrDefault(id);

    /// <summary>Whether the player holds a visa for the deck, given whether they have won on each built deck.</summary>
    public static bool HasVisa(TourDeck deck, Func<TileSet, bool> won) =>
        deck.Kind == TourDeckKind.Continent || deck.Parents.All(p => OpensChildren(byId[p], won));

    private static bool OpensChildren(TourDeck deck, Func<TileSet, bool> won) =>
        deck.TileSet is { } tileSet ? won(tileSet) : HasVisa(deck, won);

    /// <summary>
    /// The built decks a player must win on to get the deck's visa, a planned parent standing in for its own
    /// requirement. Empty for a continent.
    /// </summary>
    public static IReadOnlyList<TourDeck> Requirement(TourDeck deck) =>
        deck.Kind == TourDeckKind.Continent
            ? []
            : [.. deck.Parents.Select(p => byId[p]).SelectMany(p => p.Planned ? Requirement(p) : [p]).Distinct()];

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
}
