namespace GeographyGame.Games.Goals;

/// <summary>
/// Deals each player three goal cards to choose from (design/guidebook-goal-cards.md, Dealing):
/// three different families and three different facts in each offer, no card offered to two players, and at least one
/// card in each offer that 30% or more of random winning routes meet. The caller stores the deal in the start event,
/// so replays never deal again.
/// </summary>
public static class GoalDeal
{
    public const int OfferSize = 3;
    public const double ComfortableRate = 30;

    /// <summary>The card ids offered to each of <paramref name="players"/>, in seat order.</summary>
    public static string[][] Deal(TileSet tileSet, int players, Random random)
    {
        var pool = GoalCards.For(tileSet);
        if (pool.Count == 0) throw new InvalidOperationException($"{tileSet} has no goal cards.");

        // Random picks almost always succeed first time; the retries only matter on a small pool with many players.
        for (var attempt = 0; attempt < 200; attempt++)
        {
            var used = new HashSet<string>();
            var offers = new List<string[]>();
            foreach (var _ in Enumerable.Range(0, players))
            {
                if (Offer(pool.Where(g => !used.Contains(g.Id)).ToArray(), random) is not { } offer) break;
                offers.Add([.. offer.Select(g => g.Id)]);
                used.UnionWith(offer.Select(g => g.Id));
            }
            if (offers.Count == players) return [.. offers];
        }
        throw new InvalidOperationException($"Couldn't deal goals to {players} players on {tileSet}.");
    }

    private static DeckGoal[]? Offer(DeckGoal[] cards, Random random)
    {
        var comfortable = cards.Where(g => g.Rate >= ComfortableRate).ToArray();
        if (comfortable.Length == 0) return null;
        var first = comfortable[random.Next(comfortable.Length)];
        var offer = new List<DeckGoal> { first };
        foreach (var card in cards.OrderBy(_ => random.Next()))
        {
            if (offer.Count == OfferSize) break;
            if (offer.Any(g => g.Card.Family == card.Card.Family || g.Card.Fact == card.Card.Fact)) continue;
            offer.Add(card);
        }
        return offer.Count == OfferSize ? [.. offer.OrderBy(_ => random.Next())] : null;
    }

    /// <summary>True when <paramref name="offers"/> follow every dealing rule on <paramref name="tileSet"/>.</summary>
    public static bool FollowsTheRules(TileSet tileSet, string[][] offers)
    {
        var dealt = offers.SelectMany(o => o).ToArray();
        if (dealt.Distinct().Count() != dealt.Length) return false;
        foreach (var offer in offers)
        {
            var cards = offer.Select(id => GoalCards.For(tileSet, id)).ToArray();
            if (cards.Length != OfferSize || cards.Any(c => c is null)) return false;
            if (cards.Select(c => c!.Card.Family).Distinct().Count() != OfferSize) return false;
            if (cards.Select(c => c!.Card.Fact).Distinct().Count() != OfferSize) return false;
            if (!cards.Any(c => c!.Rate >= ComfortableRate)) return false;
        }
        return true;
    }
}
