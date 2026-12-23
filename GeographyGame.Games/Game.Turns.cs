namespace GeographyGame.Games;

/// <summary>A turn: drawing, playing, discarding or putting a tile back, then passing play on.</summary>
public partial class Game
{
    /// <summary>Every tile below the top tile of each discard pile: what goes back into the deck when it runs out.</summary>
    internal List<Tile> ReshufflePool() => Discards.SelectMany(pile => pile.Take(pile.Count - 1)).ToList();

    internal bool NeedsReshuffle(DrawFromEnum drawFrom) => drawFrom == DrawFromEnum.Deck && Deck.Count == 0 && !IsDestinationSeeding;

    /// <summary>Destination games, while the current player is still filling their route: draws skip tiles that fit no empty slot.</summary>
    private bool IsDestinationSeeding => Destination is not null && CurrentPlayer.IsSeeding;

    internal void Handle(DrawTileEvent ev)
    {
        EnsureInProgress();

        if (CurrentPlayer.TileInHand is not null)
        {
            throw new GameRuleException("Current player has already drawn a tile");
        }

        EnsureGoalChosen(CurrentPlayer);

        if (ev.DrawFrom != DrawFromEnum.Deck)
        {
            TakeFromDiscard(ev.DrawFrom);
        }
        else if (IsDestinationSeeding)
        {
            DrawForSeeding();
        }
        else
        {
            DrawFromDeck(ev.ReshuffledDeck);
        }
    }

    private void DrawFromDeck(List<Tile>? reshuffledDeck)
    {
        if (Deck.Count == 0)
        {
            Reshuffle(reshuffledDeck);
        }

        var drawn = Deck[0];
        Deck.RemoveAt(0);

        // a weather tile is played at once: it locks its day for everyone until the drawer's next turn and leaves
        // the game, and the drawer draws again
        if (Route is not null && Route.IsWeather(drawn))
        {
            Weather = drawn;
            LockedDay = Route.PlaceOf(drawn).WeatherDay;
            WeatherBy = CurrentPlayerIndex;
        }
        else
        {
            CurrentPlayer.TileInHand = drawn;
        }
    }

    private void TakeFromDiscard(DrawFromEnum drawFrom)
    {
        var discardIndex = drawFrom switch
        {
            DrawFromEnum.Discard1 => 0,
            DrawFromEnum.Discard2 => 1,
            DrawFromEnum.Discard3 => 2,
            _ => throw new GameRuleException($"Unknown pile '{drawFrom}'"),
        };

        var pile = Discards[discardIndex];
        if (pile.Count == 0)
        {
            throw new GameRuleException("That discard pile is empty");
        }

        if (BlockedPiles(CurrentPlayer)[discardIndex])
        {
            throw new GameRuleException($"{pile[^1].Name} only fits the day the weather has locked; it can't be taken until the weather clears");
        }

        CurrentPlayer.TileInHand = pile[^1];
        pile.RemoveAt(pile.Count - 1);
    }

    private void Reshuffle(List<Tile>? reshuffledDeck)
    {
        var pool = ReshufflePool();
        if (pool.Count == 0)
        {
            throw new GameRuleException("There are no tiles left to draw");
        }

        // GameManager always sets the order before storing the event; a missing one means the event is corrupt.
        if (reshuffledDeck is null)
        {
            throw new InvalidOperationException("Drawing from an empty deck requires the reshuffled deck order");
        }

        if (!reshuffledDeck.Select(s => s.ISO).Order().SequenceEqual(pool.Select(s => s.ISO).Order()))
        {
            throw new GameRuleException("Reshuffled deck does not match the discard piles");
        }

        Deck = [.. reshuffledDeck];
        Discards = Discards.Select(pile => pile.Count > 0 ? new List<Tile> { pile[^1] } : []).ToArray();
    }

    internal void Handle(PlayTileEvent ev)
    {
        EnsureInProgress();
        EnsureCanPlayAt(ev.AtIndex);

        if (Route is not null)
        {
            PlayOnRoute(ev.AtIndex);
        }
        else
        {
            SwapIntoRoute(ev.AtIndex, ev.DeckAfterSeeding);
        }
    }

    private void EnsureCanPlayAt(int index)
    {
        if (index < 0 || index >= CurrentPlayer.Tiles.Length)
        {
            throw new GameRuleException("Invalid index");
        }

        if (CurrentPlayer.TileInHand is null)
        {
            throw new GameRuleException("Current player has not drawn a tile");
        }

        if (HasPlayedThisTurn)
        {
            throw new GameRuleException("You have already played a tile this turn; discard to end your turn");
        }

        if (CurrentPlayer.IsSeeding && CurrentPlayer.Tiles[index] is not null)
        {
            throw new GameRuleException("You already have a tile there");
        }
    }

