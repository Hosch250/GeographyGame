using GeographyGame.Games.Decks;
using DbGame = GeographyGame.Database.Models.Game;

namespace GeographyGame.Games.Achievements;

/// <summary>What one player did in a game, as the achievements need it.</summary>
/// <param name="Route">Their route at the end, with nulls for stops not filled yet.</param>
/// <param name="Slots">Trips: the slot type of each stop; null in a border chain.</param>
/// <param name="Takes">Tiles they took from the discard piles.</param>
/// <param name="TurnsWithFullRoute">Turns they started with every stop filled, the winning turn included.</param>
/// <param name="MostBehind">
/// The most links they trailed the leader by, checked after each of their turns once every route was full.
/// </param>
/// <param name="DiscardedWinner">The first tile they discarded that would have completed their route, if any.</param>
public sealed record PlayerReview(
    Guid Id,
    string Name,
    int? Template,
    IReadOnlyList<Tile?> Route,
    IReadOnlyList<DaySlot>? Slots,
    int Takes,
    int TurnsWithFullRoute,
    int MostBehind,
    Tile? DiscardedWinner)
{
    public int Links => Game.Links(Route);
}

/// <summary>
/// A game replayed event by event, keeping what the achievements look at: who won and when, and what each player still
/// in the game at the end did along the way. <see cref="Game"/> is the game as it ended.
/// </summary>
/// <param name="Host">Who created the game.</param>
/// <param name="FinishedOn">When someone completed their route, or null if no one has.</param>
public sealed record GameReview(
    Game Game,
    Guid Host,
    DateTime? FinishedOn,
    IReadOnlyList<PlayerReview> Players)
{
    public Guid Id => Game.Id;
    public TileSet TileSet => Game.TileSet;
    public GameMode Mode => Game.Mode;
    public bool IsTrip => Game.Destination is not null;
    public Guid? Winner => Game.WinningPlayer?.Id;
    public int RouteLength => Game.RouteLength;

    /// <summary>Replays a stored game, whose events must be loaded; null if it no longer replays under today's rules.</summary>
    public static GameReview? Of(DbGame stored) =>
        Of(stored.Id, stored.Events.OrderBy(e => e.Id).Select(e => (
            new GameEvent(e.Actor, (GameEventType)e.EventType, e.EventData!),
            // stored times are UTC, but come back from the database with an unspecified kind
            DateTime.SpecifyKind(e.CreatedOn, DateTimeKind.Utc))));

    /// <summary>Replays events as stored, oldest first; null if they no longer replay under today's rules.</summary>
    public static GameReview? Of(Guid id, IEnumerable<(GameEvent Event, DateTime At)> events)
    {
        var game = new Game(id);
        var host = Guid.Empty;
        DateTime? finishedOn = null;
        var takes = new Dictionary<Guid, int>();
        var fullTurns = new Dictionary<Guid, int>();
        var behind = new Dictionary<Guid, int>();
        var discardedWinner = new Dictionary<Guid, Tile>();

        try
        {
            foreach (var (ev, at) in events)
            {
                var playing = game.IsStarted && game.Players.Count > 0 && game.WinningPlayer is null;
                var actor = playing ? game.CurrentPlayer : null;

                if (ev.Type == GameEventType.CreateGame)
                {
                    host = ev.PlayerId;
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

                var seen = game.Activity.Count;
                EventApplier.Apply(game, ev, isReplay: true, at);

                foreach (var entry in game.Activity.Skip(seen))
                {
                    if (entry.Type == ActivityType.TookFromDiscard && entry.PlayerId is { } taker)
                    {
                        takes[taker] = takes.GetValueOrDefault(taker) + 1;
                    }
                    else if (entry.Type == ActivityType.Won)
                    {
                        finishedOn = at;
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
        }
        catch (GameRuleException)
        {
            // a game stored under older rules that no longer replays
            return null;
        }

        return new GameReview(game, host, finishedOn, [.. game.Players.Select(p => new PlayerReview(
            p.Id,
            p.Name,
            p.Template,
            p.Tiles.ToArray(),
            p.Slots,
            takes.GetValueOrDefault(p.Id),
            fullTurns.GetValueOrDefault(p.Id),
            behind.GetValueOrDefault(p.Id),
            discardedWinner.GetValueOrDefault(p.Id)))]);
    }
}
