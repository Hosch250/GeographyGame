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
/// <param name="Bot">The bot in this seat, or null for a person.</param>
public sealed record PlayerReview(
    Guid Id,
    string Name,
    int? Template,
    IReadOnlyList<Tile?> Route,
    IReadOnlyList<DaySlot>? Slots,
    int Takes,
    int TurnsWithFullRoute,
    int MostBehind,
    Tile? DiscardedWinner,
    Bots.BotKind? Bot = null)
{
    public int Links => Game.Links(Route);

    public bool IsPerson => Bot is null;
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
        var tally = new ReviewTally();

        try
        {
            foreach (var (ev, at) in events)
            {
                var playing = game.IsStarted && game.Players.Count > 0 && game.WinningPlayer is null;
                var actor = playing ? game.CurrentPlayer : null;

                tally.Before(game, ev, actor);
                var seen = game.Activity.Count;
                EventApplier.Apply(game, ev, isReplay: true, at);
                tally.After(game, ev, actor, game.Activity.Skip(seen), at);
            }
        }
        catch (GameRuleException)
        {
            // a game stored under older rules that no longer replays
            return null;
        }

        return new GameReview(game, tally.Host, tally.FinishedOn, [.. game.Players.Select(tally.ReviewOf)]);
    }
}
