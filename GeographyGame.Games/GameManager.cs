using GeographyGame.Database;
using GeographyGame.Games.Decks;
using Microsoft.EntityFrameworkCore;
using System.Text.Json;
using DbGame = GeographyGame.Database.Models.Game;
using DbEvent = GeographyGame.Database.Models.Event;

namespace GeographyGame.Games;

public record GameEvent(Guid PlayerId, GameEventType Type, JsonDocument Data);
public enum GameEventType
{
    CreateGame = 1,
    PlayerJoin = 2,
    PlayerLeave = 3,
    DrawTile = 4,
    PlayTile = 5,
    DiscardTile = 6,
    ChangeName = 7,
    StartGame = 8,
    ChooseTemplate = 9,
    ReturnTile = 10,
}

public class GameManager(ISqlContext sqlContext)
{
    // these events can be taken by any player without waiting for "their turn"
    // specific validation of all events is handled inside the game class
    private static readonly GameEventType[] AnyTimeEvents = [GameEventType.PlayerJoin, GameEventType.PlayerLeave, GameEventType.ChangeName, GameEventType.ChooseTemplate];

    public async Task<Game> CreateGameAsync(TileSet tileSet, Guid playerId, string playerName, GameMode mode = GameMode.GrandTour)
    {
        var deck = tileSet switch
        {
            TileSet.NorthAmerica => NorthAmericaDeck.Tiles,
            TileSet.SouthAmerica => SouthAmericaDeck.Tiles,
            TileSet.Europe => EuropeDeck.Tiles,
            TileSet.Africa => AfricaDeck.Tiles,
            TileSet.Asia => AsiaDeck.Tiles,
            TileSet.Oceania => OceaniaDeck.Tiles,
            _ => DestinationDecks.For(tileSet)?.NewDeck() ?? RouteDecks.For(tileSet)?.NewDeck() ?? throw new GameRuleException($"Unknown tile set '{tileSet}'")
        };

        var game = new Game(Guid.NewGuid());
        var dbRecord = new DbGame { Id = game.Id };

        var now = DateTime.UtcNow;
        AppendEvent(dbRecord, Apply(game, new GameEvent(playerId, GameEventType.CreateGame, new CreateGameEvent(tileSet, deck, mode).ToJsonDocument()), isReplay: false, now), now);
        AppendEvent(dbRecord, Apply(game, new GameEvent(playerId, GameEventType.PlayerJoin, new PlayerJoinEvent(playerId, playerName).ToJsonDocument()), isReplay: false, now), now);

        sqlContext.Games.Add(dbRecord);
        await sqlContext.SaveChangesAsync();

        return game;
    }

    /// <param name="check">Runs on the loaded game before the event applies, to refuse it (a visa check on joining).</param>
    public async Task<Game> HandleEventAsync(Guid gameId, GameEvent gameEvent, Func<Game, Task>? check = null)
    {
        if (gameEvent.Type == GameEventType.CreateGame)
        {
            throw new GameRuleException("Games can only be created through the create endpoint");
        }

        var (dbRecord, game) = await LoadGameAsync(gameId);

        if (!AnyTimeEvents.Contains(gameEvent.Type) && gameEvent.PlayerId != game.CurrentPlayer.Id)
        {
            throw new GameRuleException("Wait for your turn");
        }

        if (check is not null)
        {
            await check(game);
        }

        var now = DateTime.UtcNow;
        AppendEvent(dbRecord, Apply(game, gameEvent, isReplay: false, now), now);

        // LastActiveOn changes on every append, so the Games row is updated and EF checks its rowversion:
        // a concurrent append to the same game fails with DbUpdateConcurrencyException instead of interleaving
        await sqlContext.SaveChangesAsync();

        return game;
    }

    public async Task<(DbGame, Game)> LoadGameAsync(Guid id)
    {
        var dbRecord = await sqlContext.Games.Include(i => i.Events).FirstOrDefaultAsync(f => f.Id == id)
            ?? throw new GameNotFoundException(id.ToTinyUuid());

        return (dbRecord, Replay(dbRecord));
    }

    /// <summary>Rebuilds a game from its stored events, which must be loaded.</summary>
    public static Game Replay(DbGame dbRecord)
    {
        var game = new Game(dbRecord.Id);
        foreach (var ev in dbRecord.Events.OrderBy(o => o.Id))
        {
            // stored times are UTC, but come back from the database with an unspecified kind
            Apply(game, new GameEvent(ev.Actor, (GameEventType)ev.EventType, ev.EventData!), isReplay: true, DateTime.SpecifyKind(ev.CreatedOn, DateTimeKind.Utc));
        }

        return game;
    }