    /// <summary>Border chains and trips: the tile in hand takes the stop's place, and the tile that was there is discarded next.</summary>
    private void SwapIntoRoute(int index, List<Tile>? deckAfterSeeding)
    {
        var player = CurrentPlayer;
        if (Destination is not null && player.Slots is { } slots && !Destination.FitsSlot(player.TileInHand!, slots[index]))
        {
            throw new GameRuleException(WhyItDoesNotFit(player.TileInHand!, slots[index]));
        }

        var endsSeeding = PlayEndsSeeding();
        (player.TileInHand, player.Tiles[index]) = (player.Tiles[index], player.TileInHand);

        if (endsSeeding)
        {
            ReturnSetAside(deckAfterSeeding);
        }

        // if the player does not have a tile to discard after playing, their turn is over
        // this case handles while the users are seeding their tiles at the game start
        if (player.TileInHand is null)
        {
            EndTurn();
        }
        else
        {
            HasPlayedThisTurn = true;
        }
    }

    internal void Handle(DiscardTileEvent ev)
    {
        EnsureInProgress();

        if (CurrentPlayer.TileInHand is null)
        {
            throw new GameRuleException("Current player has not drawn a tile");
        }

        if (CurrentPlayer.IsSeeding)
        {
            throw new GameRuleException("Place your tile in an empty slot");
        }

        var discardIndex = DiscardIndex(ev.DiscardTo);
        Discards[discardIndex].Add(CurrentPlayer.TileInHand);
        CurrentPlayer.TileInHand = null;

        // discarding a tile ends a player's turn
        EndTurn();
    }

    /// <summary>Route games: the tile goes in an empty slot it fits for good, and the turn ends.</summary>
    private void PlayOnRoute(int index)
    {
        var player = CurrentPlayer;
        var tile = player.TileInHand!;
        if (player.Tiles[index] is not null)
        {
            throw new GameRuleException("You already have a tile there; tiles on a trail or journey stay put");
        }

        if (Route!.Slots[index].Day == LockedDay)
        {
            throw new GameRuleException($"Day {LockedDay} is locked by {Weather?.Name ?? "the weather"} until it clears");
        }

        if (!Route.Fits(player.Tiles, tile, index, LockedDay, Gone()))
        {
            throw new GameRuleException(WhyItDoesNotFitRoute(player, tile, index));
        }

        player.Tiles[index] = tile;
        player.TileInHand = null;
        EndTurn();
    }

    internal void Handle(ReturnTileEvent ev)
    {
        EnsureInProgress();

        if (Route is null)
        {
            throw new GameRuleException("Only trails and journeys let you put a tile back");
        }

        if (CurrentPlayer.TileInHand is not null)
        {
            throw new GameRuleException("Place or discard the tile you drew first");
        }

        if (!IsStuck(CurrentPlayer))
        {
            throw new GameRuleException("You can only put a tile back when your route can no longer be finished");
        }

        if (ev.AtIndex < 0 || ev.AtIndex >= CurrentPlayer.Tiles.Length || CurrentPlayer.Tiles[ev.AtIndex] is not { } tile)
        {
            throw new GameRuleException("Pick one of your placed tiles");
        }

        var discardIndex = DiscardIndex(ev.DiscardTo);
        Discards[discardIndex].Add(tile);
        CurrentPlayer.Tiles[ev.AtIndex] = null;
        EndTurn();
    }

    private int DiscardIndex(DiscardToEnum discardTo)
    {
        var discardIndex = discardTo switch
        {
            DiscardToEnum.Discard1 => 0,
            DiscardToEnum.Discard2 => 1,
            DiscardToEnum.Discard3 => 2,
            _ => throw new GameRuleException($"Unknown pile '{discardTo}'"),
        };

        // empty discard piles must be refilled first
        var firstEmptyPile = Discards.FirstIndexOf(a => a.Count == 0);
        if (firstEmptyPile != -1 && firstEmptyPile != discardIndex)
        {
            throw new GameRuleException("Invalid discard pile");
        }

        return discardIndex;
    }

    private void EnsureInProgress()
    {
        if (!IsStarted)
        {
            throw new GameRuleException("Game has not started");
        }

        if (WinningPlayer is not null)
        {
            throw new GameRuleException("Game is over");
        }
    }

    private void EndTurn()
    {
        // route games: the piles this turn emptied are dealt a new top tile only now, so a tile dealt there can't be
        // buried in the same turn before anyone has had the chance to take it
        if (Route is not null)
        {
            RefillDiscards();
        }

        HasPlayedThisTurn = false;
        CurrentPlayerIndex = (CurrentPlayerIndex + 1) % Players.Count;

        // the weather clears when the player who drew it starts their next turn
        if (WeatherBy == CurrentPlayerIndex)
        {
            Weather = null;
            LockedDay = null;
            WeatherBy = null;
        }
    }
}
