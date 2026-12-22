namespace GeographyGame.Games.Achievements;

/// <summary>What a <see cref="GameReview"/> counts while a game replays, event by event.</summary>
internal sealed class ReviewTally
{
    private readonly Dictionary<Guid, int> takes = [];
    private readonly Dictionary<Guid, int> fullTurns = [];
    private readonly Dictionary<Guid, int> behind = [];
    private readonly Dictionary<Guid, Tile> discardedWinner = [];

    public Guid Host { get; private set; }
    public DateTime? FinishedOn { get; private set; }

    /// <summary>Before the event applies: who created the game, turns started with a full route, and a winning tile thrown away.</summary>
    /// <param name="actor">The player whose turn it is, or null outside play.</param>
    public void Before(Game game, GameEvent ev, Player? actor)
    {
        if (ev.Type == GameEventType.CreateGame)
        {
            Host = ev.PlayerId;
        }
        else if (actor is not null && ev.Type == GameEventType.DrawTile && !actor.IsSeeding)
        {
            fullTurns[actor.Id] = fullTurns.GetValueOrDefault(actor.Id) + 1;
        }
        else if (actor is not null && ev.Type == GameEventType.DiscardTile && !game.HasPlayedThisTurn
            && actor.TileInHand is { } tile && !discardedWinner.ContainsKey(actor.Id) && game.WouldComplete(actor, tile))
        {
            discardedWinner[actor.Id] = tile;
        }
    }

    /// <summary>After the event applied: tiles taken from the discards, the win, and how far the mover trails the leader.</summary>
    /// <param name="logged">The activity entries the event added.</param>
    public void After(Game game, GameEvent ev, Player? actor, IEnumerable<GameActivity> logged, DateTime at)
    {
        foreach (var entry in logged)
        {
            if (entry.Type == ActivityType.TookFromDiscard && entry.PlayerId is { } taker)
            {
                takes[taker] = takes.GetValueOrDefault(taker) + 1;
            }
            else if (entry.Type == ActivityType.Won)
            {
                FinishedOn = at;
            }
        }

        // after each turn once every route is full: how far the player who just moved trails the leader
        var turnEnded = ev.Type == GameEventType.DiscardTile || (ev.Type == GameEventType.PlayTile && !game.HasPlayedThisTurn);
        if (actor is not null && turnEnded && game.WinningPlayer is null && game.Players.All(p => !p.IsSeeding))
        {
            var gap = game.Players.Max(p => Game.Links(p.Tiles)) - Game.Links(actor.Tiles);
            behind[actor.Id] = Math.Max(behind.GetValueOrDefault(actor.Id), gap);
        }
    }

    public PlayerReview ReviewOf(Player p) => new(
        p.Id,
        p.Name,
        p.Template,
        p.Tiles.ToArray(),
        p.Slots,
        takes.GetValueOrDefault(p.Id),
        fullTurns.GetValueOrDefault(p.Id),
        behind.GetValueOrDefault(p.Id),
        discardedWinner.GetValueOrDefault(p.Id),
        p.Bot);
}