    /// <summary>
    /// Applies one event to the game and returns the event as it must be stored. For a live event the server may
    /// fill in data the client must not choose (the reshuffled deck order); a replayed event is used as stored.
    /// </summary>
    /// <param name="at">When the event happened, recorded on its activity entries.</param>
    internal static GameEvent Apply(Game game, GameEvent gameEvent, bool isReplay, DateTime? at = null)
    {
        var data = gameEvent.Data;
        var actorId = gameEvent.PlayerId;
        var discardsRevealed = game.Discards.Any(a => a.Count > 0);
        var hadWinner = game.WinningPlayer is not null;

        string? NameOf(Guid id) => game.Players.Find(p => p.Id == id)?.Name;

        // entries are added only after the event applied cleanly, so a rejected event leaves no trace
        void Log(ActivityType type, Guid? playerId, string? name, int? pile = null, Tile? tile = null,
            Tile? swappedOut = null, int? stop = null, string? previousName = null, TileSet? region = null, int? template = null) =>
            game.Activity.Add(new GameActivity(game.Activity.Count + 1, at, type, playerId, name, pile, tile, swappedOut, stop, previousName, region, template));

        switch (gameEvent.Type)
        {
            case GameEventType.CreateGame:
                var create = data.FromJsonDocument<CreateGameEvent>();
                game.Handle(create);
                Log(ActivityType.Created, actorId, null, region: create.TileSet);
                break;
            case GameEventType.PlayerJoin:
                var join = data.FromJsonDocument<PlayerJoinEvent>() with { Id = actorId };

                // checked on live events only, so games stored before joining took a template still replay
                if (!isReplay && game.Destination is not null && game.Players.Count > 0 && join.Template is null)
                {
                    throw new GameRuleException("Pick an itinerary template to join");
                }

                game.Handle(join);
                Log(ActivityType.Joined, actorId, NameOf(actorId), template: join.Template);
                break;
            case GameEventType.PlayerLeave:
                var leaverName = NameOf(actorId);
                game.Handle(data.FromJsonDocument<PlayerLeaveEvent>() with { Id = actorId });
                Log(ActivityType.Left, actorId, leaverName);
                break;
            case GameEventType.DrawTile:
                var draw = data.FromJsonDocument<DrawTileEvent>();
                var reshuffling = game.NeedsReshuffle(draw.DrawFrom);
                if (!isReplay)
                {
                    draw = draw with
                    {
                        ReshuffledDeck = reshuffling ? [.. game.ReshufflePool().Shuffle()] : null
                    };
                    gameEvent = gameEvent with { Data = draw.ToJsonDocument() };
                }
                var drawer = game.CurrentPlayer;
                game.Handle(draw);

                if (reshuffling)
                {
                    Log(ActivityType.DeckReshuffled, null, null);
                }
                if (draw.DrawFrom == DrawFromEnum.Deck && drawer.TileInHand is null && game.Weather is { } weather)
                {
                    // route games: the draw was a weather tile, played at once
                    Log(ActivityType.WeatherStruck, drawer.Id, drawer.Name, tile: weather, stop: game.LockedDay);
                }
                else if (draw.DrawFrom == DrawFromEnum.Deck)
                {
                    Log(ActivityType.DrewFromDeck, drawer.Id, drawer.Name, tile: drawer.TileInHand);
                }
                else
                {
                    Log(ActivityType.TookFromDiscard, drawer.Id, drawer.Name, pile: (int)draw.DrawFrom - (int)DrawFromEnum.Discard1, tile: drawer.TileInHand);
                }
                break;
            case GameEventType.PlayTile:
                var play = data.FromJsonDocument<PlayTileEvent>();
                if (!isReplay)
                {
                    play = play with
                    {
                        DeckAfterSeeding = game.PlayEndsSeeding() ? [.. game.DeckAfterSeedingPool().Shuffle()] : null
                    };
                    gameEvent = gameEvent with { Data = play.ToJsonDocument() };
                }
                var placer = game.CurrentPlayer; // placing can end the turn, so capture the player first
                var placed = placer.TileInHand;
                game.Handle(play);
                Log(ActivityType.PlacedTile, placer.Id, placer.Name, tile: placed, swappedOut: placer.TileInHand, stop: play.AtIndex);
                break;
            case GameEventType.DiscardTile:
                var discard = data.FromJsonDocument<DiscardTileEvent>();
                var discarder = game.CurrentPlayer;
                var discarded = discarder.TileInHand;
                game.Handle(discard);
                Log(ActivityType.Discarded, discarder.Id, discarder.Name, pile: (int)discard.DiscardTo, tile: discarded);
                break;
            case GameEventType.ReturnTile:
                var giveBack = data.FromJsonDocument<ReturnTileEvent>();
                var returner = game.CurrentPlayer;
                var returned = returner.Tiles.ElementAtOrDefault(giveBack.AtIndex);
                game.Handle(giveBack);
                Log(ActivityType.ReturnedTile, returner.Id, returner.Name, pile: (int)giveBack.DiscardTo, tile: returned, stop: giveBack.AtIndex);
                break;
            case GameEventType.ChangeName:
                var oldName = NameOf(actorId);
                game.Handle(data.FromJsonDocument<ChangeNameEvent>() with { Id = actorId });
                Log(ActivityType.Renamed, actorId, NameOf(actorId), previousName: oldName);
                break;
            case GameEventType.StartGame:
                game.Handle(data.FromJsonDocument<StartGameEvent>() with { Id = actorId });
                Log(ActivityType.Started, actorId, NameOf(actorId));
                break;
            case GameEventType.ChooseTemplate:
                var choice = data.FromJsonDocument<ChooseTemplateEvent>() with { Id = actorId };
                game.Handle(choice);
                Log(ActivityType.ChoseTemplate, actorId, NameOf(actorId), template: choice.Template);
                break;
            default:
                throw new GameRuleException($"Unknown event type '{gameEvent.Type}'");
        }

        AutomatedEvents(game);

        if (!discardsRevealed && game.Discards.Any(a => a.Count > 0))
        {
            Log(ActivityType.DiscardsRevealed, null, null);
        }
        if (!hadWinner && game.WinningPlayer is { } winner)
        {
            Log(ActivityType.Won, winner.Id, winner.Name);
        }

        return gameEvent;
    }

    private static void AppendEvent(DbGame game, GameEvent ev, DateTime now)
    {
        game.LastActiveOn = now;
        game.Events.Add(new DbEvent
        {
            Actor = ev.PlayerId,
            CreatedOn = now,
            EventData = ev.Data,
            EventType = (int)ev.Type
        });
    }

    private static void AutomatedEvents(Game game)
    {
        if (!game.IsStarted)
        {
            return;
        }

        if (game.Discards.All(a => a.Count == 0) && !game.Players.Any(a => a.IsSeeding))
        {
            game.RevealDiscards();
        }
    }
}
