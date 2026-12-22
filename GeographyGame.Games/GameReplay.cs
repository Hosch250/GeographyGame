using DbGame = GeographyGame.Database.Models.Game;

namespace GeographyGame.Games;

/// <summary>
/// The table after one stored event of a started game, with nothing hidden: every route and hand, the discard piles
/// and the deck in draw order. Only for a finished game, where none of it is secret any more.
/// </summary>
/// <param name="Turn">0 while the routes are dealt; then the turn the event belongs to, counting every player's turn from 1.</param>
/// <param name="Player">The seat that took a turn event (draw, play, discard, put back), or null for anything else.</param>
/// <param name="Routes">Each seat's route.</param>
/// <param name="Hands">Each seat's tile in hand.</param>
/// <param name="Deck">The deck in draw order, next tile first. Destination games leave out the tiles set aside while dealing.</param>
/// <param name="Activity">What the event logged, unfiltered.</param>
public sealed record ReplayStep(
    int Turn,
    int? Player,
    Tile?[][] Routes,
    Tile?[] Hands,
    Tile[][] Discards,
    Tile[] Deck,
    Tile? Weather,
    int? LockedDay,
    int? WeatherBy,
    GameActivity[] Activity);

public static class GameReplay
{
    private static readonly GameEventType[] TurnEvents =
        [GameEventType.DrawTile, GameEventType.PlayTile, GameEventType.DiscardTile, GameEventType.ReturnTile];

    /// <summary>
    /// Replays a game's stored events, which must be loaded, and returns the finished game with a step for every event
    /// from the start on. Seats can't change once a game starts, so a step's seats are the finished game's.
    /// </summary>
    public static (Game Game, List<ReplayStep> Steps) Build(DbGame dbRecord)
    {
        var game = new Game(dbRecord.Id);
        var steps = new List<ReplayStep>();
        var turn = 0;
        int? lastActor = null;

        foreach (var ev in dbRecord.Events.OrderBy(o => o.Id))
        {
            var type = (GameEventType)ev.EventType;
            var isTurnEvent = game.IsStarted && TurnEvents.Contains(type);
            int? actor = isTurnEvent ? game.CurrentPlayerIndex : null;
            var dealing = game.Players.Any(p => p.IsSeeding);
            var logged = game.Activity.Count;

            EventApplier.Apply(game, new GameEvent(ev.Actor, type, ev.EventData!), isReplay: true, DateTime.SpecifyKind(ev.CreatedOn, DateTimeKind.Utc));
            if (!game.IsStarted)
            {
                continue;
            }

            // a turn is everything one player does before play passes on: a weather tile's redraw stays in it
            if (isTurnEvent && !dealing && actor != lastActor)
            {
                turn++;
                lastActor = actor;
            }

            steps.Add(new ReplayStep(
                dealing ? 0 : turn,
                actor,
                [.. game.Players.Select(p => p.Tiles.ToArray())],
                [.. game.Players.Select(p => p.TileInHand)],
                [.. game.Discards.Select(pile => pile.ToArray())],
                [.. game.Deck],
                game.Weather,
                game.LockedDay,
                game.WeatherBy,
                [.. game.Activity.Skip(logged)]));
        }

        return (game, steps);
    }
}
