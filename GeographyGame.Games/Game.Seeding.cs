namespace GeographyGame.Games;

/// <summary>Seeding: drawing a destination route's first tiles to fit its slots, and revealing the discard piles once every route is dealt.</summary>
public partial class Game
{
    /// <summary>
    /// Destination games, seeding: the player draws the first tile that fits one of their empty slots, using a
    /// set-aside tile that fits before the deck. Tiles drawn from the deck that don't fit are set aside.
    /// </summary>
    private void DrawForSeeding()
    {
        var player = CurrentPlayer;
        var k = SetAside.FindIndex(t => FitsAnEmptySlot(player, t));
        if (k >= 0)
        {
            player.TileInHand = SetAside[k];
            SetAside.RemoveAt(k);
            return;
        }

        while (Deck.Count > 0)
        {
            var tile = Deck[0];
            Deck.RemoveAt(0);
            if (FitsAnEmptySlot(player, tile))
            {
                player.TileInHand = tile;
                return;
            }

            SetAside.Add(tile);
        }

        throw new GameRuleException("There are no tiles left that fit your route");
    }

    /// <summary>True when the play would fill the last empty slot of the last player still seeding a destination route.</summary>
    internal bool PlayEndsSeeding() =>
        Destination is not null && IsStarted && Players.Count(p => p.IsSeeding) == 1 && CurrentPlayer.Tiles.Count(t => t is null) == 1;

    /// <summary>What goes back into the deck when seeding ends: the deck and the set-aside tiles, before shuffling.</summary>
    internal List<Tile> DeckAfterSeedingPool() => [.. Deck, .. SetAside];

    private void ReturnSetAside(List<Tile>? deckAfterSeeding)
    {
        // GameManager always sets the order before storing the event; a missing one means the event is corrupt.
        if (deckAfterSeeding is null)
        {
            throw new InvalidOperationException("Ending a destination game's seeding requires the deck order after it");
        }

        if (!deckAfterSeeding.Select(s => s.ISO).Order().SequenceEqual(DeckAfterSeedingPool().Select(s => s.ISO).Order()))
        {
            throw new GameRuleException("The deck after seeding does not match the deck and the set-aside tiles");
        }

        Deck = [.. deckAfterSeeding];
        SetAside.Clear();
    }

    internal void RevealDiscards()
    {
        if (Discards.Any(a => a.Count > 0))
        {
            throw new GameRuleException("Discards have already been revealed");
        }

        if (Deck.Count < Discards.Length)
        {
            throw new GameRuleException("Not enough tiles left to reveal the discard piles");
        }

        foreach (var pile in Discards)
        {
            DealOnto(pile);
        }
    }

    /// <summary>
    /// Route games, at the end of each turn: a pile the turn emptied is dealt a new top tile from the deck, so three
    /// tiles show at the start of every turn. A pile waits while the deck is empty (or holds only weather).
    /// </summary>
    internal void RefillDiscards()
    {
        foreach (var pile in Discards.Where(pile => pile.Count == 0))
        {
            if (!Deck.Any(t => !Route!.IsWeather(t)))
            {
                return;
            }

            DealOnto(pile);
        }
    }

    /// <summary>The top of the deck onto the pile; in route games a weather tile isn't dealt but goes to the bottom of the deck.</summary>
    private void DealOnto(List<Tile> pile)
    {
        for (var k = 0; Route is not null && Route.IsWeather(Deck[0]) && k < Deck.Count; k++)
        {
            Deck.Add(Deck[0]);
            Deck.RemoveAt(0);
        }

        pile.Add(Deck[0]);
        Deck.RemoveAt(0);
    }
}
